import { setRequestLocale } from "next-intl/server"
import { notFound } from "next/navigation"

import { ProductDetailClient } from "@/components/product-detail-client"
import { getCategoryBySlug, getLocalized } from "@/data/catalog"
import type { AppLocale } from "@/i18n/routing"
import {
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  buildProductJsonLd,
} from "@/lib/seo"
import { getCatalogSafe } from "@/lib/storefront"

export const dynamicParams = true

export async function generateStaticParams() {
  const { products } = await getCatalogSafe()
  return products.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>
}) {
  const { locale, slug } = await params
  const typedLocale = locale as AppLocale
  const { products } = await getCatalogSafe()
  const product = products.find((p) => p.slug === slug)
  if (!product) {
    return {}
  }

  return buildPageMetadata({
    title: getLocalized(product.name, typedLocale),
    description: getLocalized(product.shortDescription, typedLocale),
    path: `/products/${product.slug}`,
    locale: typedLocale,
    image: product.images[0],
  })
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>
}) {
  const { locale, slug } = await params
  setRequestLocale(locale)
  const typedLocale = locale as AppLocale
  const { products } = await getCatalogSafe()
  const product = products.find((p) => p.slug === slug)
  if (!product) {
    notFound()
  }

  const related = products
    .filter(
      (p) =>
        p.id !== product.id && (p.category === product.category || p.featured)
    )
    .slice(0, 4)

  const category = getCategoryBySlug(product.category)
  const jsonLd = buildProductJsonLd(product, typedLocale)
  const breadcrumbJsonLd = buildBreadcrumbJsonLd(
    [
      { name: typedLocale === "ur" ? "ہوم" : "Home", path: "/" },
      { name: typedLocale === "ur" ? "شاپ" : "Shop", path: "/shop" },
      ...(category
        ? [
            {
              name: getLocalized(category.name, typedLocale),
              path: `/shop/${category.slug}`,
            },
          ]
        : []),
      {
        name: getLocalized(product.name, typedLocale),
        path: `/products/${product.slug}`,
      },
    ],
    typedLocale
  )

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <ProductDetailClient product={product} related={related} />
    </>
  )
}
