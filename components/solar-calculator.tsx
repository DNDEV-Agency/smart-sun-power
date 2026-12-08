"use client"

import { ArrowRightIcon, MessageCircleIcon } from "lucide-react"
import { useLocale, useTranslations } from "next-intl"
import * as React from "react"

import { CalBookingButton } from "@/components/cal-booking-trigger"
import { ProductCard } from "@/components/product-card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Field, FieldLabel } from "@/components/ui/field"
import { Separator } from "@/components/ui/separator"
import { Slider } from "@/components/ui/slider"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { PRODUCTS } from "@/data/catalog"
import { useFeedback } from "@/hooks/use-feedback"
import { Link } from "@/i18n/navigation"
import type { AppLocale } from "@/i18n/routing"
import { buildWhatsAppUrl, formatPkr } from "@/lib/site-config"

const AVG_PKR_PER_UNIT = 58
const UNITS_PER_KW_MONTH = 122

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

  const paybackYears = (estCost / Math.max(1, estAnnualSavings)).toFixed(1)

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
    `SmartSunPower Calculator Estimate:\n- Monthly Bill: ${formatPkr(billValue, "en")} (~${estMonthlyUnits} units)\n- ACs: ${acs}\n- System Type: ${isHybrid ? "Hybrid" : "On-Grid"}\n- Recommended Size: ${recommendedKw}kW (${panelsNeeded}x 590W panels)\n- Est. Cost: ${formatPkr(estCost, "en")}`
  )

  return (
    <div className="flex flex-col gap-10">
      <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
        <Card className="lg:col-span-6">
          <CardHeader>
            <CardTitle>{t("title")}</CardTitle>
            <CardDescription>{t("subtitle")}</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-6">
            <Field>
              <div className="flex items-center justify-between gap-2">
                <FieldLabel>{t("monthlyBill")}</FieldLabel>
                <span className="font-mono text-base font-semibold tabular-nums">
                  {formatPkr(billValue, locale)}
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
              <div className="flex justify-between font-mono text-xs tabular-nums text-muted-foreground">
                <span>PKR 15,000</span>
                <span>~{estMonthlyUnits} kWh / mo</span>
                <span>PKR 200,000</span>
              </div>
            </Field>

            <Field>
              <FieldLabel>{t("systemType")}</FieldLabel>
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
                className="flex flex-wrap"
              >
                <ToggleGroupItem value="hybrid" variant="outline">
                  {t("typeHybrid")}
                </ToggleGroupItem>
                <ToggleGroupItem value="ongrid" variant="outline">
                  {t("typeOngrid")}
                </ToggleGroupItem>
              </ToggleGroup>
            </Field>

            <Field>
              <FieldLabel>{t("acCount")}</FieldLabel>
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
                className="flex flex-wrap"
              >
                {["1", "2", "3", "4", "5"].map((count) => (
                  <ToggleGroupItem
                    key={count}
                    value={count}
                    variant="outline"
                    className="min-w-11"
                  >
                    {count === "5" ? "5+" : count}
                  </ToggleGroupItem>
                ))}
              </ToggleGroup>
            </Field>
          </CardContent>
        </Card>

        <Card className="lg:col-span-6">
          <CardHeader>
            <div className="flex items-center justify-between gap-2">
              <Badge variant="secondary">{t("recommendedSize")}</Badge>
              <Badge variant="outline">
                {isHybrid ? "Hybrid" : "On-Grid"}
              </Badge>
            </div>
            <CardTitle className="mt-2 font-mono text-4xl font-semibold tracking-tight tabular-nums">
              {recommendedKw} kW
            </CardTitle>
            <CardDescription>
              {panelsNeeded} x 590W N-Type Bifacial · ~{estGeneration} kWh/mo
            </CardDescription>
          </CardHeader>

          <CardContent className="flex flex-col gap-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-1 border-t pt-3">
                <span className="text-xs text-muted-foreground">
                  {t("estMonthlySavings")}
                </span>
                <span className="font-mono text-base font-semibold tabular-nums sm:text-lg">
                  {formatPkr(estMonthlySavings, locale)}
                </span>
              </div>
              <div className="flex flex-col gap-1 border-t pt-3">
                <span className="text-xs text-muted-foreground">
                  {t("estAnnualSavings")}
                </span>
                <span className="font-mono text-base font-semibold tabular-nums sm:text-lg">
                  {formatPkr(estAnnualSavings, locale)}
                </span>
              </div>
              <div className="flex flex-col gap-1 border-t pt-3">
                <span className="text-xs text-muted-foreground">
                  {t("estCost")}
                </span>
                <span className="font-mono text-base font-semibold tabular-nums sm:text-lg">
                  {formatPkr(estCost, locale)}
                </span>
              </div>
              <div className="flex flex-col gap-1 border-t pt-3">
                <span className="text-xs text-muted-foreground">
                  {t("estPayback")}
                </span>
                <span className="font-mono text-base font-semibold tabular-nums sm:text-lg">
                  ~{paybackYears} {locale === "ur" ? "سال" : "Years"}
                </span>
              </div>
            </div>

            <Separator />

            <div className="grid gap-2.5 sm:grid-cols-2">
              <Button
                className="w-full"
                render={
                  <a
                    href={whatsAppHref}
                    target="_blank"
                    rel="noopener noreferrer"
                  />
                }
              >
                <MessageCircleIcon data-icon="inline-start" />
                {t("shareWhatsApp")}
              </Button>
              <CalBookingButton
                label={tCommon("bookConsultation")}
                variant="outline"
                className="w-full"
              />
            </div>
          </CardContent>

          {compact && (
            <CardFooter>
              <Button
                variant="ghost"
                size="sm"
                render={<Link href="/calculator" />}
                className="w-full"
              >
                {tCommon("viewDetails")}
                <ArrowRightIcon
                  data-icon="inline-end"
                  className="rtl:rotate-180"
                />
              </Button>
            </CardFooter>
          )}
        </Card>
      </div>

      {!compact && matchingPackage && (
        <section className="flex flex-col gap-6">
          <Separator />
          <h2 className="text-2xl font-semibold tracking-tight">
            {t("matchingPackage")}
          </h2>
          <div className="max-w-sm">
            <ProductCard product={matchingPackage} />
          </div>
        </section>
      )}
    </div>
  )
}
