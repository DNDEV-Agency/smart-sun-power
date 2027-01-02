import { describe, expect, it, vi } from "vitest"

vi.mock("server-only", () => ({}))

import { DEFAULT_STORE_CONFIG } from "@/lib/erpnext/mappers"
import { ErpnextStorefrontAdapter } from "@/lib/storefront/adapters/erpnext"
import { getCatalogSafe } from "@/lib/storefront"

describe("getCatalogSafe strict live mode", () => {
  it("returns empty products array when ERPNext responds cleanly with 0 published items", async () => {
    process.env.STOREFRONT_DATA_SOURCE = "erpnext"
    process.env.ERPNEXT_URL = "https://erp.example.com"
    process.env.ERPNEXT_API_KEY = "k"
    process.env.ERPNEXT_API_SECRET = "s"

    const spy = vi
      .spyOn(ErpnextStorefrontAdapter.prototype, "getCatalog")
      .mockResolvedValueOnce({
        products: [],
        categories: [],
        storeConfig: DEFAULT_STORE_CONFIG,
        source: "erpnext",
      })

    const result = await getCatalogSafe()
    expect(result.source).toBe("erpnext")
    expect(result.products).toEqual([])
    spy.mockRestore()
  })

  it("falls back to mock catalog only when ERPNext throws an error", async () => {
    process.env.STOREFRONT_DATA_SOURCE = "erpnext"
    process.env.ERPNEXT_URL = "https://erp.example.com"
    process.env.ERPNEXT_API_KEY = "k"
    process.env.ERPNEXT_API_SECRET = "s"

    const warnSpy = vi.spyOn(console, "warn").mockImplementation(() => {})
    const spy = vi
      .spyOn(ErpnextStorefrontAdapter.prototype, "getCatalog")
      .mockRejectedValueOnce(new Error("ECONNREFUSED"))

    const result = await getCatalogSafe()
    expect(result.source).toBe("mock")
    expect(result.products.length).toBeGreaterThan(0)
    spy.mockRestore()
    warnSpy.mockRestore()
  })
})

