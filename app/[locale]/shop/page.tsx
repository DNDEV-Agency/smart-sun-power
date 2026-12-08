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
    title: typedLocale === "ur" ? "سولر ویب شاپ" : "Solar Web Shop (PKR)",
    description:
      typedLocale === "ur"
        ? "پاکستان میں سولر پینلز، انورٹرز، لیتھیم بیٹریاں اور مکمل پیکجز آن لائن خریدیں۔"
        : "Browse verified Tier-1 solar panels, hybrid & on-grid inverters, lithium batteries, and turnkey 5kW–15kW solar packages with PKR pricing.",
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
    <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-8 sm:px-6 sm:py-10">
      <div className="flex flex-col gap-1.5">
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
          {t("title")}
        </h1>
        <p className="max-w-2xl text-sm text-muted-foreground sm:text-base">
          {t("subtitle")}
        </p>
      </div>
      <ShopCatalog />
    </div>
  )
}
