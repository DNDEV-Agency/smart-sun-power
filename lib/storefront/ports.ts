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

export interface StorefrontRepository {
  readonly source: "erpnext" | "mock"

  getCatalog(): Promise<StoreCatalogPayload>
  getProductBySlug(slug: string): Promise<StorefrontProduct | null>

  validatePromoCode(
    code: string,
    subtotalPkr: number
  ): Promise<PromoValidationResult>
  placeOrder(input: PlaceOrderInput): Promise<PlaceOrderResult>
  trackOrder(
    orderId: string,
    phone?: string,
    ownerCustomerId?: string
  ): Promise<TrackedOrder | null>

  submitLead(input: LeadInput): Promise<LeadResult>

  requestOtp(params: {
    channel: "whatsapp" | "email"
    target: string
    clientIp?: string
    fullName?: string
  }): Promise<OtpRequestResult>
  verifyOtp(params: {
    channel: "whatsapp" | "email"
    target: string
    code: string
    fullName?: string
  }): Promise<OtpVerifyResult>

  getAccountOverview(
    userId: string,
    customerId: string
  ): Promise<AccountOverview>
  updateProfile(
    userId: string,
    customerId: string,
    updates: {
      fullName?: string
      phone?: string
      email?: string
      city?: string
      province?: string
    }
  ): Promise<{ ok: boolean }>
  upsertAddress(
    userId: string,
    customerId: string,
    address: Omit<StoreAddress, "id"> & { id?: string }
  ): Promise<{ id: string }>
  deleteAddress(
    userId: string,
    customerId: string,
    addressId: string
  ): Promise<{ ok: boolean }>
  toggleWishlist(
    userId: string,
    customerId: string,
    itemCode: string
  ): Promise<{ added: boolean; wishlist: string[] }>

  getReviews(itemCode?: string): Promise<StorefrontReview[]>
  submitReview(input: SubmitReviewInput): Promise<StorefrontReview>
}

