import { setRequestLocale } from "next-intl/server"
import { notFound } from "next/navigation"

import { ProductDetailClient } from "@/components/product-detail-client"
import { getLocalized, getProductBySlug, PRODUCTS } from "@/data/catalog"
import type { AppLocale } from "@/i18n/routing"
import { buildPageMetadata, buildProductJsonLd } from "@/lib/seo"

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>
}) {
  const { locale, slug } = await params
  const typedLocale = locale as AppLocale
  const product = getProductBySlug(slug)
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
  const product = getProductBySlug(slug)
  if (!product) {
    notFound()
  }

  const related = PRODUCTS.filter(
    (p) => p.id !== product.id && (p.category === product.category || p.featured)
  ).slice(0, 4)

  const jsonLd = buildProductJsonLd(product, typedLocale)

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ProductDetailClient product={product} related={related} />
    </>
  )
}
