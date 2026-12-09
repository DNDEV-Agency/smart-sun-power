"use client"

import * as React from "react"

export interface CartItem {
  productId: string
  slug: string
  nameEn: string
  nameUr: string
  category: string
  pricePkr: number
  image: string
  variant?: string
  quantity: number
}

export type OrderStatus = "placed" | "confirmed" | "dispatched" | "delivered"

export interface SavedOrder {
  id: string
  createdAt: string
  status?: OrderStatus
  estimatedDelivery?: string
  trackingCarrier?: string
  warrantyActive?: boolean
  isDemo?: boolean
  items: CartItem[]
  subtotalPkr: number
  discountPkr: number
  shippingPkr: number
  totalPkr: number
  promoCode?: string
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

export const DEMO_ORDERS: SavedOrder[] = [
  {
    id: "SSP-2026-4819",
    createdAt: "2026-07-02T09:15:00.000Z",
    status: "delivered",
    estimatedDelivery: "Delivered · Jul 05, 2026",
    trackingCarrier: "Smart Sun Power Fleet · Islamabad",
    warrantyActive: true,
    isDemo: true,
    items: [
      {
        productId: "pkg-5kw-hybrid",
        slug: "5kw-hybrid-home-solar-package",
        nameEn: "5kW Hybrid Home Solar Package",
        nameUr: "5 کلو واٹ ہائبرڈ ہوم سولر پیکج",
        category: "packages",
        pricePkr: 895000,
        image: "/images/prod-pkg-5kw-hybrid.png",
        quantity: 1,
      },
    ],
    subtotalPkr: 895000,
    discountPkr: 0,
    shippingPkr: 0,
    totalPkr: 895000,
    customer: {
      fullName: "Ali Raza",
      phone: "+92 300 5551234",
      email: "ali.raza@example.pk",
      city: "Islamabad",
      province: "Islamabad Capital Territory",
      address: "House 14, Street 9, Sector F-10/3",
      notes: "Roof installation completed with dual copper earthing.",
    },
    paymentMethod: "bank",
  },
  {
    id: "SSP-2026-3902",
    createdAt: "2026-07-26T14:30:00.000Z",
    status: "dispatched",
    estimatedDelivery: "Expected in 1–2 business days",
    trackingCarrier: "Insured Solar Cargo · TCS Overland",
    warrantyActive: false,
    isDemo: true,
    items: [
      {
        productId: "bat-pylontech-us5000",
        slug: "pylontech-us5000-48v-lithium",
        nameEn: "Pylontech US5000 48V 4.8kWh Lithium Battery",
        nameUr: "پائلون ٹیک US5000 48V 4.8kWh لیتھیم بیٹری",
        category: "batteries",
        pricePkr: 245000,
        image: "/images/prod-battery-pylontech.png",
        quantity: 1,
      },
      {
        productId: "acc-protection-db",
        slug: "smart-ac-dc-solar-protection-db",
        nameEn: "Smart AC/DC Solar Protection DB Box",
        nameUr: "اسمارٹ اے سی / ڈی سی سولر پروٹیکشن ڈی بی باکس",
        category: "accessories",
        pricePkr: 34500,
        image: "/images/prod-protection-db.png",
        quantity: 1,
      },
    ],
    subtotalPkr: 279500,
    discountPkr: 13975,
    shippingPkr: 0,
    totalPkr: 265525,
    promoCode: "SOLAR5",
    customer: {
      fullName: "Ali Raza",
      phone: "+92 300 5551234",
      email: "ali.raza@example.pk",
      city: "Islamabad",
      province: "Islamabad Capital Territory",
      address: "House 14, Street 9, Sector F-10/3",
    },
    paymentMethod: "jazzcash",
  },
]

function normalizePhoneDigits(phone?: string) {
  if (!phone) return ""
  return phone.replace(/\D/g, "").slice(-10)
}

interface CartContextValue {
  items: CartItem[]
  orders: SavedOrder[]
  allTrackableOrders: SavedOrder[]
  isDrawerOpen: boolean
  setDrawerOpen: (open: boolean) => void
  itemCount: number
  subtotalPkr: number
  addItem: (item: Omit<CartItem, "quantity">, quantity?: number) => void
  updateQuantity: (productId: string, quantity: number) => void
  removeItem: (productId: string) => void
  clearCart: () => void
  saveOrder: (order: SavedOrder) => void
  getOrder: (id: string) => SavedOrder | undefined
  findOrder: (id: string, phone?: string) => SavedOrder | undefined
  hasPurchasedProduct: (productId: string, phone?: string) => boolean
}

const CART_STORAGE_KEY = "smart-sun-power:cart:v1"
const ORDERS_STORAGE_KEY = "smart-sun-power:orders:v1"
const STORE_EVENT = "smart-sun-power:store-change"

const EMPTY_ITEMS: CartItem[] = []
const EMPTY_ORDERS: SavedOrder[] = []

let cachedCartRaw: string | null = null
let cachedCartParsed: CartItem[] = EMPTY_ITEMS
let cachedOrdersRaw: string | null = null
let cachedOrdersParsed: SavedOrder[] = EMPTY_ORDERS

function subscribeStore(callback: () => void) {
  window.addEventListener("storage", callback)
  window.addEventListener(STORE_EVENT, callback)
  return () => {
    window.removeEventListener("storage", callback)
    window.removeEventListener(STORE_EVENT, callback)
  }
}

function getCartSnapshot(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY)
    if (raw === cachedCartRaw) {
      return cachedCartParsed
    }
    cachedCartRaw = raw
    if (!raw) {
      cachedCartParsed = EMPTY_ITEMS
      return cachedCartParsed
    }
    const parsed = JSON.parse(raw)
    cachedCartParsed = Array.isArray(parsed) ? parsed : EMPTY_ITEMS
    return cachedCartParsed
  } catch {
    return EMPTY_ITEMS
  }
}

function getOrdersSnapshot(): SavedOrder[] {
  try {
    const raw = window.localStorage.getItem(ORDERS_STORAGE_KEY)
    if (raw === cachedOrdersRaw) {
      return cachedOrdersParsed
    }
    cachedOrdersRaw = raw
    if (!raw) {
      cachedOrdersParsed = EMPTY_ORDERS
      return cachedOrdersParsed
    }
    const parsed = JSON.parse(raw)
    cachedOrdersParsed = Array.isArray(parsed) ? parsed : EMPTY_ORDERS
    return cachedOrdersParsed
  } catch {
    return EMPTY_ORDERS
  }
}

function writeCart(next: CartItem[]) {
  try {
    const raw = JSON.stringify(next)
    cachedCartRaw = raw
    cachedCartParsed = next
    window.localStorage.setItem(CART_STORAGE_KEY, raw)
    window.dispatchEvent(new Event(STORE_EVENT))
  } catch {
    // Ignore storage quota errors.
  }
}

function writeOrders(next: SavedOrder[]) {
  try {
    const raw = JSON.stringify(next)
    cachedOrdersRaw = raw
    cachedOrdersParsed = next
    window.localStorage.setItem(ORDERS_STORAGE_KEY, raw)
    window.dispatchEvent(new Event(STORE_EVENT))
  } catch {
    // Ignore storage quota errors.
  }
}

const CartContext = React.createContext<CartContextValue | null>(null)

export function CartProvider({ children }: { children: React.ReactNode }) {
  const items = React.useSyncExternalStore(
    subscribeStore,
    getCartSnapshot,
    () => EMPTY_ITEMS
  )
  const orders = React.useSyncExternalStore(
    subscribeStore,
    getOrdersSnapshot,
    () => EMPTY_ORDERS
  )
  const [isDrawerOpen, setDrawerOpen] = React.useState(false)

  const allTrackableOrders = React.useMemo(() => {
    const seen = new Set(orders.map((o) => o.id))
    return [...orders, ...DEMO_ORDERS.filter((o) => !seen.has(o.id))]
  }, [orders])

  const addItem = React.useCallback(
    (incoming: Omit<CartItem, "quantity">, quantity = 1) => {
      const prev = getCartSnapshot()
      const existing = prev.find((i) => i.productId === incoming.productId)
      if (existing) {
        writeCart(
          prev.map((i) =>
            i.productId === incoming.productId
              ? { ...i, quantity: Math.min(99, i.quantity + quantity) }
              : i
          )
        )
        return
      }
      writeCart([...prev, { ...incoming, quantity: Math.max(1, quantity) }])
    },
    []
  )

  const updateQuantity = React.useCallback(
    (productId: string, quantity: number) => {
      const prev = getCartSnapshot()
      if (quantity <= 0) {
        writeCart(prev.filter((i) => i.productId !== productId))
        return
      }
      writeCart(
        prev.map((i) =>
          i.productId === productId
            ? { ...i, quantity: Math.min(99, quantity) }
            : i
        )
      )
    },
    []
  )

  const removeItem = React.useCallback((productId: string) => {
    const prev = getCartSnapshot()
    writeCart(prev.filter((i) => i.productId !== productId))
  }, [])

  const clearCart = React.useCallback(() => {
    writeCart([])
  }, [])

  const saveOrder = React.useCallback((order: SavedOrder) => {
    const enriched: SavedOrder = {
      status: "confirmed",
      estimatedDelivery: "2–4 business days (insured cargo)",
      trackingCarrier: "Smart Sun Power Dispatch",
      warrantyActive: true,
      ...order,
    }
    const prev = getOrdersSnapshot()
    writeOrders([enriched, ...prev.slice(0, 19)])
  }, [])

  const getOrder = React.useCallback(
    (id: string) => {
      const target = id.trim().toUpperCase()
      return allTrackableOrders.find((o) => o.id.toUpperCase() === target)
    },
    [allTrackableOrders]
  )

  const findOrder = React.useCallback(
    (id: string, phone?: string) => {
      const target = id.trim().toUpperCase()
      if (!target) return undefined
      const match = allTrackableOrders.find(
        (o) => o.id.toUpperCase() === target
      )
      if (!match) return undefined
      const cleanPhone = normalizePhoneDigits(phone)
      if (!cleanPhone) return match
      const orderPhone = normalizePhoneDigits(match.customer.phone)
      return orderPhone === cleanPhone ? match : undefined
    },
    [allTrackableOrders]
  )

  const hasPurchasedProduct = React.useCallback(
    (productId: string, phone?: string) => {
      const cleanPhone = normalizePhoneDigits(phone)
      return allTrackableOrders.some((order) => {
        const matchesProduct = order.items.some(
          (item) => item.productId === productId
        )
        if (!matchesProduct) return false
        if (!cleanPhone) return !order.isDemo
        return normalizePhoneDigits(order.customer.phone) === cleanPhone
      })
    },
    [allTrackableOrders]
  )

  const itemCount = React.useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  )

  const subtotalPkr = React.useMemo(
    () => items.reduce((sum, item) => sum + item.pricePkr * item.quantity, 0),
    [items]
  )

  const value = React.useMemo(
    () => ({
      items,
      orders,
      allTrackableOrders,
      isDrawerOpen,
      setDrawerOpen,
      itemCount,
      subtotalPkr,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
      saveOrder,
      getOrder,
      findOrder,
      hasPurchasedProduct,
    }),
    [
      items,
      orders,
      allTrackableOrders,
      isDrawerOpen,
      itemCount,
      subtotalPkr,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
      saveOrder,
      getOrder,
      findOrder,
      hasPurchasedProduct,
    ]
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = React.useContext(CartContext)
  if (!ctx) {
    throw new Error("useCart must be used within CartProvider")
  }
  return ctx
}
