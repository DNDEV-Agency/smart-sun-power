import { getTranslations, setRequestLocale } from "next-intl/server"

import { ShopCatalog } from "@/components/shop-catalog"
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
    title: typedLocale === "ur" ? "سولر آلات اور سسٹمز" : "Solar Equipment & Systems",
    description:
      typedLocale === "ur"
        ? "پاکستان میں سولر پینلز، انورٹرز، لیتھیم بیٹریاں اور مکمل پیکجز آن لائن خریدیں۔"
        : "Browse verified Tier-1 solar panels, hybrid and on-grid inverters, lithium batteries, and installed 5kW to 15kW solar packages with PKR pricing.",
    path: "/shop",
    locale: typedLocale,
  })
}

export default async function ShopPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  setRequestLocale(locale)
  const t = await getTranslations("shop")

  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          {t("title")}
        </h1>
        <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          {t("subtitle")}
        </p>
      </div>
      <ShopCatalog />
    </div>
  )
}
