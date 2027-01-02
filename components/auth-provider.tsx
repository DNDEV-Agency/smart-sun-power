"use client"

import * as React from "react"

import { useStorefront } from "@/components/storefront-provider"

export type PaymentMethodType =
  | "cod"
  | "bank"
  | "jazzcash"
  | "easypaisa"
  | "whatsapp"

export interface UserProfile {
  id: string
  fullName: string
  avatar?: string
  phone: string
  email: string
  city: string
  province: string
  authMethod: "phone" | "email" | "demo"
  createdAt: string
}

export interface SavedAddress {
  id: string
  label: string
  fullName: string
  phone: string
  province: string
  city: string
  address: string
  isDefault?: boolean
}

export interface SavedPaymentMethod {
  id: string
  type: Exclude<PaymentMethodType, "whatsapp">
  label: string
  detail: string
  isDefault?: boolean
}

export interface AuthModalOptions {
  reason?: string
  defaultPhone?: string
  defaultName?: string
  defaultTab?: "phone" | "email"
  onSuccess?: (user: UserProfile) => void
}

interface AuthStoreState {
  user: UserProfile | null
  addresses: SavedAddress[]
  paymentMethods: SavedPaymentMethod[]
  wishlist: string[]
}

const DEMO_USER: UserProfile = {
  id: "usr-demo-aliraza",
  fullName: "Ali Raza",
  avatar:
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=160&q=80",
  phone: "+92 300 5551234",
  email: "ali.raza@example.pk",
  city: "Islamabad",
  province: "Islamabad Capital Territory",
  authMethod: "demo",
  createdAt: "2026-06-15T10:00:00.000Z",
}

const DEMO_ADDRESSES: SavedAddress[] = [
  {
    id: "addr-home-isb",
    label: "Home",
    fullName: "Ali Raza",
    phone: "+92 300 5551234",
    province: "Islamabad Capital Territory",
    city: "Islamabad",
    address: "House 14, Street 9, Sector F-10/3",
    isDefault: true,
  },
  {
    id: "addr-office-rwp",
    label: "Office",
    fullName: "Ali Raza",
    phone: "+92 300 5551234",
    province: "Punjab",
    city: "Rawalpindi",
    address: "Suite 204, Civic Centre, Bahria Town Phase 4",
    isDefault: false,
  },
]

const DEMO_PAYMENT_METHODS: SavedPaymentMethod[] = [
  {
    id: "pm-jazzcash-demo",
    type: "jazzcash",
    label: "JazzCash Mobile Account",
    detail: "+92 300 5551234",
    isDefault: true,
  },
  {
    id: "pm-bank-demo",
    type: "bank",
    label: "Meezan Bank (IBFT)",
    detail: "Account ending •• 4821",
    isDefault: false,
  },
  {
    id: "pm-cod-demo",
    type: "cod",
    label: "Cash on Delivery",
    detail: "Pay on hardware arrival",
    isDefault: false,
  },
]

const DEMO_WISHLIST = ["pkg-10kw-hybrid-lithium", "inv-inverex-8kw"]

const AUTH_STORAGE_KEY = "smart-sun-power:auth:v1"
const AUTH_EVENT = "smart-sun-power:auth-change"

const DEFAULT_STATE: AuthStoreState = {
  user: null,
  addresses: [],
  paymentMethods: [],
  wishlist: [],
}

let cachedAuthRaw: string | null = null
let cachedAuthParsed: AuthStoreState = DEFAULT_STATE

function subscribeAuth(callback: () => void) {
  window.addEventListener("storage", callback)
  window.addEventListener(AUTH_EVENT, callback)
  return () => {
    window.removeEventListener("storage", callback)
    window.removeEventListener(AUTH_EVENT, callback)
  }
}

function getAuthSnapshot(): AuthStoreState {
  try {
    const raw = window.localStorage.getItem(AUTH_STORAGE_KEY)
    if (raw === cachedAuthRaw) return cachedAuthParsed
    cachedAuthRaw = raw
    if (!raw) {
      cachedAuthParsed = DEFAULT_STATE
      return cachedAuthParsed
    }
    const parsed = JSON.parse(raw) as Partial<AuthStoreState>
    cachedAuthParsed = {
      user: parsed.user ?? null,
      addresses: Array.isArray(parsed.addresses) ? parsed.addresses : [],
      paymentMethods: Array.isArray(parsed.paymentMethods)
        ? parsed.paymentMethods
        : [],
      wishlist: Array.isArray(parsed.wishlist) ? parsed.wishlist : [],
    }
    return cachedAuthParsed
  } catch {
    return DEFAULT_STATE
  }
}

function writeAuthState(next: AuthStoreState) {
  try {
    const raw = JSON.stringify(next)
    cachedAuthRaw = raw
    cachedAuthParsed = next
    window.localStorage.setItem(AUTH_STORAGE_KEY, raw)
    window.dispatchEvent(new Event(AUTH_EVENT))
  } catch {
    // Ignore storage quota errors.
  }
}

export function normalizePakistaniLocalPhone(raw: string): string {
  const digits = raw.replace(/\D/g, "")
  if (digits.startsWith("92")) return digits.slice(2, 12)
  if (digits.startsWith("0")) return digits.slice(1, 11)
  return digits.slice(0, 10)
}

export function isValidPakistaniMobile(raw: string): boolean {
  const local = normalizePakistaniLocalPhone(raw)
  return /^3\d{9}$/.test(local)
}

export function formatPakistaniPhone(raw: string): string {
  const local = normalizePakistaniLocalPhone(raw)
  if (local.length >= 10) {
    return `+92 ${local.slice(0, 3)} ${local.slice(3, 10)}`
  }
  return raw.trim()
}

export function getUserInitials(name: string): string {
  return (
    name
      .trim()
      .split(/\s+/)
      .map((part) => part[0])
      .join("")
      .slice(0, 2)
      .toUpperCase() || "SP"
  )
}

interface AuthContextValue {
  user: UserProfile | null
  isAuthenticated: boolean
  addresses: SavedAddress[]
  paymentMethods: SavedPaymentMethod[]
  wishlist: string[]
  authModalOpen: boolean
  authModalOptions: AuthModalOptions | null
  openAuthModal: (options?: AuthModalOptions) => void
  closeAuthModal: () => void
  signInWithPhone: (params: {
    phone: string
    fullName?: string
    city?: string
    province?: string
    email?: string
  }) => UserProfile
  signInWithEmail: (params: {
    email: string
    fullName?: string
    phone?: string
  }) => UserProfile
  signInDemo: () => UserProfile
  signOut: () => void
  updateProfile: (updates: Partial<Omit<UserProfile, "id" | "createdAt">>) => void
  addAddress: (addr: Omit<SavedAddress, "id">) => SavedAddress
  removeAddress: (id: string) => void
  setDefaultAddress: (id: string) => void
  addPaymentMethod: (pm: Omit<SavedPaymentMethod, "id">) => SavedPaymentMethod
  removePaymentMethod: (id: string) => void
  setDefaultPaymentMethod: (id: string) => void
  toggleWishlist: (productId: string) => boolean
  isWishlisted: (productId: string) => boolean
}

const AuthContext = React.createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const { source } = useStorefront()
  const isLive = source === "erpnext"
  const state = React.useSyncExternalStore(
    subscribeAuth,
    getAuthSnapshot,
    () => DEFAULT_STATE
  )
  const [authModalOpen, setAuthModalOpen] = React.useState(false)
  const [authModalOptions, setAuthModalOptions] =
    React.useState<AuthModalOptions | null>(null)
  const pendingCallbackRef = React.useRef<((user: UserProfile) => void) | null>(
    null
  )

  const openAuthModal = React.useCallback((options?: AuthModalOptions) => {
    pendingCallbackRef.current = options?.onSuccess ?? null
    setAuthModalOptions(options ?? null)
    setAuthModalOpen(true)
  }, [])

  const closeAuthModal = React.useCallback(() => {
    setAuthModalOpen(false)
    pendingCallbackRef.current = null
  }, [])

  const finishAuth = React.useCallback((profile: UserProfile) => {
    const cb = pendingCallbackRef.current
    pendingCallbackRef.current = null
    setAuthModalOpen(false)
    if (cb) {
      cb(profile)
    }
  }, [])

  const signInWithPhone = React.useCallback(
    ({
      phone,
      fullName,
      city,
      province,
      email,
    }: {
      phone: string
      fullName?: string
      city?: string
      province?: string
      email?: string
    }) => {
      const formattedPhone = formatPakistaniPhone(phone)
      const prev = getAuthSnapshot()
      const profile: UserProfile = {
        id: `usr-${formattedPhone.replace(/\D/g, "")}`,
        fullName: fullName?.trim() || "Solar Customer",
        phone: formattedPhone,
        email: email?.trim() || "",
        city: city?.trim() || "Islamabad",
        province: province?.trim() || "Islamabad Capital Territory",
        authMethod: "phone",
        createdAt: new Date().toISOString(),
      }
      writeAuthState({
        user: profile,
        addresses: prev.addresses,
        paymentMethods: prev.paymentMethods,
        wishlist: prev.wishlist,
      })
      finishAuth(profile)
      return profile
    },
    [finishAuth]
  )

  const signInWithEmail = React.useCallback(
    ({
      email,
      fullName,
      phone,
    }: {
      email: string
      fullName?: string
      phone?: string
    }) => {
      const cleanEmail = email.trim().toLowerCase()
      const fallbackName = cleanEmail
        .split("@")[0]
        .replace(/[._-]+/g, " ")
        .replace(/\b\w/g, (c) => c.toUpperCase())
      const prev = getAuthSnapshot()
      const profile: UserProfile = {
        id: `usr-email-${cleanEmail}`,
        fullName: fullName?.trim() || fallbackName || "Solar Customer",
        phone: phone ? formatPakistaniPhone(phone) : "",
        email: cleanEmail,
        city: "Islamabad",
        province: "Islamabad Capital Territory",
        authMethod: "email",
        createdAt: new Date().toISOString(),
      }
      writeAuthState({
        user: profile,
        addresses: prev.addresses,
        paymentMethods: prev.paymentMethods,
        wishlist: prev.wishlist,
      })
      finishAuth(profile)
      return profile
    },
    [finishAuth]
  )

  const signInDemo = React.useCallback(() => {
    const prev = getAuthSnapshot()
    const mergedWishlist = Array.from(
      new Set([...prev.wishlist, ...DEMO_WISHLIST])
    )
    const nextAddresses =
      prev.addresses.length > 0 ? prev.addresses : DEMO_ADDRESSES
    const nextPayments =
      prev.paymentMethods.length > 0
        ? prev.paymentMethods
        : DEMO_PAYMENT_METHODS
    writeAuthState({
      user: DEMO_USER,
      addresses: nextAddresses,
      paymentMethods: nextPayments,
      wishlist: mergedWishlist,
    })
    finishAuth(DEMO_USER)
    return DEMO_USER
  }, [finishAuth])

  const signOut = React.useCallback(() => {
    const prev = getAuthSnapshot()
    writeAuthState({
      user: null,
      addresses: prev.addresses,
      paymentMethods: prev.paymentMethods,
      wishlist: prev.wishlist,
    })
    if (isLive) {
      void fetch("/api/auth/logout", { method: "POST" }).catch(() => {})
    }
  }, [isLive])

  const updateProfile = React.useCallback(
    (updates: Partial<Omit<UserProfile, "id" | "createdAt">>) => {
      const prev = getAuthSnapshot()
      if (!prev.user) return
      const nextUser: UserProfile = {
        ...prev.user,
        ...updates,
        phone:
          updates.phone !== undefined
            ? formatPakistaniPhone(updates.phone)
            : prev.user.phone,
      }
      writeAuthState({
        ...prev,
        user: nextUser,
      })
    },
    []
  )

  const addAddress = React.useCallback((incoming: Omit<SavedAddress, "id">) => {
    const prev = getAuthSnapshot()
    const isFirst = prev.addresses.length === 0
    const makeDefault = Boolean(incoming.isDefault) || isFirst
    const created: SavedAddress = {
      ...incoming,
      phone: formatPakistaniPhone(incoming.phone),
      id: `addr-${Date.now()}`,
      isDefault: makeDefault,
    }
    const existing = makeDefault
      ? prev.addresses.map((a) => ({ ...a, isDefault: false }))
      : prev.addresses
    writeAuthState({
      ...prev,
      addresses: [created, ...existing],
    })
    return created
  }, [])

  const removeAddress = React.useCallback((id: string) => {
    const prev = getAuthSnapshot()
    const remaining = prev.addresses.filter((a) => a.id !== id)
    if (remaining.length > 0 && !remaining.some((a) => a.isDefault)) {
      remaining[0] = { ...remaining[0], isDefault: true }
    }
    writeAuthState({
      ...prev,
      addresses: remaining,
    })
  }, [])

  const setDefaultAddress = React.useCallback((id: string) => {
    const prev = getAuthSnapshot()
    writeAuthState({
      ...prev,
      addresses: prev.addresses.map((a) => ({
        ...a,
        isDefault: a.id === id,
      })),
    })
  }, [])

  const addPaymentMethod = React.useCallback(
    (incoming: Omit<SavedPaymentMethod, "id">) => {
      const prev = getAuthSnapshot()
      const isFirst = prev.paymentMethods.length === 0
      const makeDefault = Boolean(incoming.isDefault) || isFirst
      const created: SavedPaymentMethod = {
        ...incoming,
        id: `pm-${Date.now()}`,
        isDefault: makeDefault,
      }
      const existing = makeDefault
        ? prev.paymentMethods.map((p) => ({ ...p, isDefault: false }))
        : prev.paymentMethods
      writeAuthState({
        ...prev,
        paymentMethods: [created, ...existing],
      })
      return created
    },
    []
  )

  const removePaymentMethod = React.useCallback((id: string) => {
    const prev = getAuthSnapshot()
    const remaining = prev.paymentMethods.filter((p) => p.id !== id)
    if (remaining.length > 0 && !remaining.some((p) => p.isDefault)) {
      remaining[0] = { ...remaining[0], isDefault: true }
    }
    writeAuthState({
      ...prev,
      paymentMethods: remaining,
    })
  }, [])

  const setDefaultPaymentMethod = React.useCallback((id: string) => {
    const prev = getAuthSnapshot()
    writeAuthState({
      ...prev,
      paymentMethods: prev.paymentMethods.map((p) => ({
        ...p,
        isDefault: p.id === id,
      })),
    })
  }, [])

  const toggleWishlist = React.useCallback((productId: string) => {
    const prev = getAuthSnapshot()
    const exists = prev.wishlist.includes(productId)
    const nextWishlist = exists
      ? prev.wishlist.filter((id) => id !== productId)
      : [productId, ...prev.wishlist]
    writeAuthState({
      ...prev,
      wishlist: nextWishlist,
    })
    return !exists
  }, [])

  const wishlistSet = React.useMemo(
    () => new Set(state.wishlist),
    [state.wishlist]
  )

  const isWishlisted = React.useCallback(
    (productId: string) => wishlistSet.has(productId),
    [wishlistSet]
  )

  const value = React.useMemo(
    () => ({
      user: state.user,
      isAuthenticated: Boolean(state.user),
      addresses: state.addresses,
      paymentMethods: state.paymentMethods,
      wishlist: state.wishlist,
      authModalOpen,
      authModalOptions,
      openAuthModal,
      closeAuthModal,
      signInWithPhone,
      signInWithEmail,
      signInDemo,
      signOut,
      updateProfile,
      addAddress,
      removeAddress,
      setDefaultAddress,
      addPaymentMethod,
      removePaymentMethod,
      setDefaultPaymentMethod,
      toggleWishlist,
      isWishlisted,
    }),
    [
      state.user,
      state.addresses,
      state.paymentMethods,
      state.wishlist,
      authModalOpen,
      authModalOptions,
      openAuthModal,
      closeAuthModal,
      signInWithPhone,
      signInWithEmail,
      signInDemo,
      signOut,
      updateProfile,
      addAddress,
      removeAddress,
      setDefaultAddress,
      addPaymentMethod,
      removePaymentMethod,
      setDefaultPaymentMethod,
      toggleWishlist,
      isWishlisted,
    ]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = React.useContext(AuthContext)
  if (!ctx) {
    throw new Error("useAuth must be used within AuthProvider")
  }
  return ctx
}
