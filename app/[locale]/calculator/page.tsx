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
        ? "اپنے دن اور رات کے آلات — اے سی، فریج، پنکھے، لائٹس — درج کریں اور موزوں ہائبرڈ سولر سسٹم، بیٹری، بچت اور لاگت واپسی کا اندازہ لگائیں۔"
        : "Enter your daytime and nighttime appliances — ACs, refrigerators, fans, lights and more — to estimate hybrid solar system size, battery, PKR savings, and payback on Pakistani electricity tariffs.",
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
    <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <h1 className="text-[34px] leading-[1.04] font-[450] tracking-[-0.045em] text-foreground sm:text-[44px] rtl:font-medium rtl:tracking-normal rtl:leading-[1.35]">
        {t("title")}
      </h1>
      <SolarCalculator />
    </div>
  )
}
