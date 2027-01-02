"use client"

import { RollingNumber } from "@kitlangton/rolling-number/react"
import { useLocale, useTranslations } from "next-intl"
import * as React from "react"

import { WhatsAppIcon } from "@/components/brand-icons"
import { ProductCard } from "@/components/product-card"
import { useStorefront } from "@/components/storefront-provider"
import { Badge } from "@/components/ui/badge"
import { ActionGroup, Button } from "@/components/ui/button"
import { Field, FieldLabel } from "@/components/ui/field"
import { Slider } from "@/components/ui/slider"
import type { AppLocale } from "@/i18n/routing"
import { buildWhatsAppUrl, formatPkr } from "@/lib/site-config"

const AVG_PKR_PER_UNIT = 58
const NET_METERING_PER_UNIT = 54
const UNITS_PER_KW_MONTH = 122
const MIN_MONTHLY_UNITS = 200
const MAX_MONTHLY_UNITS = 4000
const UNITS_STEP = 50

const PKR_FORMAT: Intl.NumberFormatOptions = { maximumFractionDigits: 0 }
const DECIMAL_FORMAT: Intl.NumberFormatOptions = {
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
}

export function UnitsCalculator({ compact = false }: { compact?: boolean }) {
  const t = useTranslations("calculator")
  const locale = useLocale() as AppLocale
  const { products, storeConfig } = useStorefront()
  const calc = storeConfig.calculator
  const avgPkrPerUnit = calc.avgTariffPkrPerUnit || AVG_PKR_PER_UNIT
  const unitsPerKwMonth = calc.unitsPerKwMonth || UNITS_PER_KW_MONTH

  const [monthlyUnits, setMonthlyUnits] = React.useState<number[]>([950])
  const unitsValue = monthlyUnits[0] ?? 950

  const estMonthlyBill = unitsValue * avgPkrPerUnit
  const rawKw = unitsValue / unitsPerKwMonth

  const recommendedKw =
    rawKw <= 5.5 ? 5 : rawKw <= 11 ? 10 : rawKw <= 16 ? 15 : 20

  const panelsNeeded = Math.ceil((recommendedKw * 1000) / 590)
  const estGeneration = recommendedKw * unitsPerKwMonth
  const estMonthlySavings = Math.min(
    estMonthlyBill,
    Math.round(estGeneration * NET_METERING_PER_UNIT)
  )
  const estAnnualSavings = estMonthlySavings * 12

  const fallbackCost =
    recommendedKw === 5
      ? 895000
      : recommendedKw === 10
        ? 1890000
        : recommendedKw === 15
          ? 2450000
          : 3150000
  const estCost = calc.systemCosts[recommendedKw] ?? fallbackCost

  const paybackYears = Number(
    (estCost / Math.max(1, estAnnualSavings)).toFixed(1)
  )
  const currencyPrefix = locale === "ur" ? "روپے" : "PKR"

  const matchingPackage = React.useMemo(() => {
    const byTier = products.find((p) => p.calculatorTierKw === recommendedKw)
    if (byTier) return byTier
    if (recommendedKw <= 5) {
      return products.find((p) => p.slug === "5kw-hybrid-home-solar-package")
    }
    if (recommendedKw <= 10) {
      return products.find((p) => p.slug === "10kw-hybrid-lithium-package")
    }
    return products.find((p) => p.slug === "15kw-commercial-hybrid-package")
  }, [products, recommendedKw])

  const whatsAppHref = buildWhatsAppUrl(
    `Smart Sun Power Calculator Estimate:\n- Monthly Units: ${unitsValue} kWh\n- Est. Monthly Bill: ${formatPkr(estMonthlyBill, "en")}\n- Recommended Size: ${recommendedKw}kW (${panelsNeeded}x 590W panels)\n- Generation: ${estGeneration} kWh/mo\n- Est. Cost: ${formatPkr(estCost, "en")}`
  )

  return (
    <div className="flex flex-col">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-0">
        <div className="flex min-w-0 flex-col gap-7 py-2 lg:col-span-6 lg:py-4 lg:pe-10">
          <Field>
            <div className="flex items-center justify-between gap-2">
              <FieldLabel className="text-[15px] font-semibold">
                {t("monthlyUnits")}
              </FieldLabel>
              <span
                dir="ltr"
                className="inline-flex items-baseline gap-1 text-lg font-semibold tabular-nums text-foreground"
              >
                <RollingNumber
                  value={unitsValue}
                  locales="en-PK"
                  format={PKR_FORMAT}
                  duration={240}
                />
                <span className="text-sm font-medium text-muted-foreground">
                  kWh
                </span>
              </span>
            </div>
            <Slider
              aria-label={t("monthlyUnits")}
              min={MIN_MONTHLY_UNITS}
              max={MAX_MONTHLY_UNITS}
              step={UNITS_STEP}
              value={monthlyUnits}
              onValueChange={(val) =>
                setMonthlyUnits(Array.isArray(val) ? val : [val])
              }
              className="py-2"
            />
            <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-xs font-medium tabular-nums text-muted-foreground">
              <span dir="ltr">
                {MIN_MONTHLY_UNITS.toLocaleString("en-US")} –{" "}
                {MAX_MONTHLY_UNITS.toLocaleString("en-US")} kWh
              </span>
              <span className="inline-flex items-baseline gap-1.5">
                <span>{t("estMonthlyBill")}</span>
                <span
                  dir="ltr"
                  className="inline-flex items-baseline gap-1 font-semibold text-foreground"
                >
                  <span>≈</span>
                  <span>{currencyPrefix}</span>
                  <RollingNumber
                    value={estMonthlyBill}
                    locales="en-PK"
                    format={PKR_FORMAT}
                    duration={240}
                  />
                </span>
              </span>
            </div>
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
            <Badge variant="secondary">{t("systemBadge")}</Badge>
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
