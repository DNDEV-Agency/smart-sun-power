import { setRequestLocale } from "next-intl/server"
import { notFound } from "next/navigation"

import { ShopCatalog } from "@/components/shop-catalog"
import {
  CATEGORIES,
  getCategoryBySlug,
  getLocalized,
  type ProductCategorySlug,
} from "@/data/catalog"
import type { AppLocale } from "@/i18n/routing"
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo"
import { getCatalogSafe } from "@/lib/storefront"

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ category: c.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; category: string }>
}) {
  const { locale, category } = await params
  const typedLocale = locale as AppLocale
  const cat = getCategoryBySlug(category)
  if (!cat) {
    return {}
  }
  return buildPageMetadata({
    title: getLocalized(cat.name, typedLocale),
    description: getLocalized(cat.description, typedLocale),
    path: `/shop/${cat.slug}`,
    locale: typedLocale,
  })
}

export default async function CategoryShopPage({
  params,
}: {
  params: Promise<{ locale: string; category: string }>
}) {
  const { locale, category } = await params
  setRequestLocale(locale)
  const typedLocale = locale as AppLocale
  const cat = getCategoryBySlug(category)
  if (!cat) {
    notFound()
  }

  const { products } = await getCatalogSafe()
  const breadcrumbJsonLd = buildBreadcrumbJsonLd(
    [
      { name: typedLocale === "ur" ? "ہوم" : "Home", path: "/" },
      { name: typedLocale === "ur" ? "شاپ" : "Shop", path: "/shop" },
      { name: getLocalized(cat.name, typedLocale), path: `/shop/${cat.slug}` },
    ],
    typedLocale
  )

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <div className="mx-auto flex max-w-7xl flex-col px-4 pb-16 sm:px-6 lg:px-8">
        <h1 className="sr-only">{getLocalized(cat.name, typedLocale)}</h1>
        <ShopCatalog
          initialCategory={cat.slug as ProductCategorySlug}
          products={products}
        />
      </div>
    </>
  )
}
