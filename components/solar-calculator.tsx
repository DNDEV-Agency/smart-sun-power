"use client"

import { RollingNumber } from "@kitlangton/rolling-number/react"
import { MinusIcon, PlusIcon } from "lucide-react"
import { useLocale, useTranslations } from "next-intl"
import * as React from "react"

import { WhatsAppIcon } from "@/components/brand-icons"
import { ProductCard } from "@/components/product-card"
import { useStorefront } from "@/components/storefront-provider"
import { Badge } from "@/components/ui/badge"
import { ActionGroup, Button } from "@/components/ui/button"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { useFeedback } from "@/hooks/use-feedback"
import type { AppLocale } from "@/i18n/routing"
import { buildWhatsAppUrl, formatPkr } from "@/lib/site-config"

const AVG_PKR_PER_UNIT = 58
const NET_METERING_EXPORT_PKR = 27
const PEAK_SUN_HOURS = 4.5
const UNITS_PER_KW_MONTH = 122
const NIGHT_BACKUP_SHARE = 0.6

const SYSTEM_COSTS: Record<number, number> = {
  5: 895000,
  10: 1890000,
  15: 2450000,
  20: 3150000,
  25: 3850000,
  30: 4600000,
}

const PKR_FORMAT: Intl.NumberFormatOptions = { maximumFractionDigits: 0 }
const DECIMAL_FORMAT: Intl.NumberFormatOptions = {
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
}

type RunWindow = "day" | "night" | "both"

type Appliance = {
  id: string
  labelKey: string
  watts: number
  hours: number
  max: number
  defaultQty: number
  defaultWindow: RunWindow
  tons?: number
  alwaysOn?: boolean
}

const APPLIANCES: Appliance[] = [
  {
    id: "acInverter",
    labelKey: "acInverter",
    watts: 1100,
    hours: 10,
    max: 6,
    defaultQty: 1,
    defaultWindow: "night",
    tons: 1.5,
  },
  {
    id: "acNormal",
    labelKey: "acNormal",
    watts: 1800,
    hours: 10,
    max: 6,
    defaultQty: 0,
    defaultWindow: "night",
    tons: 1.5,
  },
  {
    id: "fridge",
    labelKey: "fridge",
    watts: 150,
    hours: 24,
    max: 4,
    defaultQty: 1,
    defaultWindow: "both",
    alwaysOn: true,
  },
  {
    id: "fans",
    labelKey: "fans",
    watts: 75,
    hours: 12,
    max: 10,
    defaultQty: 3,
    defaultWindow: "night",
  },
  {
    id: "lights",
    labelKey: "lights",
    watts: 12,
    hours: 6,
    max: 20,
    defaultQty: 6,
    defaultWindow: "night",
  },
  {
    id: "waterPump",
    labelKey: "waterPump",
    watts: 750,
    hours: 1,
    max: 2,
    defaultQty: 1,
    defaultWindow: "day",
  },
  {
    id: "washingMachine",
    labelKey: "washingMachine",
    watts: 500,
    hours: 1,
    max: 1,
    defaultQty: 0,
    defaultWindow: "day",
  },
  {
    id: "iron",
    labelKey: "iron",
    watts: 1000,
    hours: 0.5,
    max: 1,
    defaultQty: 0,
    defaultWindow: "day",
  },
]

type LoadEntry = { qty: number; window: RunWindow }
type LoadState = Record<string, LoadEntry>

const INITIAL_LOADS: LoadState = Object.fromEntries(
  APPLIANCES.map((appliance) => [
    appliance.id,
    { qty: appliance.defaultQty, window: appliance.defaultWindow },
  ])
)

function round1(value: number) {
  return Math.round(value * 10) / 10
}

function pickSystemSize(requiredKw: number) {
  if (requiredKw <= 0) return 0
  for (const size of [5, 10, 15, 20, 25]) {
    if (requiredKw <= size) return size
  }
  return 30
}

function windowShare(window: RunWindow) {
  if (window === "day") return 1
  if (window === "night") return 0
  return 0.5
}

export function SolarCalculator({ compact = false }: { compact?: boolean }) {
  const t = useTranslations("calculator")
  const locale = useLocale() as AppLocale
  const feedback = useFeedback("tick")
  const { products, storeConfig } = useStorefront()
  const calc = storeConfig.calculator
  const avgPkrPerUnit = calc.avgTariffPkrPerUnit || AVG_PKR_PER_UNIT
  const exportPkrPerUnit = calc.netMeteringExportPkr || NET_METERING_EXPORT_PKR
  const peakSunHours = calc.peakSunHours || PEAK_SUN_HOURS
  const unitsPerKwMonth = calc.unitsPerKwMonth || UNITS_PER_KW_MONTH
  const systemCosts = { ...SYSTEM_COSTS, ...calc.systemCosts }

  const [loads, setLoads] = React.useState<LoadState>(INITIAL_LOADS)

  const changeQty = (id: string, delta: number, max: number) => {
    feedback("tick")
    setLoads((prev) => {
      const entry = prev[id]
      if (!entry) return prev
      const nextQty = Math.max(0, Math.min(max, entry.qty + delta))
      return { ...prev, [id]: { ...entry, qty: nextQty } }
    })
  }

  const changeWindow = (id: string, window: RunWindow) => {
    feedback("toggle")
    setLoads((prev) => {
      const entry = prev[id]
      if (!entry) return prev
      return { ...prev, [id]: { ...entry, window } }
    })
  }

  const totals = React.useMemo(() => {
    let dayKwh = 0
    let nightKwh = 0
    for (const appliance of APPLIANCES) {
      const entry = loads[appliance.id]
      if (!entry) continue
      const energy = (entry.qty * appliance.watts * appliance.hours) / 1000
      const share = windowShare(entry.window)
      dayKwh += energy * share
      nightKwh += energy * (1 - share)
    }
    return { dayKwh, nightKwh, dailyKwh: dayKwh + nightKwh }
  }, [loads])

  const requiredKw =
    (totals.dayKwh + totals.nightKwh * NIGHT_BACKUP_SHARE) / peakSunHours
  const recommendedKw = pickSystemSize(requiredKw)
  const panelsNeeded = Math.ceil((recommendedKw * 1000) / 590)
  const estGeneration = recommendedKw * unitsPerKwMonth

  const monthlyDayKwh = totals.dayKwh * 30
  const monthlyNightKwh = totals.nightKwh * 30
  const nightBackupDaily = totals.nightKwh * NIGHT_BACKUP_SHARE
  const batteryKwh =
    nightBackupDaily > 0 ? Math.ceil(nightBackupDaily / 5) * 5 : 0

  const dayUnitsUsed = Math.min(estGeneration, monthlyDayKwh)
  const surplus = Math.max(0, estGeneration - dayUnitsUsed)
  const batteryCovered = Math.min(
    surplus,
    monthlyNightKwh * NIGHT_BACKUP_SHARE,
    batteryKwh * 30
  )
  const exportUnits = Math.max(0, surplus - batteryCovered)
  const estMonthlySavings = Math.round(
    (dayUnitsUsed + batteryCovered) * avgPkrPerUnit +
      exportUnits * exportPkrPerUnit
  )
  const estAnnualSavings = estMonthlySavings * 12
  const estCost = systemCosts[recommendedKw] ?? 0
  const paybackYears =
    estAnnualSavings > 0 ? Number((estCost / estAnnualSavings).toFixed(1)) : 0
  const currencyPrefix = locale === "ur" ? "روپے" : "PKR"

  const dayPercent =
    totals.dailyKwh > 0 ? (totals.dayKwh / totals.dailyKwh) * 100 : 0
  const nightPercent = totals.dailyKwh > 0 ? 100 - dayPercent : 0

  const matchingPackage = React.useMemo(() => {
    const byTier = products.find((p) => p.calculatorTierKw === recommendedKw)
    if (byTier) return byTier
    if (recommendedKw === 5) {
      return products.find((p) => p.slug === "5kw-hybrid-home-solar-package")
    }
    if (recommendedKw === 10) {
      return products.find((p) => p.slug === "10kw-hybrid-lithium-package")
    }
    if (recommendedKw === 15) {
      return products.find((p) => p.slug === "15kw-commercial-hybrid-package")
    }
    return undefined
  }, [products, recommendedKw])

  const applianceSummary = APPLIANCES.filter(
    (appliance) => (loads[appliance.id]?.qty ?? 0) > 0
  )
    .map((appliance) => {
      const entry = loads[appliance.id]
      const windowLabel = appliance.alwaysOn ? "24h" : entry.window
      return `${entry.qty}x ${t(appliance.labelKey)} (${windowLabel})`
    })
    .join(", ")

  const whatsAppHref = buildWhatsAppUrl(
    `Smart Sun Power Calculator Estimate:\n- Daily Load: ${round1(totals.dailyKwh)} kWh (Day ${round1(totals.dayKwh)} kWh / Night ${round1(totals.nightKwh)} kWh)\n- Appliances: ${applianceSummary || "None"}\n- Recommended Size: ${recommendedKw}kW (${panelsNeeded}x 590W panels)\n- Battery: ${batteryKwh} kWh\n- Generation: ${estGeneration} kWh/mo\n- Est. Cost: ${formatPkr(estCost, "en")}`
  )

  const badgeText =
    batteryKwh > 0
      ? t("batteryBadge", { kwh: batteryKwh })
      : t("systemBadge")

  return (
    <div className="flex flex-col">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-0">
        <div className="flex min-w-0 flex-col gap-5 py-2 lg:col-span-6 lg:py-4 lg:pe-10">
          <div className="flex flex-col gap-1">
            <h2 className="text-lg font-semibold tracking-[-0.02em] text-foreground">
              {t("applianceLoad")}
            </h2>
            <p className="text-sm text-muted-foreground">
              {t("applianceHint")}
            </p>
          </div>

          <ul className="flex flex-col divide-y divide-border border-y border-border">
            {APPLIANCES.map((appliance) => {
              const entry = loads[appliance.id] ?? {
                qty: 0,
                window: appliance.defaultWindow,
              }
              const label = t(appliance.labelKey)
              const isOff = entry.qty === 0

              return (
                <li
                  key={appliance.id}
                  className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2.5 py-4"
                >
                  <div className="flex min-w-0 flex-col gap-0.5">
                    <span className="text-[15px] font-medium text-foreground">
                      {label}
                    </span>
                    <span className="text-xs font-medium tabular-nums text-muted-foreground">
                      {appliance.tons
                        ? t("tonsHint", {
                            tons: appliance.tons,
                            watts: appliance.watts.toLocaleString("en-US"),
                            hours: appliance.hours,
                          })
                        : t("wattsHint", {
                            watts: appliance.watts.toLocaleString("en-US"),
                            hours: appliance.hours,
                          })}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <div
                      className={
                        isOff
                          ? "inline-flex items-center rounded-full border border-input text-muted-foreground"
                          : "inline-flex items-center rounded-full border border-input text-foreground"
                      }
                    >
                      <button
                        type="button"
                        aria-label={`${t("decrease")} — ${label}`}
                        disabled={entry.qty <= 0}
                        onClick={() =>
                          changeQty(appliance.id, -1, appliance.max)
                        }
                        className="inline-flex size-8 items-center justify-center rounded-full transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-40"
                      >
                        <MinusIcon className="size-4" aria-hidden="true" />
                      </button>
                      <span
                        aria-live="polite"
                        className="w-6 text-center text-sm font-semibold tabular-nums"
                      >
                        {entry.qty}
                      </span>
                      <button
                        type="button"
                        aria-label={`${t("increase")} — ${label}`}
                        disabled={entry.qty >= appliance.max}
                        onClick={() =>
                          changeQty(appliance.id, 1, appliance.max)
                        }
                        className="inline-flex size-8 items-center justify-center rounded-full transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-40"
                      >
                        <PlusIcon className="size-4" aria-hidden="true" />
                      </button>
                    </div>

                    {appliance.alwaysOn ? (
                      <span className="inline-flex h-8 items-center rounded-3xl px-2 text-sm font-medium text-muted-foreground">
                        {t("alwaysOn")}
                      </span>
                    ) : (
                      <ToggleGroup
                        value={[entry.window]}
                        deselectable={false}
                        spacing={2}
                        aria-label={`${label} — ${t("runWindow")}`}
                        onValueChange={(val) => {
                          if (val[0]) changeWindow(appliance.id, val[0] as RunWindow)
                        }}
                        className={isOff ? "opacity-50" : undefined}
                      >
                        <ToggleGroupItem
                          value="day"
                          variant="outline"
                          size="sm"
                          className="px-2.5 text-xs"
                        >
                          {t("windowDay")}
                        </ToggleGroupItem>
                        <ToggleGroupItem
                          value="night"
                          variant="outline"
                          size="sm"
                          className="px-2.5 text-xs"
                        >
                          {t("windowNight")}
                        </ToggleGroupItem>
                        <ToggleGroupItem
                          value="both"
                          variant="outline"
                          size="sm"
                          className="px-2.5 text-xs"
                        >
                          {t("windowBoth")}
                        </ToggleGroupItem>
                      </ToggleGroup>
                    )}
                  </div>
                </li>
              )
            })}
          </ul>
        </div>

        <div className="flex flex-col gap-8 py-2 lg:sticky lg:top-24 lg:col-span-6 lg:self-start lg:border-s lg:border-border lg:py-4 lg:ps-10">
          <div className="flex items-start justify-between gap-4">
            <div className="flex flex-col gap-1">
              <span className="text-sm font-medium text-muted-foreground">
                {t("recommendedSize")}
              </span>
              <p
                dir="ltr"
                className="inline-flex items-baseline gap-1.5 text-4xl font-semibold tracking-[-0.03em] tabular-nums text-foreground sm:text-5xl"
              >
                <RollingNumber value={recommendedKw} duration={300} />
                <span>kW</span>
              </p>
              <p
                dir="ltr"
                className="inline-flex flex-wrap items-baseline gap-1 text-sm font-medium tabular-nums text-muted-foreground"
              >
                <RollingNumber value={panelsNeeded} duration={280} />
                <span>× 590W N-Type · ~</span>
                <RollingNumber
                  value={estGeneration}
                  locales="en-PK"
                  format={PKR_FORMAT}
                  duration={280}
                />
                <span>kWh/mo</span>
              </p>
            </div>
            <Badge variant="secondary">{badgeText}</Badge>
          </div>

          <div className="flex flex-col gap-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-sm font-medium text-muted-foreground">
                {t("dailyLoad")}
              </span>
              <span
                dir="ltr"
                className="inline-flex items-baseline gap-1 text-sm font-semibold tabular-nums text-foreground"
              >
                <RollingNumber
                  value={round1(totals.dailyKwh)}
                  locales="en-PK"
                  format={DECIMAL_FORMAT}
                  duration={240}
                />
                <span className="font-medium text-muted-foreground">
                  kWh/day
                </span>
              </span>
            </div>
            <div
              className="flex h-2.5 w-full overflow-hidden rounded-full bg-muted"
              role="img"
              aria-label={`${t("dayLoad")} ${round1(totals.dayKwh)} kWh, ${t("nightLoad")} ${round1(totals.nightKwh)} kWh`}
            >
              <div
                className="bg-[var(--solar-orange)] transition-[width] duration-300"
                style={{ width: `${dayPercent}%` }}
              />
              <div
                className="bg-foreground transition-[width] duration-300"
                style={{ width: `${nightPercent}%` }}
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-xs font-medium text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <span
                  className="size-2 rounded-full bg-[var(--solar-orange)]"
                  aria-hidden="true"
                />
                {t("dayLoad")}
                <span
                  dir="ltr"
                  className="inline-flex items-baseline gap-1 tabular-nums text-foreground"
                >
                  <RollingNumber
                    value={round1(totals.dayKwh)}
                    locales="en-PK"
                    format={DECIMAL_FORMAT}
                    duration={240}
                  />
                  kWh
                </span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span
                  className="size-2 rounded-full bg-foreground"
                  aria-hidden="true"
                />
                {t("nightLoad")}
                <span
                  dir="ltr"
                  className="inline-flex items-baseline gap-1 tabular-nums text-foreground"
                >
                  <RollingNumber
                    value={round1(totals.nightKwh)}
                    locales="en-PK"
                    format={DECIMAL_FORMAT}
                    duration={240}
                  />
                  kWh
                </span>
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-y-6">
            <div className="flex flex-col gap-1 border-e border-border pe-5">
              <span className="text-xs font-medium text-muted-foreground">
                {t("estMonthlySavings")}
              </span>
              <span
                dir="ltr"
                className="inline-flex items-baseline gap-1 text-lg font-semibold tabular-nums text-foreground sm:text-xl"
              >
                <span>{currencyPrefix}</span>
                <RollingNumber
                  value={estMonthlySavings}
                  locales="en-PK"
                  format={PKR_FORMAT}
                  duration={320}
                />
              </span>
            </div>
            <div className="flex flex-col gap-1 ps-5">
              <span className="text-xs font-medium text-muted-foreground">
                {t("estAnnualSavings")}
              </span>
              <span
                dir="ltr"
                className="inline-flex items-baseline gap-1 text-lg font-semibold tabular-nums text-foreground sm:text-xl"
              >
                <span>{currencyPrefix}</span>
                <RollingNumber
                  value={estAnnualSavings}
                  locales="en-PK"
                  format={PKR_FORMAT}
                  duration={320}
                />
              </span>
            </div>
            <div className="flex flex-col gap-1 border-e border-border pe-5">
              <span className="text-xs font-medium text-muted-foreground">
                {t("estCost")}
              </span>
              <span
                dir="ltr"
                className="inline-flex items-baseline gap-1 text-lg font-semibold tabular-nums text-foreground sm:text-xl"
              >
                <span>{currencyPrefix}</span>
                <RollingNumber
                  value={estCost}
                  locales="en-PK"
                  format={PKR_FORMAT}
                  duration={340}
                />
              </span>
            </div>
            <div className="flex flex-col gap-1 ps-5">
              <span className="text-xs font-medium text-muted-foreground">
                {t("estPayback")}
              </span>
              <span
                dir="ltr"
                className="inline-flex items-baseline gap-1 text-lg font-semibold tabular-nums text-foreground sm:text-xl"
              >
                <span>~</span>
                <RollingNumber
                  value={paybackYears}
                  locales="en-PK"
                  format={DECIMAL_FORMAT}
                  duration={300}
                />
                <span>{locale === "ur" ? "سال" : "Years"}</span>
              </span>
            </div>
          </div>

          <ActionGroup>
            <Button
              size="lg"
              fit="adaptive"
              render={
                <a
                  href={whatsAppHref}
                  target="_blank"
                  rel="noopener noreferrer"
                />
              }
            >
              <WhatsAppIcon data-icon="inline-start" />
              {t("shareWhatsApp")}
            </Button>
          </ActionGroup>
        </div>
      </div>

      {!compact && matchingPackage && (
        <div className="flex flex-col gap-6 pt-14">
          <h2 className="text-2xl font-[450] tracking-[-0.03em] text-foreground sm:text-[28px] rtl:font-medium rtl:tracking-normal rtl:leading-[1.35]">
            {t("matchingPackage")}
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4">
            <ProductCard product={matchingPackage} />
          </div>
        </div>
      )}
    </div>
  )
}
