"use client"

import * as React from "react"

import { CATEGORIES, type ProductCategory } from "@/data/catalog"
import type {
  StoreCatalogPayload,
  StoreConfig,
  StorefrontProduct,
} from "@/lib/storefront/types"

const FALLBACK_CONFIG: StoreConfig = {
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

interface StorefrontContextValue {
  products: StorefrontProduct[]
  categories: ProductCategory[]
  storeConfig: StoreConfig
  source: "erpnext" | "mock"
  getProductBySlug: (slug: string) => StorefrontProduct | undefined
  getProductById: (id: string) => StorefrontProduct | undefined
}

const DEFAULT_VALUE: StorefrontContextValue = {
  products: [],
  categories: CATEGORIES,
  storeConfig: FALLBACK_CONFIG,
  source: "mock",
  getProductBySlug: () => undefined,
  getProductById: () => undefined,
}

const StorefrontContext =
  React.createContext<StorefrontContextValue>(DEFAULT_VALUE)

export function StorefrontProvider({
  initialCatalog,
  children,
}: {
  initialCatalog?: StoreCatalogPayload
  children: React.ReactNode
}) {
  const products = initialCatalog?.products ?? DEFAULT_VALUE.products
  const categories = initialCatalog?.categories ?? DEFAULT_VALUE.categories
  const storeConfig = initialCatalog?.storeConfig ?? FALLBACK_CONFIG
  const source = initialCatalog?.source ?? "mock"

  const bySlug = React.useMemo(() => {
    const map = new Map<string, StorefrontProduct>()
    for (const product of products) {
      map.set(product.slug, product)
    }
    return map
  }, [products])

  const byId = React.useMemo(() => {
    const map = new Map<string, StorefrontProduct>()
    for (const product of products) {
      map.set(product.id, product)
      if (product.itemCode) {
        map.set(product.itemCode, product)
      }
    }
    return map
  }, [products])

  const getProductBySlug = React.useCallback(
    (slug: string) => bySlug.get(slug),
    [bySlug]
  )

  const getProductById = React.useCallback(
    (id: string) => byId.get(id),
    [byId]
  )

  const value = React.useMemo(
    () => ({
      products,
      categories,
      storeConfig,
      source,
      getProductBySlug,
      getProductById,
    }),
    [products, categories, storeConfig, source, getProductBySlug, getProductById]
  )

  return (
    <StorefrontContext.Provider value={value}>
      {children}
    </StorefrontContext.Provider>
  )
}

export function useStorefront() {
  return React.useContext(StorefrontContext)
}

