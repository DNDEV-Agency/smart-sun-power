import { CATEGORIES, PRODUCTS } from "@/data/catalog"
import { SEED_PRODUCT_REVIEWS } from "@/data/product-reviews"
import { DEFAULT_STORE_CONFIG } from "@/lib/erpnext/mappers"
import type { StorefrontRepository } from "@/lib/storefront/ports"
import type {
  AccountOverview,
  LeadInput,
  LeadResult,
  OtpRequestResult,
  OtpVerifyResult,
  PlaceOrderInput,
  PlaceOrderResult,
  PromoValidationResult,
  StoreAddress,
  StoreCatalogPayload,
  StorefrontProduct,
  StorefrontReview,
  SubmitReviewInput,
  TrackedOrder,
} from "@/lib/storefront/types"

export class MockStorefrontAdapter implements StorefrontRepository {
  readonly source = "mock" as const

  async getCatalog(): Promise<StoreCatalogPayload> {
    return {
      products: PRODUCTS.map((p) => ({ ...p, itemCode: p.id })),
      categories: CATEGORIES,
      storeConfig: DEFAULT_STORE_CONFIG,
      source: "mock",
    }
  }

  async getProductBySlug(slug: string): Promise<StorefrontProduct | null> {
    const found = PRODUCTS.find((p) => p.slug === slug)
    return found ? { ...found, itemCode: found.id } : null
  }

  async validatePromoCode(
    code: string,
    subtotalPkr: number
  ): Promise<PromoValidationResult> {
    const clean = code.trim().toUpperCase()
    if (clean === "SOLAR5" && subtotalPkr > 0) {
      return {
        valid: true,
        code: "SOLAR5",
        discountPkr: Math.round(subtotalPkr * 0.05),
        couponName: "SOLAR5",
      }
    }
    return { valid: false, code: clean, discountPkr: 0 }
  }

  async placeOrder(input: PlaceOrderInput): Promise<PlaceOrderResult> {
    let subtotal = 0
    for (const item of input.items) {
      const prod = PRODUCTS.find(
        (p) => p.id === item.productId || p.id === item.itemCode
      )
      if (prod) {
        subtotal += prod.pricePkr * Math.max(1, item.quantity)
      }
    }
    const promo = input.promoCode
      ? await this.validatePromoCode(input.promoCode, subtotal)
      : { valid: false, discountPkr: 0, code: "" }
    const shippingPkr =
      subtotal >= DEFAULT_STORE_CONFIG.freeShippingThresholdPkr ||
      subtotal === 0
        ? 0
        : DEFAULT_STORE_CONFIG.flatShippingFeePkr
    return {
      orderId: input.idempotencyKey,
      status: "confirmed",
      subtotalPkr: subtotal,
      discountPkr: promo.discountPkr,
      shippingPkr,
      totalPkr: Math.max(0, subtotal - promo.discountPkr + shippingPkr),
      promoCode: promo.valid ? promo.code : null,
      createdAt: new Date().toISOString(),
    }
  }

  async trackOrder(
    _orderId: string,
    _phone?: string,
    _ownerCustomerId?: string
  ): Promise<TrackedOrder | null> {
    return null
  }

  async submitLead(_input: LeadInput): Promise<LeadResult> {
    return { leadName: `MOCK-LEAD-${Date.now()}`, source: "Website" }
  }

  async requestOtp(params: {
    channel: "whatsapp" | "email"
    target: string
  }): Promise<OtpRequestResult> {
    return {
      sent: true,
      channelUsed: params.channel,
      fallbackUsed: false,
      expiresInSec: 300,
      resendAfterSec: 60,
    }
  }

  async verifyOtp(params: {
    channel: "whatsapp" | "email"
    target: string
    code: string
    fullName?: string
  }): Promise<OtpVerifyResult> {
    if (params.code.length < 6) {
      return { verified: false, error: "invalid_code" }
    }
    return {
      verified: true,
      user: {
        id: `usr-mock-${params.target}`,
        userId: `usr-mock-${params.target}`,
        customerId: `cust-mock-${params.target}`,
        fullName: params.fullName?.trim() || "Solar Customer",
        phone: params.channel === "whatsapp" ? params.target : "",
        email: params.channel === "email" ? params.target : "",
        city: "Islamabad",
        province: "Islamabad Capital Territory",
        authMethod: params.channel === "whatsapp" ? "phone" : "email",
        createdAt: new Date().toISOString(),
      },
    }
  }

  async getAccountOverview(
    userId: string,
    customerId: string
  ): Promise<AccountOverview> {
    return {
      user: {
        id: userId,
        userId,
        customerId,
        fullName: "Demo Customer",
        phone: "+92 300 5551234",
        email: "demo@smartsunpower.pk",
        city: "Islamabad",
        province: "Islamabad Capital Territory",
        authMethod: "demo",
        createdAt: new Date().toISOString(),
      },
      addresses: [],
      orders: [],
      wishlist: [],
    }
  }

  async updateProfile(): Promise<{ ok: boolean }> {
    return { ok: true }
  }

  async upsertAddress(
    _userId: string,
    _customerId: string,
    address: Omit<StoreAddress, "id"> & { id?: string }
  ): Promise<{ id: string }> {
    return { id: address.id ?? `addr-${Date.now()}` }
  }

  async deleteAddress(): Promise<{ ok: boolean }> {
    return { ok: true }
  }

  async toggleWishlist(): Promise<{ added: boolean; wishlist: string[] }> {
    return { added: true, wishlist: [] }
  }

  async getReviews(itemCode?: string): Promise<StorefrontReview[]> {
    if (!itemCode) return SEED_PRODUCT_REVIEWS
    return SEED_PRODUCT_REVIEWS.filter((r) => r.productId === itemCode)
  }

  async submitReview(input: SubmitReviewInput): Promise<StorefrontReview> {
    return {
      id: `pr-mock-${Date.now()}`,
      productId: input.itemCode,
      authorName: input.customerId,
      city: { en: "Pakistan", ur: "پاکستان" },
      rating: input.rating,
      title: { en: input.title, ur: input.title },
      comment: { en: input.comment, ur: input.comment },
      date: new Date().toISOString().slice(0, 10),
      verifiedPurchase: false,
      helpfulCount: 0,
      isUserSubmitted: true,
    }
  }
}

