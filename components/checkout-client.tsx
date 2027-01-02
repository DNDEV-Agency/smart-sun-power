"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { RollingNumber } from "@kitlangton/rolling-number/react"
import {
  ArrowRightIcon,
  BanknoteIcon,
  LandmarkIcon,
  MapPinIcon,
  ShoppingBagIcon,
  SmartphoneIcon,
  TagIcon,
  UserCheckIcon,
  WalletIcon,
} from "lucide-react"
import { useLocale, useTranslations } from "next-intl"
import * as React from "react"
import { Controller, useForm } from "react-hook-form"
import { z } from "zod"

import { useAuth } from "@/components/auth-provider"
import { WhatsAppIcon } from "@/components/brand-icons"
import { useCart, type SavedOrder } from "@/components/cart-provider"
import { ProductImage } from "@/components/product-image"
import { useStorefront } from "@/components/storefront-provider"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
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
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
  FieldTitle,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { Spinner } from "@/components/ui/spinner"
import { Textarea } from "@/components/ui/textarea"
import { toast } from "@/components/ui/toast"
import { useFeedback } from "@/hooks/use-feedback"
import { Link, useRouter } from "@/i18n/navigation"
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

const PKR_FORMAT: Intl.NumberFormatOptions = { maximumFractionDigits: 0 }

function createCheckoutSchema(locale: AppLocale) {
  return z.object({
    fullName: z
      .string()
      .trim()
      .min(
        2,
        locale === "ur" ? "اپنا پورا نام درج کریں" : "Please enter your full name"
      ),
    phone: z
      .string()
      .trim()
      .min(
        10,
        locale === "ur"
          ? "درست پاکستانی فون یا واٹس ایپ نمبر درج کریں"
          : "Enter a valid Pakistani phone or WhatsApp number"
      ),
    email: z
      .string()
      .trim()
      .email(
        locale === "ur"
          ? "درست ای میل ایڈریس درج کریں"
          : "Enter a valid email address"
      ),
    province: z
      .string()
      .trim()
      .min(
        2,
        locale === "ur" ? "صوبہ منتخب کریں" : "Select a province"
      ),
    city: z
      .string()
      .trim()
      .min(2, locale === "ur" ? "اپنا شہر درج کریں" : "Enter your city"),
    address: z
      .string()
      .trim()
      .min(
        8,
        locale === "ur"
          ? "مکان، گلی اور سوسائٹی کا مکمل پتہ درج کریں"
          : "Enter complete house, street, and society"
      ),
    notes: z.string().optional(),
    paymentMethod: z.enum(["cod", "bank", "jazzcash", "easypaisa", "whatsapp"]),
  })
}

type CheckoutValues = z.infer<ReturnType<typeof createCheckoutSchema>>

function generateOrderMeta() {
  const now = new Date()
  const rand = Math.floor(1000 + Math.random() * 9000)
  return {
    id: `SSP-${now.getFullYear()}-${rand}`,
    createdAt: now.toISOString(),
  }
}

export function CheckoutClient() {
  const t = useTranslations("checkout")
  const tCart = useTranslations("cart")
  const locale = useLocale() as AppLocale
  const router = useRouter()
  const feedback = useFeedback("pop")
  const { items, subtotalPkr, saveOrder, clearCart } = useCart()
  const { getProductBySlug, storeConfig } = useStorefront()
  const {
    user,
    isAuthenticated,
    addresses,
    paymentMethods,
    openAuthModal,
    addAddress,
  } = useAuth()

  const [promoInput, setPromoInput] = React.useState("")
  const [appliedPromo, setAppliedPromo] = React.useState<string | null>(null)
  const [promoDiscountPkr, setPromoDiscountPkr] = React.useState(0)
  const [submitting, setSubmitting] = React.useState(false)
  const idempotencyKeyRef = React.useRef<string | null>(null)
  const [selectedAddressId, setSelectedAddressId] = React.useState<
    string | null
  >(null)
  const [saveAddressChecked, setSaveAddressChecked] = React.useState(true)
  const hasHydratedUserRef = React.useRef(false)
  const defaultSavedAddress =
    addresses.find((a) => a.isDefault) ?? addresses[0] ?? null
  const activeAddressId =
    selectedAddressId ??
    (isAuthenticated && defaultSavedAddress ? defaultSavedAddress.id : "new")

  const checkoutSchema = React.useMemo(
    () => createCheckoutSchema(locale),
    [locale]
  )

  const form = useForm<CheckoutValues>({
    resolver: zodResolver(checkoutSchema),
    mode: "all",
    defaultValues: {
      fullName: "",
      phone: "",
      email: "",
      province: "Islamabad Capital Territory",
      city: "",
      address: "",
      notes: "",
      paymentMethod: "cod",
    },
  })

  const discountPkr = appliedPromo ? promoDiscountPkr : 0
  const shippingPkr =
    subtotalPkr >= storeConfig.freeShippingThresholdPkr || subtotalPkr === 0
      ? 0
      : storeConfig.flatShippingFeePkr
  const totalPkr = Math.max(0, subtotalPkr - discountPkr + shippingPkr)
  const currencyPrefix = locale === "ur" ? "روپے" : "PKR"

  const applyAddress = (addrId: string) => {
    setSelectedAddressId(addrId)
    const chosen = addresses.find((a) => a.id === addrId)
    if (!chosen) return
    form.setValue("fullName", chosen.fullName, { shouldValidate: true })
    form.setValue("phone", chosen.phone, { shouldValidate: true })
    form.setValue("province", chosen.province, { shouldValidate: true })
    form.setValue("city", chosen.city, { shouldValidate: true })
    form.setValue("address", chosen.address, { shouldValidate: true })
    if (user?.email) {
      form.setValue("email", user.email, { shouldValidate: true })
    }
  }

  React.useEffect(() => {
    if (!isAuthenticated || !user || hasHydratedUserRef.current) return
    hasHydratedUserRef.current = true
    const defaultPayment =
      paymentMethods.find((p) => p.isDefault) ?? paymentMethods[0]
    if (defaultPayment) {
      form.setValue("paymentMethod", defaultPayment.type)
    }
    const defaultAddr = addresses.find((a) => a.isDefault) ?? addresses[0]
    if (defaultAddr) {
      form.setValue("fullName", defaultAddr.fullName, { shouldValidate: true })
      form.setValue("phone", defaultAddr.phone, { shouldValidate: true })
      form.setValue("province", defaultAddr.province, { shouldValidate: true })
      form.setValue("city", defaultAddr.city, { shouldValidate: true })
      form.setValue("address", defaultAddr.address, { shouldValidate: true })
      if (user.email) {
        form.setValue("email", user.email, { shouldValidate: true })
      }
      return
    }
    if (!form.getValues("fullName") && user.fullName) {
      form.setValue("fullName", user.fullName)
    }
    if (!form.getValues("phone") && user.phone) {
      form.setValue("phone", user.phone)
    }
    if (!form.getValues("email") && user.email) {
      form.setValue("email", user.email)
    }
    if (!form.getValues("city") && user.city) {
      form.setValue("city", user.city)
    }
    if (user.province) {
      form.setValue("province", user.province)
    }
  }, [isAuthenticated, user, addresses, paymentMethods, form])

  const handleApplyPromo = async () => {
    const code = promoInput.trim().toUpperCase()
    if (!code) return
    try {
      const res = await fetch("/api/storefront/promo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code, subtotalPkr }),
      })
      const data = (await res.json().catch(() => null)) as {
        valid?: boolean
        code?: string
        discountPkr?: number
      } | null
      if (data?.valid && (data.discountPkr ?? 0) > 0) {
        feedback("pop")
        setAppliedPromo(data.code ?? code)
        setPromoDiscountPkr(data.discountPkr ?? 0)
        toast.success(t("promoApplied"))
      } else {
        feedback("toggle")
        setAppliedPromo(null)
        setPromoDiscountPkr(0)
        toast.error(t("promoInvalid"))
      }
    } catch {
      feedback("toggle")
      toast.error(t("promoInvalid"))
    }
  }

  const onSubmit = async (values: CheckoutValues) => {
    setSubmitting(true)
    feedback("pop")

    if (!idempotencyKeyRef.current) {
      idempotencyKeyRef.current = generateOrderMeta().id
    }
    const idempotencyKey = idempotencyKeyRef.current

    try {
      const res = await fetch("/api/storefront/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          idempotencyKey,
          items: items.map((i) => ({
            productId: i.productId,
            itemCode: i.productId,
            quantity: i.quantity,
          })),
          customer: {
            fullName: values.fullName,
            phone: values.phone,
            email: values.email,
            province: values.province,
            city: values.city,
            address: values.address,
            notes: values.notes,
          },
          paymentMethod: values.paymentMethod,
          promoCode: appliedPromo ?? undefined,
        }),
      })
      const data = (await res.json().catch(() => null)) as {
        ok?: boolean
        error?: string
        order?: {
          orderId: string
          subtotalPkr: number
          discountPkr: number
          shippingPkr: number
          totalPkr: number
          promoCode?: string | null
          createdAt: string
          status?: "placed" | "confirmed" | "dispatched" | "delivered"
        }
      } | null

      if (!res.ok || !data?.order) {
        toast.error(
          data?.error ??
            (locale === "ur"
              ? "آرڈر محفوظ نہیں ہو سکا، دوبارہ کوشش کریں"
              : "Could not submit order. Please try again.")
        )
        return
      }

      const orderId = data.order.orderId
      const order: SavedOrder = {
        id: orderId,
        createdAt: data.order.createdAt,
        status: data.order.status ?? "placed",
        items,
        subtotalPkr: data.order.subtotalPkr,
        discountPkr: data.order.discountPkr,
        shippingPkr: data.order.shippingPkr,
        totalPkr: data.order.totalPkr,
        promoCode: data.order.promoCode ?? undefined,
        customer: {
          fullName: values.fullName,
          phone: values.phone,
          email: values.email,
          province: values.province,
          city: values.city,
          address: values.address,
          notes: values.notes,
        },
        paymentMethod: values.paymentMethod,
      }

      if (isAuthenticated && activeAddressId === "new" && saveAddressChecked) {
        addAddress({
          label: values.city,
          fullName: values.fullName,
          phone: values.phone,
          province: values.province,
          city: values.city,
          address: values.address,
        })
      }

      saveOrder(order)
      clearCart()
      idempotencyKeyRef.current = null
      router.push(`/order-confirmed?id=${encodeURIComponent(orderId)}`)
    } catch {
      toast.error(
        locale === "ur"
          ? "نیٹ ورک مسئلہ، براہ کرم دوبارہ کوشش کریں"
          : "Network error. Please try again."
      )
    } finally {
      setSubmitting(false)
    }
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
        <Empty>
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <ShoppingBagIcon />
            </EmptyMedia>
            <EmptyTitle>{tCart("emptyTitle")}</EmptyTitle>
            <EmptyDescription>{tCart("emptyDescription")}</EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <Button render={<Link href="/shop" />}>
              {tCart("browseShop")}
            </Button>
          </EmptyContent>
        </Empty>
      </div>
    )
  }

  const paymentOptions = [
    { value: "cod", label: t("payCod"), desc: t("payCodDesc"), Icon: BanknoteIcon },
    { value: "bank", label: t("payBank"), desc: t("payBankDesc"), Icon: LandmarkIcon },
    {
      value: "jazzcash",
      label: t("payJazzCash"),
      desc: t("payJazzCashDesc"),
      Icon: SmartphoneIcon,
    },
    {
      value: "easypaisa",
      label: t("payEasyPaisa"),
      desc: t("payEasyPaisaDesc"),
      Icon: WalletIcon,
    },
    {
      value: "whatsapp",
      label: t("payWhatsApp"),
      desc: t("payWhatsAppDesc"),
      Icon: WhatsAppIcon,
    },
  ] as const

  const totalItems = items.reduce((sum, i) => sum + i.quantity, 0)
  const { errors, isValid } = form.formState

  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <h1 className="text-[32px] leading-[1.04] font-[450] tracking-[-0.045em] text-foreground sm:text-[42px] rtl:font-medium rtl:tracking-normal rtl:leading-[1.35]">
        {t("title")}
      </h1>

      <form
        onSubmit={form.handleSubmit(onSubmit)}
        noValidate
        className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start"
      >
        {/* Left: delivery + payment */}
        <div className="flex min-w-0 flex-col gap-10 lg:col-span-7">
          {!isAuthenticated && (
            <Alert>
              <UserCheckIcon aria-hidden="true" />
              <AlertDescription className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-col gap-0.5">
                  <span className="font-medium text-foreground">
                    {t("returningCustomer")}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {t("guestNote")}
                  </span>
                </div>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    feedback("open")
                    openAuthModal({
                      reason: t("returningCustomer"),
                    })
                  }}
                >
                  {locale === "ur" ? "سائن ان" : "Sign In"}
                </Button>
              </AlertDescription>
            </Alert>
          )}

          {isAuthenticated && addresses.length > 0 && (
            <section className="flex flex-col gap-3">
              <div className="flex items-center gap-2">
                <MapPinIcon className="size-4 text-foreground" aria-hidden="true" />
                <h2 className="text-sm font-semibold text-foreground">
                  {t("savedAddressesTitle")}
                </h2>
              </div>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {addresses.map((addr) => {
                  const active = activeAddressId === addr.id
                  return (
                    <button
                      key={addr.id}
                      type="button"
                      onClick={() => {
                        feedback("tick")
                        applyAddress(addr.id)
                      }}
                      className={`flex flex-col items-start gap-1 rounded-2xl border p-3.5 text-start text-xs transition-colors ${
                        active
                          ? "border-foreground bg-secondary/70"
                          : "border-border hover:bg-muted/60"
                      }`}
                    >
                      <div className="flex w-full items-center justify-between gap-2">
                        <span className="font-semibold text-foreground">
                          {addr.label}
                        </span>
                        {addr.isDefault && (
                          <Badge variant="outline" className="text-[10px]">
                            {locale === "ur" ? "بنیادی" : "Default"}
                          </Badge>
                        )}
                      </div>
                      <span className="line-clamp-1 text-muted-foreground">
                        {addr.address}
                      </span>
                      <span className="text-muted-foreground">
                        {addr.city}, {addr.province}
                      </span>
                    </button>
                  )
                })}
                <button
                  type="button"
                  onClick={() => {
                    feedback("tick")
                    setSelectedAddressId("new")
                    form.setValue("address", "")
                  }}
                  className={`flex items-center justify-center rounded-2xl border border-dashed p-3.5 text-xs font-medium transition-colors ${
                    activeAddressId === "new"
                      ? "border-foreground bg-secondary/50 text-foreground"
                      : "border-border text-muted-foreground hover:text-foreground"
                  }`}
                >
                  + {t("newAddressOption")}
                </button>
              </div>
            </section>
          )}

          <section className="flex flex-col gap-4">
            <h2 className="text-lg font-[450] tracking-[-0.02em] text-foreground rtl:font-medium rtl:tracking-normal">
              {t("contactHeading")}
            </h2>
            <FieldGroup>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Field data-invalid={!!errors.fullName}>
                  <FieldLabel htmlFor="checkout-name">
                    {t("fullName")}
                  </FieldLabel>
                  <Input
                    id="checkout-name"
                    autoComplete="name"
                    aria-invalid={!!errors.fullName}
                    placeholder="Ali Raza…"
                    {...form.register("fullName")}
                  />
                  <FieldError errors={[errors.fullName]} />
                </Field>

                <Field data-invalid={!!errors.phone}>
                  <FieldLabel htmlFor="checkout-phone">{t("phone")}</FieldLabel>
                  <Input
                    id="checkout-phone"
                    type="tel"
                    autoComplete="tel"
                    inputMode="tel"
                    dir="ltr"
                    aria-invalid={!!errors.phone}
                    placeholder="+92 300 0300636…"
                    {...form.register("phone")}
                  />
                  <FieldError errors={[errors.phone]} />
                </Field>
              </div>

              <Field data-invalid={!!errors.email}>
                <FieldLabel htmlFor="checkout-email">{t("email")}</FieldLabel>
                <Input
                  id="checkout-email"
                  type="email"
                  autoComplete="email"
                  spellCheck={false}
                  dir="ltr"
                  aria-invalid={!!errors.email}
                  placeholder="ali@example.pk…"
                  {...form.register("email")}
                />
                <FieldError errors={[errors.email]} />
              </Field>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Controller
                  control={form.control}
                  name="province"
                  render={({ field, fieldState }) => (
                    <Field data-invalid={!!fieldState.error}>
                      <FieldLabel>{t("province")}</FieldLabel>
                      <Select
                        items={PROVINCES}
                        value={field.value}
                        onValueChange={(val) => field.onChange(val ?? "")}
                        placeholder={t("province")}
                      >
                        <SelectTrigger
                          aria-label={t("province")}
                          aria-invalid={!!fieldState.error}
                          className="w-full"
                        >
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectGroup>
                            {PROVINCES.map((prov) => (
                              <SelectItem key={prov.value} value={prov.value}>
                                {prov.label}
                              </SelectItem>
                            ))}
                          </SelectGroup>
                        </SelectContent>
                      </Select>
                      <FieldError errors={[fieldState.error]} />
                    </Field>
                  )}
                />

                <Field data-invalid={!!errors.city}>
                  <FieldLabel htmlFor="checkout-city">{t("city")}</FieldLabel>
                  <Input
                    id="checkout-city"
                    autoComplete="address-level2"
                    aria-invalid={!!errors.city}
                    placeholder="Islamabad / Karachi / Lahore…"
                    {...form.register("city")}
                  />
                  <FieldError errors={[errors.city]} />
                </Field>
              </div>

              <Field data-invalid={!!errors.address}>
                <FieldLabel htmlFor="checkout-address">
                  {t("address")}
                </FieldLabel>
                <Input
                  id="checkout-address"
                  autoComplete="street-address"
                  aria-invalid={!!errors.address}
                  placeholder="House 14, Street 6, Precinct 4 / PWD / DHA…"
                  {...form.register("address")}
                />
                <FieldError errors={[errors.address]} />
              </Field>

              <Field>
                <FieldLabel htmlFor="checkout-notes">{t("notes")}</FieldLabel>
                <Textarea
                  id="checkout-notes"
                  rows={2}
                  placeholder="Need installation + net metering…"
                  {...form.register("notes")}
                />
              </Field>

              {isAuthenticated && activeAddressId === "new" && (
                <label className="flex cursor-pointer items-center gap-2.5 pt-1 text-sm text-foreground">
                  <Checkbox
                    checked={saveAddressChecked}
                    onCheckedChange={(checked) =>
                      setSaveAddressChecked(Boolean(checked))
                    }
                  />
                  <span>{t("saveAddressLabel")}</span>
                </label>
              )}
            </FieldGroup>
          </section>

          <section className="flex flex-col gap-4">
            <h2 className="text-lg font-[450] tracking-[-0.02em] text-foreground rtl:font-medium rtl:tracking-normal">
              {t("paymentHeading")}
            </h2>
            <Controller
              control={form.control}
              name="paymentMethod"
              render={({ field }) => (
                <FieldSet>
                  <FieldLegend className="sr-only">
                    {t("paymentHeading")}
                  </FieldLegend>
                  <RadioGroup
                    value={field.value}
                    onValueChange={(val) => {
                      feedback("tick")
                      field.onChange(val)
                    }}
                    className="grid gap-2.5"
                  >
                    {paymentOptions.map((opt) => {
                      const Icon = opt.Icon
                      return (
                        <FieldLabel key={opt.value} htmlFor={`pay-${opt.value}`}>
                          <Field orientation="horizontal" className="items-center">
                            <div className="flex size-9 shrink-0 items-center justify-center rounded-xl border border-border/80 text-foreground">
                              <Icon className="size-4" aria-hidden="true" />
                            </div>
                            <FieldContent>
                              <FieldTitle>{opt.label}</FieldTitle>
                              <FieldDescription className="text-xs leading-relaxed">
                                {opt.desc}
                              </FieldDescription>
                            </FieldContent>
                            <RadioGroupItem
                              id={`pay-${opt.value}`}
                              value={opt.value}
                            />
                          </Field>
                        </FieldLabel>
                      )
                    })}
                  </RadioGroup>
                </FieldSet>
              )}
            />
          </section>
        </div>

        {/* Right: clean hairline sticky order summary (no rounded-3xl box) */}
        <aside className="flex flex-col gap-5 pt-4 lg:sticky lg:top-24 lg:col-span-5 lg:border-s lg:border-border lg:ps-10 lg:pt-0">
          <div className="flex items-baseline justify-between gap-2">
            <h2 className="text-lg font-[450] tracking-[-0.02em] text-foreground rtl:font-medium rtl:tracking-normal">
              {t("summaryTitle")}
            </h2>
            <span className="text-xs tabular-nums text-muted-foreground">
              {totalItems} {locale === "ur" ? "آئٹمز" : "items"}
            </span>
          </div>

          <div className="flex flex-col gap-3">
            {items.map((item) => {
              const title = locale === "ur" ? item.nameUr : item.nameEn
              return (
                <div
                  key={item.productId}
                  className="flex items-center gap-3 py-1"
                >
                  <div className="size-12 shrink-0 overflow-hidden bg-muted">
                    <ProductImage
                      src={getProductBySlug(item.slug)?.images[0] ?? item.image}
                      alt={title}
                      sizes="48px"
                      className="size-12"
                      imageClassName="p-1"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">{title}</p>
                    <p className="text-xs tabular-nums text-muted-foreground">
                      {item.quantity} × {formatPkr(item.pricePkr, locale)}
                    </p>
                  </div>
                  <span className="shrink-0 text-sm font-semibold tabular-nums">
                    {formatPkr(item.pricePkr * item.quantity, locale)}
                  </span>
                </div>
              )
            })}
          </div>

          <div className="flex gap-2">
            <Input
              aria-label={t("promoLabel")}
              value={promoInput}
              onChange={(e) => setPromoInput(e.target.value)}
              placeholder={t("promoLabel")}
            />
            <Button
              type="button"
              variant="outline"
              onClick={handleApplyPromo}
            >
              <TagIcon data-icon="inline-start" />
              {t("applyPromo")}
            </Button>
          </div>

          <div className="flex flex-col gap-2.5 border-t border-border pt-4 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">{tCart("subtotal")}</span>
              <span
                dir="ltr"
                className="inline-flex items-baseline gap-1 tabular-nums"
              >
                <span>{currencyPrefix}</span>
                <RollingNumber
                  value={subtotalPkr}
                  locales="en-PK"
                  format={PKR_FORMAT}
                  duration={260}
                />
              </span>
            </div>
            {discountPkr > 0 && (
              <div className="flex justify-between">
                <span className="text-muted-foreground">
                  {t("discount")} (SOLAR5)
                </span>
                <span
                  dir="ltr"
                  className="inline-flex items-baseline gap-1 tabular-nums"
                >
                  <span>-{currencyPrefix}</span>
                  <RollingNumber
                    value={discountPkr}
                    locales="en-PK"
                    format={PKR_FORMAT}
                    duration={260}
                  />
                </span>
              </div>
            )}
            <div className="flex justify-between">
              <span className="text-muted-foreground">{t("shipping")}</span>
              <span className="tabular-nums">
                {shippingPkr === 0
                  ? t("freeShipping")
                  : formatPkr(shippingPkr, locale)}
              </span>
            </div>
            <Separator className="my-1" />
            <div className="flex items-baseline justify-between text-base font-semibold">
              <span>{t("total")}</span>
              <span
                dir="ltr"
                className="inline-flex items-baseline gap-1 tabular-nums"
              >
                <span>{currencyPrefix}</span>
                <RollingNumber
                  value={totalPkr}
                  locales="en-PK"
                  format={PKR_FORMAT}
                  duration={300}
                />
              </span>
            </div>
          </div>

          <Button
            type="submit"
            size="xl"
            disabled={!isValid || submitting}
            data-agent-confirm="Submit this SmartSunPower checkout order"
            className="w-full"
          >
            {submitting ? (
              <>
                <Spinner data-icon="inline-start" />
                {t("placingOrder")}
              </>
            ) : (
              <>
                <span className="inline-flex items-baseline gap-1.5 tabular-nums">
                  <span>{t("placeOrder")} ·</span>
                  <span dir="ltr" className="inline-flex items-baseline gap-1">
                    <span>{currencyPrefix}</span>
                    <RollingNumber
                      value={totalPkr}
                      locales="en-PK"
                      format={PKR_FORMAT}
                      duration={280}
                    />
                  </span>
                </span>
                <ArrowRightIcon
                  data-icon="inline-end"
                  className="rtl:rotate-180"
                  aria-hidden="true"
                />
              </>
            )}
          </Button>
        </aside>
      </form>
    </div>
  )
}
