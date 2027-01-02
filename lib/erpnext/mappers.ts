import { z } from "zod"

import { CATEGORIES, type ProductCategorySlug } from "@/data/catalog"
import type {
  StoreCatalogPayload,
  StoreConfig,
  StorefrontProduct,
  TrackedOrder,
} from "@/lib/storefront/types"

const CATEGORY_FALLBACK_IMAGE: Record<ProductCategorySlug, string> = {
  packages: "/images/prod-pkg-10kw-hybrid-lithium.png",
  panels: "/images/prod-panel-longi.png",
  inverters: "/images/live/sungrow-10kw-hybrid.webp",
  batteries: "/images/live/fox-ep11-battery.webp",
  accessories: "/images/prod-protection-db.png",
}

const localizedSchema = z.object({
  en: z.string().default(""),
  ur: z.string().default(""),
})

const rawProductSchema = z.object({
  id: z.string(),
  itemCode: z.string().optional(),
  websiteItemName: z.string().optional(),
  slug: z.string(),
  category: z
    .enum(["packages", "panels", "inverters", "batteries", "accessories"])
    .default("accessories"),
  brand: z.string().default("Smart Sun Power"),
  name: localizedSchema,
  shortDescription: localizedSchema,
  description: localizedSchema,
  pricePkr: z.number(),
  compareAtPkr: z.number().nullable().optional(),
  rating: z.number().default(0),
  reviewCount: z.number().default(0),
  inStock: z.boolean().default(true),
  featured: z.boolean().optional(),
  badge: localizedSchema.nullable().optional(),
  warranty: localizedSchema.optional(),
  capacityLabel: z.string().default(""),
  powerKw: z.number().nullable().optional(),
  calculatorTierKw: z.number().nullable().optional(),
  images: z.array(z.string()).default([]),
  highlights: z.array(localizedSchema).default([]),
  specs: z
    .array(
      z.object({
        label: localizedSchema,
        value: localizedSchema,
      })
    )
    .default([]),
})

const rawStoreConfigSchema = z.object({
  freeShippingThresholdPkr: z.number().default(200000),
  flatShippingFeePkr: z.number().default(2500),
  whatsappOtpEnabled: z.boolean().default(false),
  emailOtpEnabled: z.boolean().default(true),
  announcement: z
    .object({
      enabled: z.boolean().default(true),
      text: localizedSchema,
      href: z.string().default("/shop/packages"),
    })
    .default({
      enabled: false,
      text: { en: "", ur: "" },
      href: "/shop/packages",
    }),
  calculator: z
    .object({
      avgTariffPkrPerUnit: z.number().default(58),
      netMeteringExportPkr: z.number().default(27),
      unitsPerKwMonth: z.number().default(122),
      peakSunHours: z.number().default(4.5),
      systemCosts: z.record(z.string(), z.number()).default({}),
    })
    .default({
      avgTariffPkrPerUnit: 58,
      netMeteringExportPkr: 27,
      unitsPerKwMonth: 122,
      peakSunHours: 4.5,
      systemCosts: {},
    }),
})

export const rawCatalogResponseSchema = z.object({
  products: z.array(rawProductSchema).default([]),
  storeConfig: rawStoreConfigSchema.optional(),
})

export function resolveErpImageUrl(rawUrl: string, baseUrl: string): string {
  if (!rawUrl) return ""
  if (rawUrl.startsWith("http://") || rawUrl.startsWith("https://")) {
    return rawUrl
  }
  const cleanBase = baseUrl.replace(/\/+$/, "")
  const cleanPath = rawUrl.startsWith("/") ? rawUrl : `/${rawUrl}`
  return `${cleanBase}${cleanPath}`
}

export function mapRawProduct(
  raw: z.infer<typeof rawProductSchema>,
  erpBaseUrl: string
): StorefrontProduct {
  const category = raw.category
  const resolvedImages = raw.images
    .map((img) => resolveErpImageUrl(img, erpBaseUrl))
    .filter(Boolean)

  if (resolvedImages.length === 0) {
    resolvedImages.push(CATEGORY_FALLBACK_IMAGE[category])
  }

  return {
    id: raw.id,
    itemCode: raw.itemCode ?? raw.id,
    websiteItemName: raw.websiteItemName,
    slug: raw.slug,
    category,
    brand: raw.brand,
    name: {
      en: raw.name.en,
      ur: raw.name.ur || raw.name.en,
    },
    shortDescription: {
      en: raw.shortDescription.en,
      ur: raw.shortDescription.ur || raw.shortDescription.en,
    },
    description: {
      en: raw.description.en,
      ur: raw.description.ur || raw.description.en,
    },
    pricePkr: Math.round(raw.pricePkr),
    compareAtPkr:
      raw.compareAtPkr && raw.compareAtPkr > raw.pricePkr
        ? Math.round(raw.compareAtPkr)
        : undefined,
    rating: raw.rating,
    reviewCount: raw.reviewCount,
    inStock: raw.inStock,
    featured: raw.featured,
    badge: raw.badge
      ? {
          en: raw.badge.en || raw.badge.ur,
          ur: raw.badge.ur || raw.badge.en,
        }
      : undefined,
    warranty: raw.warranty
      ? {
          en: raw.warranty.en || "Official Warranty",
          ur: raw.warranty.ur || raw.warranty.en || "آفیشل وارنٹی",
        }
      : { en: "Official Warranty", ur: "آفیشل وارنٹی" },
    capacityLabel: raw.capacityLabel,
    powerKw: raw.powerKw ?? undefined,
    calculatorTierKw: raw.calculatorTierKw ?? null,
    images: resolvedImages,
    highlights: raw.highlights.map((h) => ({ en: h.en, ur: h.ur || h.en })),
    specs: raw.specs.map((s) => ({
      label: { en: s.label.en, ur: s.label.ur || s.label.en },
      value: { en: s.value.en, ur: s.value.ur || s.value.en },
    })),
  }
}

export const DEFAULT_STORE_CONFIG: StoreConfig = {
  freeShippingThresholdPkr: 200000,
  flatShippingFeePkr: 2500,
  whatsappOtpEnabled: false,
  emailOtpEnabled: true,
  announcement: {
    enabled: true,
    text: {
      en: "Use code SOLAR5 for 5% off solar packages · Free insured delivery over PKR 200,000",
      ur: "کوڈ SOLAR5 سے مکمل سولر پیکجز پر 5% رعایت · 2 لاکھ سے زائد پر مفت ڈیلیوری",
    },
    href: "/shop/packages",
  },
  calculator: {
    avgTariffPkrPerUnit: 58,
    netMeteringExportPkr: 27,
    unitsPerKwMonth: 122,
    peakSunHours: 4.5,
    systemCosts: {
      5: 895000,
      10: 1890000,
      15: 2450000,
      20: 3150000,
      25: 3850000,
      30: 4600000,
    },
  },
}

export function mapRawCatalog(
  raw: unknown,
  erpBaseUrl: string
): StoreCatalogPayload {
  const parsed = rawCatalogResponseSchema.parse(raw)
  const products = parsed.products.map((p) => mapRawProduct(p, erpBaseUrl))

  const tierCosts: Record<number, number> = {
    ...DEFAULT_STORE_CONFIG.calculator.systemCosts,
  }
  if (parsed.storeConfig?.calculator.systemCosts) {
    for (const [k, v] of Object.entries(
      parsed.storeConfig.calculator.systemCosts
    )) {
      const kw = Number(k)
      if (Number.isFinite(kw) && v > 0) {
        tierCosts[kw] = Math.round(v)
      }
    }
  }

  const storeConfig: StoreConfig = parsed.storeConfig
    ? {
        freeShippingThresholdPkr: parsed.storeConfig.freeShippingThresholdPkr,
        flatShippingFeePkr: parsed.storeConfig.flatShippingFeePkr,
        whatsappOtpEnabled: parsed.storeConfig.whatsappOtpEnabled,
        emailOtpEnabled: parsed.storeConfig.emailOtpEnabled,
        announcement: parsed.storeConfig.announcement,
        calculator: {
          ...parsed.storeConfig.calculator,
          systemCosts: tierCosts,
        },
      }
    : DEFAULT_STORE_CONFIG

  return {
    products,
    categories: CATEGORIES,
    storeConfig,
    source: "erpnext",
  }
}

export function mapRawOrder(raw: unknown): TrackedOrder | null {
  if (!raw || typeof raw !== "object") return null
  return raw as TrackedOrder
}

export function normalizePkPhoneLast10(raw?: string | null): string {
  if (!raw) return ""
  const digits = raw.replace(/\D/g, "")
  return digits.length < 10 ? digits : digits.slice(-10)
}

