"use client"

import { RollingNumber } from "@kitlangton/rolling-number/react"
import { useLocale, useTranslations } from "next-intl"
import * as React from "react"

import { WhatsAppIcon } from "@/components/brand-icons"
import { CalBookingButton } from "@/components/cal-booking-trigger"
import { ProductCard } from "@/components/product-card"
import { Badge } from "@/components/ui/badge"
import { ActionGroup, Button } from "@/components/ui/button"
import { Field, FieldLabel } from "@/components/ui/field"
import { Slider } from "@/components/ui/slider"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { PRODUCTS } from "@/data/catalog"
import { useFeedback } from "@/hooks/use-feedback"
import type { AppLocale } from "@/i18n/routing"
import { buildWhatsAppUrl, formatPkr } from "@/lib/site-config"

const AVG_PKR_PER_UNIT = 58
const UNITS_PER_KW_MONTH = 122

const PKR_FORMAT: Intl.NumberFormatOptions = { maximumFractionDigits: 0 }
const DECIMAL_FORMAT: Intl.NumberFormatOptions = {
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
}

export function SolarCalculator({ compact = false }: { compact?: boolean }) {
  const t = useTranslations("calculator")
  const tCommon = useTranslations("common")
  const locale = useLocale() as AppLocale
  const feedback = useFeedback("tick")

  const [monthlyBill, setMonthlyBill] = React.useState<number[]>([55000])
  const [systemType, setSystemType] = React.useState<string[]>(["hybrid"])
  const [acCount, setAcCount] = React.useState<string[]>(["2"])

  const billValue = monthlyBill[0] ?? 55000
  const isHybrid = (systemType[0] ?? "hybrid") === "hybrid"
  const acs = Number(acCount[0] ?? "2")

  const estMonthlyUnits = Math.round(billValue / AVG_PKR_PER_UNIT)
  const rawKw = Math.max(estMonthlyUnits / UNITS_PER_KW_MONTH, acs * 2.2)

  const recommendedKw =
    rawKw <= 5.5 ? 5 : rawKw <= 11 ? 10 : rawKw <= 16 ? 15 : 20

  const panelsNeeded = Math.ceil((recommendedKw * 1000) / 590)
  const estGeneration = recommendedKw * UNITS_PER_KW_MONTH
  const estMonthlySavings = Math.min(billValue, Math.round(estGeneration * 54))
  const estAnnualSavings = estMonthlySavings * 12

  const estCost = isHybrid
    ? recommendedKw === 5
      ? 895000
      : recommendedKw === 10
        ? 1890000
        : recommendedKw === 15
          ? 2450000
          : 3150000
    : recommendedKw === 5
      ? 690000
      : recommendedKw === 10
        ? 1280000
        : recommendedKw === 15
          ? 1820000
          : 2350000

  const paybackYears = Number(
    (estCost / Math.max(1, estAnnualSavings)).toFixed(1)
  )
  const currencyPrefix = locale === "ur" ? "روپے" : "PKR"

  const matchingPackage = React.useMemo(() => {
    if (recommendedKw <= 5) {
      return PRODUCTS.find((p) => p.slug === "5kw-hybrid-home-solar-package")
    }
    if (recommendedKw <= 10) {
      return PRODUCTS.find((p) =>
        isHybrid
          ? p.slug === "10kw-hybrid-lithium-package"
          : p.slug === "10kw-ongrid-net-metering-package"
      )
    }
    return PRODUCTS.find((p) => p.slug === "15kw-commercial-hybrid-package")
  }, [recommendedKw, isHybrid])

  const whatsAppHref = buildWhatsAppUrl(
    `Smart Sun Power Calculator Estimate:\n- Monthly Bill: ${formatPkr(billValue, "en")} (~${estMonthlyUnits} units)\n- ACs: ${acs}\n- System Type: ${isHybrid ? "Hybrid" : "On-Grid"}\n- Recommended Size: ${recommendedKw}kW (${panelsNeeded}x 590W panels)\n- Est. Cost: ${formatPkr(estCost, "en")}`
  )

  return (
    <div className="flex flex-col">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-0">
        <div className="flex min-w-0 flex-col gap-7 py-2 lg:col-span-6 lg:py-4 lg:pe-10">
          <Field>
            <div className="flex items-center justify-between gap-2">
              <FieldLabel className="text-[15px] font-semibold">
                {t("monthlyBill")}
              </FieldLabel>
              <span
                dir="ltr"
                className="inline-flex items-baseline gap-1 text-lg font-semibold tabular-nums text-foreground"
              >
                <span>{currencyPrefix}</span>
                <RollingNumber
                  value={billValue}
                  locales="en-PK"
                  format={PKR_FORMAT}
                  duration={240}
                />
              </span>
            </div>
            <Slider
              aria-label={t("monthlyBill")}
              min={15000}
              max={200000}
              step={5000}
              value={monthlyBill}
              onValueChange={(val) =>
                setMonthlyBill(Array.isArray(val) ? val : [val])
              }
              className="py-2"
            />
            <div className="flex justify-between text-xs font-medium tabular-nums text-muted-foreground">
              <span>PKR 15,000</span>
              <span dir="ltr" className="inline-flex items-baseline gap-1 text-foreground">
                <span>~</span>
                <RollingNumber value={estMonthlyUnits} duration={240} />
                <span>kWh / mo</span>
              </span>
              <span>PKR 200,000</span>
            </div>
          </Field>

          <Field className="@container/toggle">
            <FieldLabel className="text-[15px] font-medium">
              {t("systemType")}
            </FieldLabel>
            <ToggleGroup
              value={systemType}
              deselectable={false}
              spacing={2}
              onValueChange={(val) => {
                if (val.length > 0) {
                  feedback("toggle")
                  setSystemType(val)
                }
              }}
              className="flex w-full flex-wrap"
            >
              <ToggleGroupItem
                value="hybrid"
                variant="outline"
                size="lg"
                className="min-w-fit flex-1 @md/toggle:flex-initial"
              >
                {t("typeHybrid")}
              </ToggleGroupItem>
              <ToggleGroupItem
                value="ongrid"
                variant="outline"
                size="lg"
                className="min-w-fit flex-1 @md/toggle:flex-initial"
              >
                {t("typeOngrid")}
              </ToggleGroupItem>
            </ToggleGroup>
          </Field>

          <Field className="@container/toggle">
            <FieldLabel className="text-[15px] font-medium">
              {t("acCount")}
            </FieldLabel>
            <ToggleGroup
              value={acCount}
              deselectable={false}
              spacing={2}
              onValueChange={(val) => {
                if (val.length > 0) {
                  feedback("tick")
                  setAcCount(val)
                }
              }}
              className="flex w-full flex-wrap"
            >
              {["1", "2", "3", "4", "5"].map((count) => (
                <ToggleGroupItem
                  key={count}
                  value={count}
                  variant="outline"
                  size="lg"
                  className="min-w-12 flex-1 @sm/toggle:flex-initial"
                >
                  {count === "5" ? "5+" : count}
                </ToggleGroupItem>
              ))}
            </ToggleGroup>
          </Field>
        </div>

        <div className="flex flex-col justify-between gap-8 py-2 lg:col-span-6 lg:border-s lg:border-border lg:py-4 lg:ps-10">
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
            <Badge variant="secondary">
              {isHybrid ? "Hybrid" : "On-Grid"}
            </Badge>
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
            <CalBookingButton
              label={tCommon("bookConsultation")}
              variant="outline"
              size="lg"
              fit="adaptive"
            />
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
