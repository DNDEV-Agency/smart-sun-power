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
import { buildPageMetadata } from "@/lib/seo"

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
    image: cat.image,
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

  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          {getLocalized(cat.name, typedLocale)}
        </h1>
        <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          {getLocalized(cat.description, typedLocale)}
        </p>
      </div>
      <ShopCatalog initialCategory={cat.slug as ProductCategorySlug} />
    </div>
  )
}
