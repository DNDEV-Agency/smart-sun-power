import "server-only"

import { callErpMethod } from "@/lib/erpnext/client"
import { mapRawCatalog, mapRawOrder, mapRawProduct } from "@/lib/erpnext/mappers"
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

export class ErpnextStorefrontAdapter implements StorefrontRepository {
  readonly source = "erpnext" as const
  private readonly baseUrl: string

  constructor() {
    this.baseUrl = (process.env.ERPNEXT_URL ?? "").replace(/\/+$/, "")
  }

  async getCatalog(): Promise<StoreCatalogPayload> {
    const raw = await callErpMethod<unknown>(
      "ssp_storefront.api.catalog.get_catalog",
      {},
      { revalidate: 300, tags: ["erpnext-catalog", "erpnext-config"] }
    )
    return mapRawCatalog(raw, this.baseUrl)
  }

  async getProductBySlug(slug: string): Promise<StorefrontProduct | null> {
    const raw = await callErpMethod<Parameters<typeof mapRawProduct>[0] | null>(
      "ssp_storefront.api.catalog.get_product",
      { slug },
      {
        revalidate: 300,
        tags: ["erpnext-catalog", `erpnext-product-${slug}`],
      }
    )
    if (!raw) return null
    return mapRawProduct(raw, this.baseUrl)
  }

  async validatePromoCode(
    code: string,
    subtotalPkr: number
  ): Promise<PromoValidationResult> {
    return callErpMethod<PromoValidationResult>(
      "ssp_storefront.api.checkout.validate_coupon",
      { code, subtotal: subtotalPkr },
      { cache: "no-store" }
    )
  }

  async placeOrder(input: PlaceOrderInput): Promise<PlaceOrderResult> {
    return callErpMethod<PlaceOrderResult>(
      "ssp_storefront.api.checkout.place_order",
      { payload: input },
      { cache: "no-store" }
    )
  }

  async trackOrder(
    orderId: string,
    phone?: string,
    ownerCustomerId?: string
  ): Promise<TrackedOrder | null> {
    const raw = await callErpMethod<unknown>(
      "ssp_storefront.api.checkout.track_order",
      {
        order_id: orderId,
        phone: phone ?? null,
        owner_customer_id: ownerCustomerId ?? null,
      },
      { cache: "no-store" }
    )
    return mapRawOrder(raw)
  }

  async submitLead(input: LeadInput): Promise<LeadResult> {
    return callErpMethod<LeadResult>(
      "ssp_storefront.api.crm.create_website_lead",
      { payload: input },
      { cache: "no-store" }
    )
  }

  async requestOtp(params: {
    channel: "whatsapp" | "email"
    target: string
    clientIp?: string
    fullName?: string
  }): Promise<OtpRequestResult> {
    return callErpMethod<OtpRequestResult>(
      "ssp_storefront.api.auth.request_otp",
      {
        channel: params.channel,
        target: params.target,
        client_ip: params.clientIp ?? "unknown",
        full_name: params.fullName ?? null,
      },
      { cache: "no-store" }
    )
  }

  async verifyOtp(params: {
    channel: "whatsapp" | "email"
    target: string
    code: string
    fullName?: string
  }): Promise<OtpVerifyResult> {
    return callErpMethod<OtpVerifyResult>(
      "ssp_storefront.api.auth.verify_otp",
      {
        channel: params.channel,
        target: params.target,
        code: params.code,
        full_name: params.fullName ?? null,
      },
      { cache: "no-store" }
    )
  }

  async getAccountOverview(
    userId: string,
    customerId: string
  ): Promise<AccountOverview> {
    return callErpMethod<AccountOverview>(
      "ssp_storefront.api.account.get_account_overview",
      { user_id: userId, customer_id: customerId },
      { cache: "no-store" }
    )
  }

  async updateProfile(
    userId: string,
    customerId: string,
    updates: {
      fullName?: string
      phone?: string
      email?: string
      city?: string
      province?: string
    }
  ): Promise<{ ok: boolean }> {
    return callErpMethod<{ ok: boolean }>(
      "ssp_storefront.api.account.update_profile",
      { user_id: userId, customer_id: customerId, updates },
      { cache: "no-store" }
    )
  }

  async upsertAddress(
    userId: string,
    customerId: string,
    address: Omit<StoreAddress, "id"> & { id?: string }
  ): Promise<{ id: string }> {
    return callErpMethod<{ id: string }>(
      "ssp_storefront.api.account.upsert_address",
      { user_id: userId, customer_id: customerId, address },
      { cache: "no-store" }
    )
  }

  async deleteAddress(
    userId: string,
    customerId: string,
    addressId: string
  ): Promise<{ ok: boolean }> {
    return callErpMethod<{ ok: boolean }>(
      "ssp_storefront.api.account.delete_address",
      { user_id: userId, customer_id: customerId, address_id: addressId },
      { cache: "no-store" }
    )
  }

  async toggleWishlist(
    userId: string,
    customerId: string,
    itemCode: string
  ): Promise<{ added: boolean; wishlist: string[] }> {
    return callErpMethod<{ added: boolean; wishlist: string[] }>(
      "ssp_storefront.api.account.toggle_wishlist",
      { user_id: userId, customer_id: customerId, item_code: itemCode },
      { cache: "no-store" }
    )
  }

  async getReviews(itemCode?: string): Promise<StorefrontReview[]> {
    return callErpMethod<StorefrontReview[]>(
      "ssp_storefront.api.reviews.get_reviews",
      { item_code: itemCode ?? null },
      {
        revalidate: 300,
        tags: itemCode ? [`erpnext-reviews-${itemCode}`] : ["erpnext-catalog"],
      }
    )
  }

  async submitReview(input: SubmitReviewInput): Promise<StorefrontReview> {
    return callErpMethod<StorefrontReview>(
      "ssp_storefront.api.reviews.submit_review",
      {
        user_id: input.userId,
        customer_id: input.customerId,
        item_code: input.itemCode,
        rating: input.rating,
        title: input.title,
        comment: input.comment,
      },
      { cache: "no-store" }
    )
  }
}

