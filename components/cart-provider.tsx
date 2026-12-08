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

export interface SavedOrder {
  id: string
  createdAt: string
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

interface CartContextValue {
  items: CartItem[]
  orders: SavedOrder[]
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
    const prev = getOrdersSnapshot()
    writeOrders([order, ...prev.slice(0, 19)])
  }, [])

  const getOrder = React.useCallback(
    (id: string) => orders.find((o) => o.id === id),
    [orders]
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
    }),
    [
      items,
      orders,
      isDrawerOpen,
      itemCount,
      subtotalPkr,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
      saveOrder,
      getOrder,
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
