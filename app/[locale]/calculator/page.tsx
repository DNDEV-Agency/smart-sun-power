import { getTranslations, setRequestLocale } from "next-intl/server"

import { SolarCalculator } from "@/components/solar-calculator"
import type { AppLocale } from "@/i18n/routing"
import { buildPageMetadata } from "@/lib/seo"

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  const typedLocale = locale as AppLocale
  return buildPageMetadata({
    title:
      typedLocale === "ur"
        ? "سولر سائز اور بچت کیلکولیٹر"
        : "Solar Size & Savings Estimator",
    description:
      typedLocale === "ur"
        ? "اپنے ماہانہ بجلی بل کی بنیاد پر موزوں سولر کلو واٹ، پینلز اور بچت کیلکولیٹ کریں۔"
        : "Estimate your ideal 5kW, 10kW, or 15kW solar system size, panel count, PKR savings, and payback period for Pakistani electricity tariffs.",
    path: "/calculator",
    locale: typedLocale,
  })
}

export default async function CalculatorPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  setRequestLocale(locale)
  const t = await getTranslations("calculator")

  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          {t("title")}
        </h1>
        <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          {t("subtitle")}
        </p>
      </div>
      <SolarCalculator />
    </div>
  )
}
