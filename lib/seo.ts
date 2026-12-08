import type { Metadata } from "next"

import { getLocalized, type Product } from "@/data/catalog"
import type { BlogArticle } from "@/data/content"
import type { SolarService } from "@/data/services"
import type { AppLocale } from "@/i18n/routing"
import { SITE_CONFIG } from "@/lib/site-config"

export function buildLocaleUrl(path: string, locale: AppLocale): string {
  const normalized = path.startsWith("/") ? path : `/${path}`
  const prefix = locale === "en" ? "" : `/${locale}`
  return `${SITE_CONFIG.url}${prefix}${normalized === "/" ? "" : normalized}`
}

export function buildPageMetadata({
  title,
  description,
  path,
  locale,
  image,
}: {
  title: string
  description: string
  path: string
  locale: AppLocale
  image?: string
}): Metadata {
  const canonical = buildLocaleUrl(path, locale)
  return {
    title,
    description,
    alternates: {
      canonical,
      languages: {
        "en-PK": buildLocaleUrl(path, "en"),
        "ur-PK": buildLocaleUrl(path, "ur"),
        "x-default": buildLocaleUrl(path, "en"),
      },
    },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: SITE_CONFIG.name,
      locale: locale === "ur" ? "ur_PK" : "en_PK",
      type: "website",
      images: image ? [{ url: image, width: 1200, height: 630, alt: title }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: image ? [image] : undefined,
    },
  }
}

export function buildOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: SITE_CONFIG.name,
    url: SITE_CONFIG.url,
    description: SITE_CONFIG.tagline,
    telephone: SITE_CONFIG.phoneSales,
    email: SITE_CONFIG.email,
    priceRange: "PKR 22,900 - PKR 2,450,000",
    areaServed: {
      "@type": "Country",
      name: "Pakistan",
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: "Street 42, Sector C, PWD Housing Society",
      addressLocality: "Islamabad",
      addressCountry: "PK",
    },
    sameAs: Object.values(SITE_CONFIG.socials),
  }
}

export function buildProductJsonLd(product: Product, locale: AppLocale) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: getLocalized(product.name, locale),
    description: getLocalized(product.description, locale),
    image: product.images,
    sku: product.id,
    brand: {
      "@type": "Brand",
      name: product.brand,
    },
    offers: {
      "@type": "Offer",
      url: buildLocaleUrl(`/products/${product.slug}`, locale),
      priceCurrency: "PKR",
      price: product.pricePkr,
      availability: product.inStock
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
      itemCondition: "https://schema.org/NewCondition",
      seller: {
        "@type": "Organization",
        name: SITE_CONFIG.name,
      },
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: product.rating,
      reviewCount: product.reviewCount,
    },
  }
}

export function buildServiceJsonLd(service: SolarService, locale: AppLocale) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: getLocalized(service.title, locale),
    description: getLocalized(service.description, locale),
    provider: {
      "@type": "LocalBusiness",
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.url,
    },
    areaServed: "Pakistan",
    offers: {
      "@type": "Offer",
      priceCurrency: "PKR",
      price: service.startingPricePkr,
    },
  }
}

export function buildArticleJsonLd(article: BlogArticle, locale: AppLocale) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: getLocalized(article.title, locale),
    description: getLocalized(article.excerpt, locale),
    image: [article.image],
    datePublished: article.publishedAt,
    author: {
      "@type": "Person",
      name: article.author,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.url,
    },
  }
}
