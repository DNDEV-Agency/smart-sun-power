import type { LocalizedText, Product, ProductCategory } from "@/data/catalog"
import type { ProductReview } from "@/data/product-reviews"

export type StorefrontProduct = Product & {
  itemCode?: string
  websiteItemName?: string
  calculatorTierKw?: number | null
}

export interface StoreAnnouncement {
  enabled: boolean
  text: LocalizedText
  href: string
}

export interface CalculatorConfig {
  avgTariffPkrPerUnit: number
  netMeteringExportPkr: number
  unitsPerKwMonth: number
  peakSunHours: number
  systemCosts: Record<number, number>
}

export interface StoreConfig {
  freeShippingThresholdPkr: number
  flatShippingFeePkr: number
  whatsappOtpEnabled: boolean
  emailOtpEnabled: boolean
  announcement: StoreAnnouncement
  calculator: CalculatorConfig
}

export interface StoreCatalogPayload {
  products: StorefrontProduct[]
  categories: ProductCategory[]
  storeConfig: StoreConfig
  source: "erpnext" | "mock"
}

export interface PromoValidationResult {
  valid: boolean
  code: string
  discountPkr: number
  couponName?: string | null
  reason?: string
}

export interface CheckoutItemInput {
  productId: string
  itemCode?: string
  quantity: number
}

export interface CheckoutCustomerInput {
  fullName: string
  phone: string
  email: string
  province: string
  city: string
  address: string
  notes?: string
}

export interface PlaceOrderInput {
  idempotencyKey: string
  items: CheckoutItemInput[]
  customer: CheckoutCustomerInput
  paymentMethod: "cod" | "bank" | "jazzcash" | "easypaisa" | "whatsapp"
  promoCode?: string
  clientIp?: string
}

export interface PlaceOrderResult {
  orderId: string
  quotationName?: string
  crmLeadName?: string | null
  status: "placed" | "confirmed" | "dispatched" | "delivered"
  subtotalPkr: number
  discountPkr: number
  shippingPkr: number
  totalPkr: number
  promoCode?: string | null
  createdAt: string
}

export interface TrackedOrder {
  id: string
  quotationName?: string
  salesOrderName?: string | null
  createdAt: string
  status: "placed" | "confirmed" | "dispatched" | "delivered"
  estimatedDelivery?: string
  trackingCarrier?: string
  warrantyActive?: boolean
  items: {
    productId: string
    slug: string
    nameEn: string
    nameUr: string
    category: string
    pricePkr: number
    image: string
    quantity: number
  }[]
  subtotalPkr: number
  discountPkr: number
  shippingPkr: number
  totalPkr: number
  promoCode?: string | null
  customer: {
    fullName: string
    phone: string
    email: string
    city: string
    province: string
    address: string
    notes?: string
  }
  paymentMethod: "cod" | "bank" | "jazzcash" | "easypaisa" | "whatsapp"
}

export interface LeadInput {
  name: string
  phone?: string
  email?: string
  city?: string
  topic?: string
  message?: string
  source?: string
  clientIp?: string
}

export interface LeadResult {
  leadName: string
  source: string
}

export interface OtpRequestResult {
  sent: boolean
  channelUsed: "whatsapp" | "email"
  fallbackUsed: boolean
  expiresInSec?: number
  resendAfterSec?: number
  error?: string
}

export interface AuthenticatedStoreUser {
  id: string
  userId: string
  customerId: string
  contactId?: string | null
  fullName: string
  phone: string
  email: string
  city: string
  province: string
  authMethod: "phone" | "email" | "demo"
  createdAt: string
}

export interface OtpVerifyResult {
  verified: boolean
  user?: AuthenticatedStoreUser
  error?: string
}

export interface StoreAddress {
  id: string
  label: string
  fullName: string
  phone: string
  province: string
  city: string
  address: string
  isDefault?: boolean
}

export interface AccountOverview {
  user: AuthenticatedStoreUser
  addresses: StoreAddress[]
  orders: TrackedOrder[]
  wishlist: string[]
}

export interface SubmitReviewInput {
  userId: string
  customerId: string
  itemCode: string
  rating: 1 | 2 | 3 | 4 | 5
  title: string
  comment: string
}

export type StorefrontReview = ProductReview

