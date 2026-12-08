"use client"

import {
  ArrowRightIcon,
  MessageCircleIcon,
  SunIcon,
  ZapIcon,
} from "lucide-react"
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
    <div className="flex flex-col gap-8">
      <div className="grid gap-6 lg:grid-cols-12">
        <Card className="lg:col-span-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <ZapIcon className="size-5 text-muted-foreground" />
              {t("title")}
            </CardTitle>
            <CardDescription>{t("subtitle")}</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-6">
            <Field>
              <div className="flex items-center justify-between gap-2">
                <FieldLabel>{t("monthlyBill")}</FieldLabel>
                <span className="font-mono text-base font-bold">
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
              <div className="flex justify-between text-xs text-muted-foreground">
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
                onValueChange={(val) => {
                  if (val.length > 0) {
                    feedback("toggle")
                    setSystemType(val)
                  }
                }}
                className="grid w-full grid-cols-1 gap-2 sm:grid-cols-2"
              >
                <ToggleGroupItem
                  value="hybrid"
                  variant="outline"
                  className="h-auto justify-start px-3 py-2.5 text-start text-xs sm:text-sm"
                >
                  {t("typeHybrid")}
                </ToggleGroupItem>
                <ToggleGroupItem
                  value="ongrid"
                  variant="outline"
                  className="h-auto justify-start px-3 py-2.5 text-start text-xs sm:text-sm"
                >
                  {t("typeOngrid")}
                </ToggleGroupItem>
              </ToggleGroup>
            </Field>

            <Field>
              <FieldLabel>{t("acCount")}</FieldLabel>
              <ToggleGroup
                value={acCount}
                deselectable={false}
                onValueChange={(val) => {
                  if (val.length > 0) {
                    feedback("tick")
                    setAcCount(val)
                  }
                }}
                className="flex flex-wrap gap-2"
              >
                {["1", "2", "3", "4", "5"].map((count) => (
                  <ToggleGroupItem
                    key={count}
                    value={count}
                    variant="outline"
                    className="min-w-12"
                  >
                    {count === "5" ? "5+" : count}
                  </ToggleGroupItem>
                ))}
              </ToggleGroup>
            </Field>
          </CardContent>
        </Card>

        <Card className="flex flex-col justify-between bg-muted/30 lg:col-span-6">
          <CardHeader>
            <div className="flex items-center justify-between gap-2">
              <Badge variant="default">
                <SunIcon className="me-1 size-3.5" />
                {t("recommendedSize")}
              </Badge>
              <Badge variant="outline">
                {isHybrid ? "Hybrid" : "On-Grid"}
              </Badge>
            </div>
            <CardTitle className="mt-2 font-mono text-4xl font-bold tracking-tight">
              {recommendedKw} kW
            </CardTitle>
            <CardDescription>
              {panelsNeeded} × 590W N-Type Bifacial · ~{estGeneration} kWh/mo
            </CardDescription>
          </CardHeader>

          <CardContent className="flex flex-col gap-5">
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl border bg-card p-3.5">
                <p className="text-xs text-muted-foreground">
                  {t("estMonthlySavings")}
                </p>
                <p className="mt-1 font-mono text-base font-bold sm:text-lg">
                  {formatPkr(estMonthlySavings, locale)}
                </p>
              </div>
              <div className="rounded-xl border bg-card p-3.5">
                <p className="text-xs text-muted-foreground">
                  {t("estAnnualSavings")}
                </p>
                <p className="mt-1 font-mono text-base font-bold sm:text-lg">
                  {formatPkr(estAnnualSavings, locale)}
                </p>
              </div>
              <div className="rounded-xl border bg-card p-3.5">
                <p className="text-xs text-muted-foreground">{t("estCost")}</p>
                <p className="mt-1 font-mono text-base font-bold sm:text-lg">
                  {formatPkr(estCost, locale)}
                </p>
              </div>
              <div className="rounded-xl border bg-card p-3.5">
                <p className="text-xs text-muted-foreground">
                  {t("estPayback")}
                </p>
                <p className="mt-1 font-mono text-base font-bold sm:text-lg">
                  ~{paybackYears} {locale === "ur" ? "سال" : "Years"}
                </p>
              </div>
            </div>

            <Separator />

            <div className="grid gap-2.5 sm:grid-cols-2">
              <Button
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
              />
            </div>

            {compact && (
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
            )}
          </CardContent>
        </Card>
      </div>

      {!compact && matchingPackage && (
        <section className="flex flex-col gap-4">
          <h2 className="text-xl font-bold tracking-tight">
            {t("matchingPackage")}
          </h2>
          <div className="max-w-md">
            <ProductCard product={matchingPackage} />
          </div>
        </section>
      )}
    </div>
  )
}
