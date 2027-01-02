import "server-only"

import { isErpNextConfigured } from "@/lib/erpnext/client"
import { ErpnextStorefrontAdapter } from "@/lib/storefront/adapters/erpnext"
import { MockStorefrontAdapter } from "@/lib/storefront/adapters/mock"
import type { StorefrontRepository } from "@/lib/storefront/ports"
import type { StoreCatalogPayload } from "@/lib/storefront/types"

const mockAdapter = new MockStorefrontAdapter()
let erpAdapter: ErpnextStorefrontAdapter | null = null

export function getStorefrontSource(): "erpnext" | "mock" {
  const mode = process.env.STOREFRONT_DATA_SOURCE?.trim().toLowerCase()
  if (mode === "mock") return "mock"
  if (mode === "erpnext" && isErpNextConfigured()) return "erpnext"
  return isErpNextConfigured() ? "erpnext" : "mock"
}

export function getStorefront(): StorefrontRepository {
  if (getStorefrontSource() === "erpnext") {
    if (!erpAdapter) {
      erpAdapter = new ErpnextStorefrontAdapter()
    }
    return erpAdapter
  }
  return mockAdapter
}

/**
 * Build- and outage-safe catalog read.
 * Falls back cleanly to the mock catalog when ERPNext is unreachable or has 0 published items.
 */
export async function getCatalogSafe(): Promise<StoreCatalogPayload> {
  const repo = getStorefront()
  if (repo.source === "mock") {
    return repo.getCatalog()
  }
  try {
    const live = await repo.getCatalog()
    if (live.products.length === 0) {
      const fallback = await mockAdapter.getCatalog()
      return { ...fallback, storeConfig: live.storeConfig }
    }
    return live
  } catch (err) {
    console.warn("[storefront] ERPNext catalog unavailable, using fallback:", err)
    return mockAdapter.getCatalog()
  }
}

