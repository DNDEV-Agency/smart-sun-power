import { describe, expect, it } from "vitest"

import {
  mapRawCatalog,
  mapRawProduct,
  normalizePkPhoneLast10,
  resolveErpImageUrl,
} from "@/lib/erpnext/mappers"
import { MockStorefrontAdapter } from "@/lib/storefront/adapters/mock"

describe("ERPNext ACL mappers", () => {
  it("resolves relative Frappe /files/ URLs to absolute URLs", () => {
    expect(
      resolveErpImageUrl(
        "/files/Sungrow MG6RL.webp",
        "https://erp.smartsunpower.pk/"
      )
    ).toBe("https://erp.smartsunpower.pk/files/Sungrow MG6RL.webp")
    expect(
      resolveErpImageUrl(
        "https://cdn.example.com/a.webp",
        "https://erp.smartsunpower.pk"
      )
    ).toBe("https://cdn.example.com/a.webp")
  })

  it("falls back to category image and English text when Urdu/image missing", () => {
    const product = mapRawProduct(
      {
        id: "TEST-PANEL-590",
        slug: "test-panel-590",
        category: "panels",
        brand: "LONGi",
        name: { en: "LONGi 590W Panel", ur: "" },
        shortDescription: { en: "High efficiency module", ur: "" },
        description: { en: "Full description", ur: "" },
        pricePkr: 23500.4,
        rating: 0,
        reviewCount: 0,
        inStock: true,
        capacityLabel: "590W",
        images: [],
        highlights: [],
        specs: [],
      },
      "https://erp.smartsunpower.pk"
    )

    expect(product.pricePkr).toBe(23500)
    expect(product.name.ur).toBe("LONGi 590W Panel")
    expect(product.images).toEqual(["/images/prod-panel-longi.png"])
  })

  it("maps raw catalog response and merges live calculator tier prices", () => {
    const catalog = mapRawCatalog(
      {
        products: [
          {
            id: "PKG-10KW",
            slug: "pkg-10kw",
            category: "packages",
            brand: "Smart Sun Power",
            name: { en: "10kW Solar Package", ur: "" },
            shortDescription: { en: "10kW turnkey", ur: "" },
            description: { en: "10kW turnkey", ur: "" },
            pricePkr: 1750000,
            rating: 4.8,
            reviewCount: 12,
            inStock: true,
            calculatorTierKw: 10,
            capacityLabel: "10 kW",
            images: ["/files/pkg.png"],
            highlights: [],
            specs: [],
          },
        ],
        storeConfig: {
          freeShippingThresholdPkr: 250000,
          flatShippingFeePkr: 3000,
          whatsappOtpEnabled: false,
          emailOtpEnabled: true,
          announcement: {
            enabled: true,
            text: { en: "Sale!", ur: "سیل!" },
            href: "/shop",
          },
          calculator: {
            avgTariffPkrPerUnit: 62,
            netMeteringExportPkr: 26,
            unitsPerKwMonth: 125,
            peakSunHours: 4.6,
            systemCosts: { "10": 1750000 },
          },
        },
      },
      "https://erp.smartsunpower.pk"
    )

    expect(catalog.source).toBe("erpnext")
    expect(catalog.products).toHaveLength(1)
    expect(catalog.products[0].images[0]).toBe(
      "https://erp.smartsunpower.pk/files/pkg.png"
    )
    expect(catalog.storeConfig.calculator.systemCosts[10]).toBe(1750000)
    expect(catalog.storeConfig.freeShippingThresholdPkr).toBe(250000)
  })

  it("normalizes Pakistani phone formats consistently", () => {
    expect(normalizePkPhoneLast10("+92 300 0300636")).toBe("3000300636")
    expect(normalizePkPhoneLast10("0300-0300636")).toBe("3000300636")
    expect(normalizePkPhoneLast10("3000300636")).toBe("3000300636")
  })
})

describe("MockStorefrontAdapter parity", () => {
  it("validates SOLAR5 promo and computes shipping", async () => {
    const adapter = new MockStorefrontAdapter()
    const valid = await adapter.validatePromoCode("solar5", 100000)
    expect(valid.valid).toBe(true)
    expect(valid.discountPkr).toBe(5000)

    const invalid = await adapter.validatePromoCode("NOPE", 100000)
    expect(invalid.valid).toBe(false)
    expect(invalid.discountPkr).toBe(0)
  })
})

