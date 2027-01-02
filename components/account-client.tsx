"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import {
  BanknoteIcon,
  CreditCardIcon,
  FileTextIcon,
  HeartIcon,
  LandmarkIcon,
  LogOutIcon,
  MapPinIcon,
  PackageIcon,
  PlusIcon,
  PrinterIcon,
  ShieldCheckIcon,
  SmartphoneIcon,
  StarIcon,
  Trash2Icon,
  TruckIcon,
  UserIcon,
  WalletIcon,
} from "lucide-react"
import { useLocale, useTranslations } from "next-intl"
import { useSearchParams } from "next/navigation"
import * as React from "react"
import { Controller, useForm } from "react-hook-form"
import { z } from "zod"

import { AuthPanel } from "@/components/auth-panel"
import {
  getUserInitials,
  isValidPakistaniMobile,
  useAuth,
  type SavedPaymentMethod,
  type UserProfile,
} from "@/components/auth-provider"
import {
  DEMO_ORDERS,
  useCart,
  type SavedOrder,
} from "@/components/cart-provider"
import { MaskedValue } from "@/components/masked-value"
import { OrderItemRow } from "@/components/order-item-row"
import { OrderStatusTimeline } from "@/components/order-status-timeline"
import { ProductCard } from "@/components/product-card"
import { ResponsiveBreadcrumb } from "@/components/responsive-breadcrumb"
import { useProductReviews } from "@/components/reviews-provider"
import { StarRating } from "@/components/star-rating"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { ActionGroup, Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Tabs,
  TabsContent,
  TabsIndicator,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs"
import { toast } from "@/components/ui/toast"
import { useStorefront } from "@/components/storefront-provider"
import { getLocalized } from "@/data/catalog"
import { useFeedback } from "@/hooks/use-feedback"
import { Link } from "@/i18n/navigation"
import type { AppLocale } from "@/i18n/routing"
import { formatPkr } from "@/lib/site-config"

const PROVINCES = [
  { value: "Islamabad Capital Territory", label: "Islamabad (ICT)" },
  { value: "Sindh", label: "Sindh" },
  { value: "Punjab", label: "Punjab" },
  { value: "Khyber Pakhtunkhwa", label: "Khyber Pakhtunkhwa (KP)" },
  { value: "Balochistan", label: "Balochistan" },
  { value: "Azad Jammu & Kashmir", label: "AJK / Gilgit-Baltistan" },
]

const VALID_TABS = new Set([
  "orders",
  "saved",
  "addresses",
  "payments",
  "reviews",
  "profile",
])

function formatShortDate(iso: string, locale: AppLocale) {
  const parsed = new Date(iso)
  if (Number.isNaN(parsed.getTime())) return iso
  return new Intl.DateTimeFormat(locale === "ur" ? "ur-PK" : "en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(parsed)
}

function getPaymentIcon(type: SavedPaymentMethod["type"]) {
  switch (type) {
    case "jazzcash":
      return SmartphoneIcon
    case "easypaisa":
      return WalletIcon
    case "bank":
      return LandmarkIcon
    default:
      return BanknoteIcon
  }
}

function createProfileSchema(locale: AppLocale) {
  return z.object({
    fullName: z
      .string()
      .trim()
      .min(2, locale === "ur" ? "پورا نام درج کریں" : "Enter your full name"),
    phone: z
      .string()
      .trim()
      .refine((v) => !v || isValidPakistaniMobile(v), {
        message:
          locale === "ur"
            ? "درست پاکستانی موبائل نمبر درج کریں"
            : "Enter a valid Pakistani mobile number",
      }),
    email: z
      .string()
      .trim()
      .refine((v) => !v || z.string().email().safeParse(v).success, {
        message:
          locale === "ur"
            ? "درست ای میل ایڈریس درج کریں"
            : "Enter a valid email address",
      }),
    province: z.string().min(2),
    city: z
      .string()
      .trim()
      .min(2, locale === "ur" ? "شہر درج کریں" : "Enter your city"),
  })
}

function createAddressSchema(locale: AppLocale) {
  return z.object({
    label: z
      .string()
      .trim()
      .min(2, locale === "ur" ? "عنوان درج کریں" : "Enter a label"),
    fullName: z
      .string()
      .trim()
      .min(2, locale === "ur" ? "پورا نام درج کریں" : "Enter full name"),
    phone: z
      .string()
      .trim()
      .refine(isValidPakistaniMobile, {
        message:
          locale === "ur"
            ? "درست پاکستانی موبائل نمبر درج کریں"
            : "Enter a valid Pakistani mobile number",
      }),
    province: z.string().min(2),
    city: z
      .string()
      .trim()
      .min(2, locale === "ur" ? "شہر درج کریں" : "Enter city"),
    address: z
      .string()
      .trim()
      .min(
        8,
        locale === "ur"
          ? "مکان، گلی اور سوسائٹی کا مکمل پتہ درج کریں"
          : "Enter complete house, street, and society"
      ),
  })
}

function createPaymentSchema(locale: AppLocale) {
  return z.object({
    type: z.enum(["jazzcash", "easypaisa", "bank", "cod"]),
    label: z
      .string()
      .trim()
      .min(2, locale === "ur" ? "عنوان درج کریں" : "Enter a label"),
    detail: z
      .string()
      .trim()
      .min(4, locale === "ur" ? "تفصیل یا نمبر درج کریں" : "Enter account or mobile number"),
  })
}

type ProfileFormValues = z.infer<ReturnType<typeof createProfileSchema>>
type AddressFormValues = z.infer<ReturnType<typeof createAddressSchema>>
type PaymentFormValues = z.infer<ReturnType<typeof createPaymentSchema>>

export function AccountClient() {
  const t = useTranslations("account")
  const tNav = useTranslations("nav")
  const tAuth = useTranslations("auth")
  const locale = useLocale() as AppLocale
  const params = useSearchParams()
  const { user, isAuthenticated } = useAuth()

  if (!isAuthenticated || !user) {
    return (
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
        <ResponsiveBreadcrumb
          items={[
            { label: tNav("home"), href: "/" },
            { label: tNav("account") },
          ]}
        />

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          <div className="flex min-w-0 flex-col gap-6 lg:col-span-7">
            <h1 className="text-[32px] leading-[1.04] font-[450] tracking-[-0.045em] text-foreground sm:text-[42px] rtl:font-medium rtl:tracking-normal rtl:leading-[1.35]">
              {t("signInPromptTitle")}
            </h1>
            <p className="max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              {t("signInPromptDesc")}
            </p>

            <div className="grid grid-cols-1 gap-6 border-y border-border py-6 sm:grid-cols-3">
              <div className="flex flex-col gap-1.5">
                <TruckIcon className="size-5 text-foreground" aria-hidden="true" />
                <span className="text-sm font-medium text-foreground">
                  {t("tabOrders")}
                </span>
                <span className="text-xs leading-relaxed text-muted-foreground">
                  {locale === "ur"
                    ? "لائیو کارگو اور ڈیلیوری اسٹیٹس"
                    : "Live cargo & dispatch timeline"}
                </span>
              </div>
              <div className="flex flex-col gap-1.5">
                <ShieldCheckIcon
                  className="size-5 text-foreground"
                  aria-hidden="true"
                />
                <span className="text-sm font-medium text-foreground">
                  {t("viewWarranty")}
                </span>
                <span className="text-xs leading-relaxed text-muted-foreground">
                  {locale === "ur"
                    ? "سیریل اور انوائس ریکارڈ محفوظ"
                    : "Official serial & invoice history"}
                </span>
              </div>
              <div className="flex flex-col gap-1.5">
                <CreditCardIcon
                  className="size-5 text-foreground"
                  aria-hidden="true"
                />
                <span className="text-sm font-medium text-foreground">
                  {t("tabPayments")}
                </span>
                <span className="text-xs leading-relaxed text-muted-foreground">
                  {locale === "ur"
                    ? "جاز کیش، ایزی پیسہ اور بینک تفصیلات"
                    : "Saved JazzCash, EasyPaisa & IBFT"}
                </span>
              </div>
            </div>

            <div>
              <Button
                variant="outline"
                size="lg"
                render={<Link href="/track-order" />}
              >
                <TruckIcon data-icon="inline-start" aria-hidden="true" />
                {t("trackAsGuest")}
              </Button>
            </div>
          </div>

          <aside className="flex flex-col gap-5 lg:col-span-5 lg:border-s lg:border-border lg:ps-10">
            <div className="flex flex-col gap-1">
              <h2 className="text-lg font-medium text-foreground">
                {tAuth("title")}
              </h2>
              <p className="text-sm text-muted-foreground">
                {tAuth("subtitle")}
              </p>
            </div>
            <AuthPanel />
          </aside>
        </div>
      </div>
    )
  }

  const rawTab = params.get("tab") ?? "orders"
  const urlTab = VALID_TABS.has(rawTab) ? rawTab : "orders"

  return (
    <AccountDashboard
      key={`${user.id}-${urlTab}`}
      user={user}
      initialTab={urlTab}
    />
  )
}

function AccountDashboard({
  user,
  initialTab,
}: {
  user: UserProfile
  initialTab: string
}) {
  const t = useTranslations("account")
  const tNav = useTranslations("nav")
  const tAuth = useTranslations("auth")
  const tCheckout = useTranslations("checkout")
  const tCart = useTranslations("cart")
  const locale = useLocale() as AppLocale
  const feedback = useFeedback("click")

  const {
    addresses,
    paymentMethods,
    wishlist,
    signOut,
    updateProfile,
    addAddress,
    removeAddress,
    setDefaultAddress,
    addPaymentMethod,
    removePaymentMethod,
    setDefaultPaymentMethod,
  } = useAuth()
  const { orders } = useCart()
  const { products } = useStorefront()
  const { getUserReviews, deleteReview } = useProductReviews()

  const [activeTab, setActiveTab] = React.useState(initialTab)
  const [warrantyOrder, setWarrantyOrder] = React.useState<SavedOrder | null>(
    null
  )
  const [addAddressOpen, setAddAddressOpen] = React.useState(false)
  const [addPaymentOpen, setAddPaymentOpen] = React.useState(false)

  const profileSchema = React.useMemo(
    () => createProfileSchema(locale),
    [locale]
  )
  const addressSchema = React.useMemo(
    () => createAddressSchema(locale),
    [locale]
  )
  const paymentSchema = React.useMemo(
    () => createPaymentSchema(locale),
    [locale]
  )

  const profileForm = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    mode: "all",
    defaultValues: {
      fullName: user.fullName,
      phone: user.phone,
      email: user.email,
      province: user.province || "Islamabad Capital Territory",
      city: user.city,
    },
  })

  const addressForm = useForm<AddressFormValues>({
    resolver: zodResolver(addressSchema),
    mode: "all",
    defaultValues: {
      label: "Home",
      fullName: user.fullName,
      phone: user.phone,
      province: user.province || "Islamabad Capital Territory",
      city: user.city,
      address: "",
    },
  })

  const paymentForm = useForm<PaymentFormValues>({
    resolver: zodResolver(paymentSchema),
    mode: "all",
    defaultValues: {
      type: "jazzcash",
      label: "",
      detail: "",
    },
  })

  const accountOrders = React.useMemo(() => {
    return user.authMethod === "demo"
      ? [
          ...orders,
          ...DEMO_ORDERS.filter(
            (demo) => !orders.some((o) => o.id === demo.id)
          ),
        ]
      : orders
  }, [user.authMethod, orders])

  const savedProducts = React.useMemo(
    () => products.filter((p) => wishlist.includes(p.id)),
    [products, wishlist]
  )

  const userReviews = React.useMemo(
    () => getUserReviews(user.id, user.phone),
    [user.id, user.phone, getUserReviews]
  )

  const paymentTypeOptions = React.useMemo(
    () => [
      { value: "jazzcash", label: tCheckout("payJazzCash") },
      { value: "easypaisa", label: tCheckout("payEasyPaisa") },
      { value: "bank", label: tCheckout("payBank") },
      { value: "cod", label: tCheckout("payCod") },
    ],
    [tCheckout]
  )

  const handleSaveProfile = (values: ProfileFormValues) => {
    updateProfile({
      fullName: values.fullName,
      phone: values.phone,
      email: values.email,
      city: values.city,
      province: values.province,
    })
    profileForm.reset(values)
    feedback("pop")
    toast.success(t("profileSaved"))
  }

  const handleCreateAddress = (values: AddressFormValues) => {
    addAddress(values)
    feedback("pop")
    toast.success(t("addressSaved"))
    addressForm.reset({
      label: "Home",
      fullName: user.fullName,
      phone: user.phone,
      province: user.province || "Islamabad Capital Territory",
      city: user.city,
      address: "",
    })
    setAddAddressOpen(false)
  }

  const handleCreatePayment = (values: PaymentFormValues) => {
    addPaymentMethod(values)
    feedback("pop")
    toast.success(t("paymentSaved"))
    paymentForm.reset({
      type: "jazzcash",
      label: "",
      detail: "",
    })
    setAddPaymentOpen(false)
  }

  const pErrors = profileForm.formState.errors
  const aErrors = addressForm.formState.errors
  const pmErrors = paymentForm.formState.errors

  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      <ResponsiveBreadcrumb
        items={[
          { label: tNav("home"), href: "/" },
          { label: tNav("account") },
        ]}
      />

      {/* Editorial Hairline Profile Header (no filled card slab) */}
      <div className="flex flex-col justify-between gap-5 border-b border-border pb-8 sm:flex-row sm:items-center">
        <div className="flex items-center gap-4 sm:gap-5">
          <Avatar size="xl">
            {user.avatar && (
              <AvatarImage src={user.avatar} alt={user.fullName} />
            )}
            <AvatarFallback>{getUserInitials(user.fullName)}</AvatarFallback>
          </Avatar>
          <div className="flex min-w-0 flex-col gap-1">
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="truncate text-2xl font-[450] tracking-[-0.03em] text-foreground sm:text-3xl rtl:font-medium rtl:tracking-normal">
                {user.fullName}
              </h1>
              {user.authMethod === "demo" && (
                <Badge variant="secondary">Demo</Badge>
              )}
            </div>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
              {user.phone && <MaskedValue value={user.phone} kind="phone" />}
              {user.email && <MaskedValue value={user.email} kind="email" />}
              {user.city && <span>{user.city}</span>}
            </div>
          </div>
        </div>

        <ActionGroup layout="split" className="sm:w-auto">
          <Button
            variant="outline"
            size="default"
            fit="full"
            className="sm:w-auto"
            render={<Link href="/track-order" />}
          >
            <TruckIcon data-icon="inline-start" aria-hidden="true" />
            {tNav("trackOrder")}
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="default"
            fit="full"
            className="sm:w-auto"
            onClick={() => {
              feedback("toggle")
              signOut()
              toast(tAuth("signedOut"))
            }}
          >
            <LogOutIcon data-icon="inline-start" aria-hidden="true" />
            {tNav("signOut")}
          </Button>
        </ActionGroup>
      </div>

      {/* Editorial Underline Tabs matching UnderlineTabsCarousel */}
      <Tabs
        value={activeTab}
        onValueChange={(next) => {
          if (!next) return
          feedback("tick")
          setActiveTab(next)
        }}
        className="flex flex-col gap-8"
      >
        <div className="no-scrollbar -mx-4 overflow-x-auto border-b border-border px-4 sm:mx-0 sm:px-0">
          <TabsList variant="line" className="w-max gap-5">
            <TabsTrigger value="orders">
              <PackageIcon data-icon="inline-start" aria-hidden="true" />
              {t("tabOrders")} ({accountOrders.length})
            </TabsTrigger>
            <TabsTrigger value="saved">
              <HeartIcon data-icon="inline-start" aria-hidden="true" />
              {t("tabSaved")} ({savedProducts.length})
            </TabsTrigger>
            <TabsTrigger value="addresses">
              <MapPinIcon data-icon="inline-start" aria-hidden="true" />
              {t("tabAddresses")} ({addresses.length})
            </TabsTrigger>
            <TabsTrigger value="payments">
              <CreditCardIcon data-icon="inline-start" aria-hidden="true" />
              {t("tabPayments")} ({paymentMethods.length})
            </TabsTrigger>
            <TabsTrigger value="reviews">
              <StarIcon data-icon="inline-start" aria-hidden="true" />
              {t("tabReviews")} ({userReviews.length})
            </TabsTrigger>
            <TabsTrigger value="profile">
              <UserIcon data-icon="inline-start" aria-hidden="true" />
              {t("tabProfile")}
            </TabsTrigger>
            <TabsIndicator />
          </TabsList>
        </div>

        {/* ORDERS TAB */}
        <TabsContent value="orders">
          {accountOrders.length === 0 ? (
            <Empty className="py-12">
              <EmptyHeader>
                <EmptyMedia variant="icon">
                  <PackageIcon aria-hidden="true" />
                </EmptyMedia>
                <EmptyTitle>{t("ordersEmptyTitle")}</EmptyTitle>
                <EmptyDescription>{t("ordersEmptyDesc")}</EmptyDescription>
              </EmptyHeader>
              <EmptyContent>
                <Button size="lg" render={<Link href="/shop" />}>
                  {tCart("browseShop")}
                </Button>
              </EmptyContent>
            </Empty>
          ) : (
            <div className="flex flex-col divide-y divide-border">
              {accountOrders.map((order) => (
                <section
                  key={order.id}
                  className="flex flex-col gap-6 py-8 first:pt-0 last:pb-0"
                >
                  <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div className="flex flex-col gap-1">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h2 className="font-mono text-lg font-semibold text-foreground">
                          {order.id}
                        </h2>
                        {order.warrantyActive && (
                          <Badge variant="secondary" className="gap-1">
                            <ShieldCheckIcon
                              className="size-3.5"
                              aria-hidden="true"
                            />
                            {t("warrantyBadge")}
                          </Badge>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {formatShortDate(order.createdAt, locale)} ·{" "}
                        {order.customer.city} ·{" "}
                        <span className="uppercase">{order.paymentMethod}</span>
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        render={<Link href={`/track-order?id=${order.id}`} />}
                      >
                        <TruckIcon
                          data-icon="inline-start"
                          aria-hidden="true"
                        />
                        {t("trackDelivery")}
                      </Button>
                      <Button
                        type="button"
                        size="sm"
                        variant="secondary"
                        onClick={() => {
                          feedback("open")
                          setWarrantyOrder(order)
                        }}
                      >
                        <FileTextIcon
                          data-icon="inline-start"
                          aria-hidden="true"
                        />
                        {t("viewWarranty")}
                      </Button>
                    </div>
                  </div>

                  <OrderStatusTimeline
                    status={order.status ?? "confirmed"}
                    compact
                  />

                  <div className="flex flex-col divide-y divide-border/70 border-y border-border/70">
                    {order.items.map((item) => (
                      <OrderItemRow
                        key={item.productId}
                        item={item}
                        action={
                          order.status === "delivered" ? (
                            <Button
                              size="sm"
                              variant="outline"
                              render={
                                <Link href={`/products/${item.slug}#reviews`} />
                              }
                            >
                              <StarIcon
                                data-icon="inline-start"
                                aria-hidden="true"
                              />
                              {t("reviewProduct")}
                            </Button>
                          ) : undefined
                        }
                      />
                    ))}
                  </div>

                  <div className="flex items-baseline justify-between text-base font-semibold">
                    <span>{locale === "ur" ? "کل رقم" : "Order Total"}</span>
                    <span className="tabular-nums">
                      {formatPkr(order.totalPkr, locale)}
                    </span>
                  </div>
                </section>
              ))}
            </div>
          )}
        </TabsContent>

        {/* SAVED / WISHLIST TAB */}
        <TabsContent value="saved">
          {savedProducts.length === 0 ? (
            <Empty className="py-12">
              <EmptyHeader>
                <EmptyMedia variant="icon">
                  <HeartIcon aria-hidden="true" />
                </EmptyMedia>
                <EmptyTitle>{t("savedEmptyTitle")}</EmptyTitle>
                <EmptyDescription>{t("savedEmptyDesc")}</EmptyDescription>
              </EmptyHeader>
              <EmptyContent>
                <Button size="lg" render={<Link href="/shop" />}>
                  {tCart("browseShop")}
                </Button>
              </EmptyContent>
            </Empty>
          ) : (
            <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 lg:grid-cols-4">
              {savedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </TabsContent>

        {/* ADDRESSES TAB */}
        <TabsContent value="addresses" className="flex flex-col gap-6">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-lg font-medium text-foreground">
              {t("tabAddresses")}
            </h2>
            <Button
              type="button"
              size="default"
              onClick={() => {
                feedback("open")
                setAddAddressOpen(true)
              }}
            >
              <PlusIcon data-icon="inline-start" aria-hidden="true" />
              {t("addAddress")}
            </Button>
          </div>

          {addresses.length === 0 ? (
            <Empty className="py-12">
              <EmptyHeader>
                <EmptyMedia variant="icon">
                  <MapPinIcon aria-hidden="true" />
                </EmptyMedia>
                <EmptyTitle>{t("addressesEmptyTitle")}</EmptyTitle>
                <EmptyDescription>{t("addressesEmptyDesc")}</EmptyDescription>
              </EmptyHeader>
              <EmptyContent>
                <Button
                  type="button"
                  size="lg"
                  onClick={() => setAddAddressOpen(true)}
                >
                  <PlusIcon data-icon="inline-start" aria-hidden="true" />
                  {t("addAddress")}
                </Button>
              </EmptyContent>
            </Empty>
          ) : (
            <div className="grid grid-cols-1 gap-6 border-t border-border pt-6 md:grid-cols-2">
              {addresses.map((addr) => (
                <div
                  key={addr.id}
                  className="flex flex-col justify-between gap-4 rounded-2xl border border-border p-5"
                >
                  <div className="flex flex-col gap-1.5 text-sm">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-base font-medium text-foreground">
                        {addr.label}
                      </span>
                      {addr.isDefault && (
                        <Badge variant="default">{t("defaultBadge")}</Badge>
                      )}
                    </div>
                    <span className="font-medium text-foreground">
                      {addr.fullName}
                    </span>
                    <span className="text-muted-foreground">
                      {addr.address}
                    </span>
                    <span className="text-muted-foreground">
                      {addr.city}, {addr.province}
                    </span>
                    <MaskedValue
                      value={addr.phone}
                      kind="phone"
                      className="w-fit text-xs text-muted-foreground"
                    />
                  </div>

                  <div className="flex items-center gap-2 border-t border-border/70 pt-4">
                    {!addr.isDefault && (
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          feedback("tick")
                          setDefaultAddress(addr.id)
                        }}
                      >
                        {t("setDefault")}
                      </Button>
                    )}
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        feedback("toggle")
                        removeAddress(addr.id)
                        toast(t("addressDeleted"))
                      }}
                    >
                      <Trash2Icon data-icon="inline-start" aria-hidden="true" />
                      {t("delete")}
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </TabsContent>

        {/* PAYMENTS TAB */}
        <TabsContent value="payments" className="flex flex-col gap-6">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-lg font-medium text-foreground">
              {t("tabPayments")}
            </h2>
            <Button
              type="button"
              size="default"
              onClick={() => {
                feedback("open")
                setAddPaymentOpen(true)
              }}
            >
              <PlusIcon data-icon="inline-start" aria-hidden="true" />
              {t("addPayment")}
            </Button>
          </div>

          {paymentMethods.length === 0 ? (
            <Empty className="py-12">
              <EmptyHeader>
                <EmptyMedia variant="icon">
                  <CreditCardIcon aria-hidden="true" />
                </EmptyMedia>
                <EmptyTitle>{t("paymentsEmptyTitle")}</EmptyTitle>
                <EmptyDescription>{t("paymentsEmptyDesc")}</EmptyDescription>
              </EmptyHeader>
              <EmptyContent>
                <Button
                  type="button"
                  size="lg"
                  onClick={() => setAddPaymentOpen(true)}
                >
                  <PlusIcon data-icon="inline-start" aria-hidden="true" />
                  {t("addPayment")}
                </Button>
              </EmptyContent>
            </Empty>
          ) : (
            <div className="grid grid-cols-1 gap-6 border-t border-border pt-6 md:grid-cols-2 lg:grid-cols-3">
              {paymentMethods.map((pm) => {
                const Icon = getPaymentIcon(pm.type)
                return (
                  <div
                    key={pm.id}
                    className="flex flex-col justify-between gap-4 rounded-2xl border border-border p-5"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-3">
                        <div className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-border text-foreground">
                          <Icon className="size-4" aria-hidden="true" />
                        </div>
                        <div className="flex flex-col gap-0.5">
                          <span className="text-sm font-semibold text-foreground">
                            {pm.label}
                          </span>
                          {pm.type === "jazzcash" || pm.type === "easypaisa" ? (
                            <MaskedValue
                              value={pm.detail}
                              kind="phone"
                              className="w-fit text-xs text-muted-foreground"
                            />
                          ) : (
                            <span
                              dir="ltr"
                              className="w-fit text-xs tabular-nums text-muted-foreground"
                            >
                              {pm.detail}
                            </span>
                          )}
                        </div>
                      </div>
                      {pm.isDefault && (
                        <Badge variant="default">{t("defaultBadge")}</Badge>
                      )}
                    </div>

                    <div className="flex items-center gap-2 border-t border-border/70 pt-4">
                      {!pm.isDefault && (
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => {
                            feedback("tick")
                            setDefaultPaymentMethod(pm.id)
                          }}
                        >
                          {t("setDefault")}
                        </Button>
                      )}
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => {
                          feedback("toggle")
                          removePaymentMethod(pm.id)
                          toast(t("paymentDeleted"))
                        }}
                      >
                        <Trash2Icon
                          data-icon="inline-start"
                          aria-hidden="true"
                        />
                        {t("delete")}
                      </Button>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </TabsContent>

        {/* MY REVIEWS TAB */}
        <TabsContent value="reviews">
          {userReviews.length === 0 ? (
            <Empty className="py-12">
              <EmptyHeader>
                <EmptyMedia variant="icon">
                  <StarIcon aria-hidden="true" />
                </EmptyMedia>
                <EmptyTitle>{t("reviewsEmptyTitle")}</EmptyTitle>
                <EmptyDescription>{t("reviewsEmptyDesc")}</EmptyDescription>
              </EmptyHeader>
              <EmptyContent>
                <Button size="lg" render={<Link href="/shop" />}>
                  {tCart("browseShop")}
                </Button>
              </EmptyContent>
            </Empty>
          ) : (
            <div className="flex flex-col divide-y divide-border border-y border-border">
              {userReviews.map((rev) => {
                const prod = products.find((p) => p.id === rev.productId)
                return (
                  <article
                    key={rev.id}
                    className="flex flex-col gap-3 py-6 first:pt-4 last:pb-4"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex flex-col gap-1.5">
                        <StarRating value={rev.rating} size="sm" />
                        <h3 className="text-base font-semibold text-foreground">
                          {getLocalized(rev.title, locale)}
                        </h3>
                        {prod && (
                          <p className="text-xs text-muted-foreground">
                            <Link
                              href={`/products/${prod.slug}#reviews`}
                              className="underline underline-offset-4 hover:text-foreground"
                            >
                              {getLocalized(prod.name, locale)}
                            </Link>{" "}
                            · {formatShortDate(rev.date, locale)}
                          </p>
                        )}
                      </div>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon-sm"
                        aria-label={t("delete")}
                        onClick={() => {
                          feedback("toggle")
                          deleteReview(rev.id)
                          toast(
                            locale === "ur"
                              ? "ریویو حذف کر دیا گیا"
                              : "Review removed"
                          )
                        }}
                      >
                        <Trash2Icon aria-hidden="true" />
                      </Button>
                    </div>
                    <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground">
                      {getLocalized(rev.comment, locale)}
                    </p>
                  </article>
                )
              })}
            </div>
          )}
        </TabsContent>

        {/* PROFILE TAB */}
        <TabsContent value="profile">
          <div className="flex max-w-2xl flex-col gap-6">
            <div className="flex flex-col gap-1">
              <h2 className="text-lg font-medium text-foreground">
                {t("tabProfile")}
              </h2>
              <p className="text-sm text-muted-foreground">
                {t("memberSince", {
                  date: formatShortDate(user.createdAt, locale),
                })}
              </p>
            </div>

            <form
              onSubmit={profileForm.handleSubmit(handleSaveProfile)}
              noValidate
              className="flex flex-col gap-6"
            >
              <FieldGroup>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <Field data-invalid={!!pErrors.fullName}>
                    <FieldLabel htmlFor="prof-name">
                      {tCheckout("fullName")}
                    </FieldLabel>
                    <Input
                      id="prof-name"
                      aria-invalid={!!pErrors.fullName}
                      {...profileForm.register("fullName")}
                    />
                    <FieldError errors={[pErrors.fullName]} />
                  </Field>
                  <Field data-invalid={!!pErrors.phone}>
                    <FieldLabel htmlFor="prof-phone">
                      {tCheckout("phone")}
                    </FieldLabel>
                    <Input
                      id="prof-phone"
                      type="tel"
                      dir="ltr"
                      aria-invalid={!!pErrors.phone}
                      {...profileForm.register("phone")}
                    />
                    <FieldError errors={[pErrors.phone]} />
                  </Field>
                </div>

                <Field data-invalid={!!pErrors.email}>
                  <FieldLabel htmlFor="prof-email">
                    {tCheckout("email")}
                  </FieldLabel>
                  <Input
                    id="prof-email"
                    type="email"
                    dir="ltr"
                    aria-invalid={!!pErrors.email}
                    {...profileForm.register("email")}
                  />
                  <FieldError errors={[pErrors.email]} />
                </Field>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <Controller
                    control={profileForm.control}
                    name="province"
                    render={({ field }) => (
                      <Field>
                        <FieldLabel>{tCheckout("province")}</FieldLabel>
                        <Select
                          items={PROVINCES}
                          value={field.value}
                          onValueChange={(v) =>
                            field.onChange(v ?? "Islamabad Capital Territory")
                          }
                        >
                          <SelectTrigger className="w-full">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectGroup>
                              {PROVINCES.map((p) => (
                                <SelectItem key={p.value} value={p.value}>
                                  {p.label}
                                </SelectItem>
                              ))}
                            </SelectGroup>
                          </SelectContent>
                        </Select>
                      </Field>
                    )}
                  />

                  <Field data-invalid={!!pErrors.city}>
                    <FieldLabel htmlFor="prof-city">
                      {tCheckout("city")}
                    </FieldLabel>
                    <Input
                      id="prof-city"
                      aria-invalid={!!pErrors.city}
                      {...profileForm.register("city")}
                    />
                    <FieldError errors={[pErrors.city]} />
                  </Field>
                </div>
              </FieldGroup>

              <div>
                <Button
                  type="submit"
                  size="lg"
                  disabled={
                    !profileForm.formState.isValid ||
                    !profileForm.formState.isDirty
                  }
                >
                  {t("saveProfile")}
                </Button>
              </div>
            </form>
          </div>
        </TabsContent>
      </Tabs>

      {/* Add Address Dialog */}
      <Dialog open={addAddressOpen} onOpenChange={setAddAddressOpen}>
        <DialogContent className="max-h-[90dvh] overflow-y-auto sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>{t("addAddress")}</DialogTitle>
          </DialogHeader>
          <form
            onSubmit={addressForm.handleSubmit(handleCreateAddress)}
            noValidate
            className="flex flex-col gap-5"
          >
            <FieldGroup>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Field data-invalid={!!aErrors.label}>
                  <FieldLabel htmlFor="addr-label">
                    {t("addressLabel")}
                  </FieldLabel>
                  <Input
                    id="addr-label"
                    aria-invalid={!!aErrors.label}
                    placeholder="Home / Office"
                    {...addressForm.register("label")}
                  />
                  <FieldError errors={[aErrors.label]} />
                </Field>
                <Field data-invalid={!!aErrors.fullName}>
                  <FieldLabel htmlFor="addr-name">
                    {tCheckout("fullName")}
                  </FieldLabel>
                  <Input
                    id="addr-name"
                    aria-invalid={!!aErrors.fullName}
                    {...addressForm.register("fullName")}
                  />
                  <FieldError errors={[aErrors.fullName]} />
                </Field>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Field data-invalid={!!aErrors.phone}>
                  <FieldLabel htmlFor="addr-phone">
                    {tCheckout("phone")}
                  </FieldLabel>
                  <Input
                    id="addr-phone"
                    type="tel"
                    dir="ltr"
                    aria-invalid={!!aErrors.phone}
                    placeholder="+92 300 1234567"
                    {...addressForm.register("phone")}
                  />
                  <FieldError errors={[aErrors.phone]} />
                </Field>
                <Field data-invalid={!!aErrors.city}>
                  <FieldLabel htmlFor="addr-city">
                    {tCheckout("city")}
                  </FieldLabel>
                  <Input
                    id="addr-city"
                    aria-invalid={!!aErrors.city}
                    placeholder="Islamabad"
                    {...addressForm.register("city")}
                  />
                  <FieldError errors={[aErrors.city]} />
                </Field>
              </div>
              <Controller
                control={addressForm.control}
                name="province"
                render={({ field }) => (
                  <Field>
                    <FieldLabel>{tCheckout("province")}</FieldLabel>
                    <Select
                      items={PROVINCES}
                      value={field.value}
                      onValueChange={(v) =>
                        field.onChange(v ?? "Islamabad Capital Territory")
                      }
                    >
                      <SelectTrigger className="w-full">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectGroup>
                          {PROVINCES.map((p) => (
                            <SelectItem key={p.value} value={p.value}>
                              {p.label}
                            </SelectItem>
                          ))}
                        </SelectGroup>
                      </SelectContent>
                    </Select>
                  </Field>
                )}
              />
              <Field data-invalid={!!aErrors.address}>
                <FieldLabel htmlFor="addr-street">
                  {tCheckout("address")}
                </FieldLabel>
                <Input
                  id="addr-street"
                  aria-invalid={!!aErrors.address}
                  placeholder="House 14, Street 9, Sector F-10/3"
                  {...addressForm.register("address")}
                />
                <FieldError errors={[aErrors.address]} />
              </Field>
            </FieldGroup>
            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => setAddAddressOpen(false)}
              >
                {locale === "ur" ? "منسوخ کریں" : "Cancel"}
              </Button>
              <Button type="submit" disabled={!addressForm.formState.isValid}>
                {t("addAddress")}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Add Payment Method Dialog */}
      <Dialog open={addPaymentOpen} onOpenChange={setAddPaymentOpen}>
        <DialogContent className="max-h-[90dvh] overflow-y-auto sm:max-w-md">
          <DialogHeader>
            <DialogTitle>{t("addPayment")}</DialogTitle>
            <DialogDescription>{t("paymentsEmptyDesc")}</DialogDescription>
          </DialogHeader>
          <form
            onSubmit={paymentForm.handleSubmit(handleCreatePayment)}
            noValidate
            className="flex flex-col gap-5"
          >
            <FieldGroup>
              <Controller
                control={paymentForm.control}
                name="type"
                render={({ field }) => (
                  <Field>
                    <FieldLabel>{t("paymentTypeLabel")}</FieldLabel>
                    <Select
                      items={paymentTypeOptions}
                      value={field.value}
                      onValueChange={(v) =>
                        field.onChange(
                          (v as PaymentFormValues["type"]) ?? "jazzcash"
                        )
                      }
                    >
                      <SelectTrigger className="w-full">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectGroup>
                          {paymentTypeOptions.map((opt) => (
                            <SelectItem key={opt.value} value={opt.value}>
                              {opt.label}
                            </SelectItem>
                          ))}
                        </SelectGroup>
                      </SelectContent>
                    </Select>
                  </Field>
                )}
              />

              <Field data-invalid={!!pmErrors.label}>
                <FieldLabel htmlFor="pm-label">{t("addressLabel")}</FieldLabel>
                <Input
                  id="pm-label"
                  aria-invalid={!!pmErrors.label}
                  placeholder={t("paymentLabelPlaceholder")}
                  {...paymentForm.register("label")}
                />
                <FieldError errors={[pmErrors.label]} />
              </Field>

              <Field data-invalid={!!pmErrors.detail}>
                <FieldLabel htmlFor="pm-detail">
                  {t("paymentAccountLabel")}
                </FieldLabel>
                <Input
                  id="pm-detail"
                  dir="ltr"
                  aria-invalid={!!pmErrors.detail}
                  placeholder={t("paymentDetailPlaceholder")}
                  {...paymentForm.register("detail")}
                />
                <FieldError errors={[pmErrors.detail]} />
              </Field>
            </FieldGroup>

            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => setAddPaymentOpen(false)}
              >
                {locale === "ur" ? "منسوخ کریں" : "Cancel"}
              </Button>
              <Button type="submit" disabled={!paymentForm.formState.isValid}>
                {t("addPayment")}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Warranty & Invoice Dialog */}
      <Dialog
        open={Boolean(warrantyOrder)}
        onOpenChange={(open) => {
          if (!open) setWarrantyOrder(null)
        }}
      >
        <DialogContent className="max-h-[90dvh] overflow-y-auto sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>{t("warrantyModalTitle")}</DialogTitle>
            <DialogDescription>{t("warrantyModalDesc")}</DialogDescription>
          </DialogHeader>
          {warrantyOrder && (
            <div className="flex flex-col gap-5 text-sm">
              <div className="flex items-center justify-between border-y border-border py-4">
                <div className="flex flex-col gap-0.5">
                  <span className="text-xs text-muted-foreground">
                    Order Reference
                  </span>
                  <span className="font-mono text-base font-semibold text-foreground">
                    {warrantyOrder.id}
                  </span>
                </div>
                <Badge variant="secondary" className="gap-1">
                  <ShieldCheckIcon className="size-3.5" aria-hidden="true" />
                  {t("warrantyBadge")}
                </Badge>
              </div>

              <div className="flex flex-col gap-1 text-xs text-muted-foreground">
                <span className="font-medium text-foreground">
                  {warrantyOrder.customer.fullName}
                </span>
                <span>
                  {warrantyOrder.customer.address},{" "}
                  {warrantyOrder.customer.city},{" "}
                  {warrantyOrder.customer.province}
                </span>
                <span dir="ltr" className="w-fit tabular-nums">
                  {warrantyOrder.customer.phone}
                </span>
              </div>

              <div className="flex flex-col divide-y divide-border border-y border-border">
                {warrantyOrder.items.map((item) => (
                  <OrderItemRow key={item.productId} item={item} />
                ))}
              </div>

              <div className="flex items-center justify-between text-base font-semibold">
                <span>{locale === "ur" ? "کل رقم" : "Total Paid"}</span>
                <span className="tabular-nums">
                  {formatPkr(warrantyOrder.totalPkr, locale)}
                </span>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => window.print()}
            >
              <PrinterIcon data-icon="inline-start" aria-hidden="true" />
              {t("printSummary")}
            </Button>
            <Button type="button" onClick={() => setWarrantyOrder(null)}>
              {locale === "ur" ? "بند کریں" : "Done"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
