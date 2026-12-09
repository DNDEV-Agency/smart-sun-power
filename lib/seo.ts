import type { Metadata } from "next"

import { getLocalized, type Product } from "@/data/catalog"
import type { BlogArticle } from "@/data/content"
import {
  getSeedProductReviews,
  getSeedProductStats,
} from "@/data/product-reviews"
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
  noIndex = false,
}: {
  title: string
  description: string
  path: string
  locale: AppLocale
  image?: string
  noIndex?: boolean
}): Metadata {
  const canonical = buildLocaleUrl(path, locale)
  return {
    title,
    description,
    robots: noIndex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
          },
        },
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
      images: image
        ? [{ url: image, width: 1200, height: 630, alt: title }]
        : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: image ? [image] : undefined,
    },
  }
}

export function buildBreadcrumbJsonLd(
  items: { name: string; path: string }[],
  locale: AppLocale
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: buildLocaleUrl(item.path, locale),
    })),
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
    currenciesAccepted: "PKR",
    paymentAccepted: "Cash on Delivery, Bank Transfer (IBFT), JazzCash, EasyPaisa",
    areaServed: [
      { "@type": "Country", name: "Pakistan" },
      { "@type": "City", name: "Islamabad" },
      { "@type": "City", name: "Rawalpindi" },
      { "@type": "City", name: "Karachi" },
      { "@type": "City", name: "Lahore" },
      { "@type": "City", name: "Multan" },
      { "@type": "City", name: "Faisalabad" },
      { "@type": "City", name: "Peshawar" },
    ],
    address: {
      "@type": "PostalAddress",
      streetAddress: "Street 42, Sector C, PWD Housing Society",
      addressLocality: "Islamabad",
      addressRegion: "Islamabad Capital Territory",
      addressCountry: "PK",
    },
    department: SITE_CONFIG.offices.map((office) => ({
      "@type": "LocalBusiness",
      name: `${SITE_CONFIG.name} (${office.cityEn})`,
      telephone: office.phone,
      address: {
        "@type": "PostalAddress",
        streetAddress: office.addressEn,
        addressLocality: office.cityEn,
        addressCountry: "PK",
      },
    })),
    sameAs: Object.values(SITE_CONFIG.socials),
  }
}

export function buildProductJsonLd(product: Product, locale: AppLocale) {
  const seedStats = getSeedProductStats(product.id)
  const seedReviews = getSeedProductReviews(product.id)
  const freeShipping = product.pricePkr >= 200000

  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: getLocalized(product.name, locale),
    description: getLocalized(product.description, locale),
    image: product.images.map((img) =>
      img.startsWith("http") ? img : `${SITE_CONFIG.url}${img}`
    ),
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
      shippingDetails: {
        "@type": "OfferShippingDetails",
        shippingRate: {
          "@type": "MonetaryAmount",
          value: freeShipping ? 0 : 2500,
          currency: "PKR",
        },
        shippingDestination: {
          "@type": "DefinedRegion",
          addressCountry: "PK",
        },
        deliveryTime: {
          "@type": "ShippingDeliveryTime",
          handlingTime: {
            "@type": "QuantitativeValue",
            minValue: 0,
            maxValue: 1,
            unitCode: "DAY",
          },
          transitTime: {
            "@type": "QuantitativeValue",
            minValue: 1,
            maxValue: 4,
            unitCode: "DAY",
          },
        },
      },
      hasMerchantReturnPolicy: {
        "@type": "MerchantReturnPolicy",
        applicableCountry: "PK",
        returnPolicyCategory:
          "https://schema.org/MerchantReturnFiniteReturnWindow",
        merchantReturnDays: 7,
        returnMethod: "https://schema.org/ReturnByMail",
        returnFees: "https://schema.org/FreeReturn",
      },
    },
    ...(seedStats.count > 0
      ? {
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: seedStats.average,
            reviewCount: seedStats.count,
            bestRating: 5,
            worstRating: 1,
          },
          review: seedReviews.map((rev) => ({
            "@type": "Review",
            author: {
              "@type": "Person",
              name: rev.authorName,
            },
            datePublished: rev.date,
            name: getLocalized(rev.title, locale),
            reviewBody: getLocalized(rev.comment, locale),
            reviewRating: {
              "@type": "Rating",
              ratingValue: rev.rating,
              bestRating: 5,
              worstRating: 1,
            },
          })),
        }
      : {}),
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

export function buildHomeSolutionsJsonLd(
  services: SolarService[],
  locale: AppLocale
) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name:
      locale === "ur"
        ? "اسمارٹ سن پاور سولر سولوشنز"
        : "Smart Sun Power Solar Solutions",
    itemListElement: services.map((service, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      item: {
        "@type": "Service",
        name: getLocalized(service.title, locale),
        description: getLocalized(service.summary, locale),
        url: buildLocaleUrl(`/services/${service.slug}`, locale),
        provider: {
          "@type": "LocalBusiness",
          name: SITE_CONFIG.name,
        },
        areaServed: "Pakistan",
      },
    })),
  }
}

export function buildArticleJsonLd(article: BlogArticle, locale: AppLocale) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: getLocalized(article.title, locale),
    description: getLocalized(article.excerpt, locale),
    image: [
      article.image.startsWith("http")
        ? article.image
        : `${SITE_CONFIG.url}${article.image}`,
    ],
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
