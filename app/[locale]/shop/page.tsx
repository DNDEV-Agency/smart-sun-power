import { getTranslations, setRequestLocale } from "next-intl/server"

import { ShopCatalog } from "@/components/shop-catalog"
import type { AppLocale } from "@/i18n/routing"
import { buildPageMetadata } from "@/lib/seo"
import { getCatalogSafe } from "@/lib/storefront"

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  const typedLocale = locale as AppLocale
  return buildPageMetadata({
    title: typedLocale === "ur" ? "سولر شاپ" : "Shop Solar Equipment",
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
  const { products } = await getCatalogSafe()

  return (
    <div className="mx-auto flex max-w-7xl flex-col px-4 pb-16 sm:px-6 lg:px-8">
      <h1 className="sr-only">{t("title")}</h1>
      <ShopCatalog products={products} />
    </div>
  )
}
