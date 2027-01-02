"use client"

import {
  PackageSearchIcon,
  SearchIcon,
  ShieldCheckIcon,
  StarIcon,
  TruckIcon,
} from "lucide-react"
import { useLocale, useTranslations } from "next-intl"
import { useSearchParams } from "next/navigation"
import * as React from "react"

import { WhatsAppIcon } from "@/components/brand-icons"
import {
  DEMO_ORDERS,
  useCart,
  type SavedOrder,
} from "@/components/cart-provider"
import { MaskedValue } from "@/components/masked-value"
import { OrderItemRow } from "@/components/order-item-row"
import { OrderStatusTimeline } from "@/components/order-status-timeline"
import { ResponsiveBreadcrumb } from "@/components/responsive-breadcrumb"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { useFeedback } from "@/hooks/use-feedback"
import { Link } from "@/i18n/navigation"
import type { AppLocale } from "@/i18n/routing"
import { buildWhatsAppUrl, formatPkr } from "@/lib/site-config"

function formatOrderDate(iso: string, locale: AppLocale) {
  const parsed = new Date(iso)
  if (Number.isNaN(parsed.getTime())) return iso
  return new Intl.DateTimeFormat(locale === "ur" ? "ur-PK" : "en-PK", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(parsed)
}

export function TrackOrderClient() {
  const t = useTranslations("trackOrder")
  const tNav = useTranslations("nav")
  const tAccount = useTranslations("account")
  const tOrder = useTranslations("orderConfirmed")
  const locale = useLocale() as AppLocale
  const params = useSearchParams()
  const feedback = useFeedback("click")
  const { orders, findOrder } = useCart()

  const urlId = params.get("id") ?? ""
  const [orderIdInput, setOrderIdInput] = React.useState(urlId)
  const [phoneInput, setPhoneInput] = React.useState("")
  const [manualSearch, setManualSearch] = React.useState<{
    id: string
    phone: string
  } | null>(null)

  const [remoteOrder, setRemoteOrder] = React.useState<SavedOrder | null>(null)
  const [remoteLoadedFor, setRemoteLoadedFor] = React.useState<string>("")

  const searchedId = manualSearch ? manualSearch.id : urlId
  const searchedPhone = manualSearch ? manualSearch.phone : ""
  const canSubmit = orderIdInput.trim().length >= 4

  React.useEffect(() => {
    const id = searchedId.trim()
    if (id.length < 4) return
    const key = `${id}:${searchedPhone}`
    let active = true
    const qs = new URLSearchParams({ id })
    if (searchedPhone) qs.set("phone", searchedPhone)
    fetch(`/api/storefront/orders/track?${qs.toString()}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { order?: SavedOrder | null } | null) => {
        if (!active) return
        setRemoteOrder(data?.order ?? null)
        setRemoteLoadedFor(key)
      })
      .catch(() => {
        if (!active) return
        setRemoteOrder(null)
        setRemoteLoadedFor(key)
      })
    return () => {
      active = false
    }
  }, [searchedId, searchedPhone])

  const foundOrder: SavedOrder | undefined = React.useMemo(() => {
    if (!searchedId.trim()) return undefined
    const key = `${searchedId.trim()}:${searchedPhone}`
    if (remoteLoadedFor === key && remoteOrder) {
      return remoteOrder
    }
    return findOrder(searchedId, searchedPhone || undefined)
  }, [searchedId, searchedPhone, remoteLoadedFor, remoteOrder, findOrder])

  const handleLookup = (e: React.FormEvent) => {
    e.preventDefault()
    if (!canSubmit) return
    feedback("tick")
    setManualSearch({ id: orderIdInput.trim(), phone: phoneInput.trim() })
  }

  const selectOrderQuick = (id: string) => {
    feedback("tick")
    setOrderIdInput(id)
    setPhoneInput("")
    setManualSearch({ id, phone: "" })
  }

  const whatsAppHelp = buildWhatsAppUrl(
    foundOrder
      ? `Assalam-o-Alaikum Smart Sun Power, I need a dispatch update for order ${foundOrder.id} (${foundOrder.customer.city}).`
      : `Assalam-o-Alaikum Smart Sun Power, I need help tracking my order ${orderIdInput || ""}.`
  )

  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      <div className="flex flex-col gap-4">
        <ResponsiveBreadcrumb
          items={[
            { label: tNav("home"), href: "/" },
            { label: tNav("trackOrder") },
          ]}
        />
        <div className="flex flex-col gap-2">
          <h1 className="text-[32px] leading-[1.04] font-[450] tracking-[-0.045em] text-foreground sm:text-[42px] rtl:font-medium rtl:tracking-normal rtl:leading-[1.35]">
            {t("title")}
          </h1>
          <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            {t("subtitle")}
          </p>
        </div>
      </div>

      {/* Hairline lookup form */}
      <section className="flex flex-col gap-5 border-y border-border py-8">
        <form onSubmit={handleLookup} noValidate className="flex flex-col gap-4">
          <FieldGroup>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-12 sm:items-end">
              <Field className="sm:col-span-5">
                <FieldLabel htmlFor="track-order-id">
                  {t("orderIdLabel")}
                </FieldLabel>
                <Input
                  id="track-order-id"
                  dir="ltr"
                  placeholder={t("orderIdPlaceholder")}
                  value={orderIdInput}
                  onChange={(e) => setOrderIdInput(e.target.value)}
                />
              </Field>
              <Field className="sm:col-span-4">
                <FieldLabel htmlFor="track-order-phone">
                  {t("phoneLabel")}
                </FieldLabel>
                <Input
                  id="track-order-phone"
                  type="tel"
                  inputMode="tel"
                  dir="ltr"
                  placeholder={t("phonePlaceholder")}
                  value={phoneInput}
                  onChange={(e) => setPhoneInput(e.target.value)}
                />
              </Field>
              <div className="sm:col-span-3">
                <Button
                  type="submit"
                  size="lg"
                  fit="full"
                  disabled={!canSubmit}
                >
                  <SearchIcon data-icon="inline-start" aria-hidden="true" />
                  {t("lookupCta")}
                </Button>
              </div>
            </div>
          </FieldGroup>
        </form>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          {orders.length > 0 && (
            <>
              <span className="text-muted-foreground">
                {t("yourRecentOrders")}
              </span>
              {orders.slice(0, 3).map((ord) => (
                <Button
                  key={ord.id}
                  type="button"
                  size="sm"
                  variant={
                    searchedId.toUpperCase() === ord.id.toUpperCase()
                      ? "default"
                      : "outline"
                  }
                  className="font-mono"
                  onClick={() => selectOrderQuick(ord.id)}
                >
                  {ord.id}
                </Button>
              ))}
            </>
          )}

          <span className="text-muted-foreground">{t("sampleOrders")}</span>
          {DEMO_ORDERS.map((ord) => (
            <Button
              key={ord.id}
              type="button"
              size="sm"
              variant={
                searchedId.toUpperCase() === ord.id.toUpperCase()
                  ? "default"
                  : "outline"
              }
              className="font-mono"
              onClick={() => selectOrderQuick(ord.id)}
            >
              {ord.id}
            </Button>
          ))}
        </div>
      </section>

      {searchedId && !foundOrder && (
        <Empty className="py-12">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <PackageSearchIcon aria-hidden="true" />
            </EmptyMedia>
            <EmptyTitle>{t("notFoundTitle")}</EmptyTitle>
            <EmptyDescription>{t("notFoundDesc")}</EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <Button
              variant="outline"
              size="lg"
              render={
                <a
                  href={whatsAppHelp}
                  target="_blank"
                  rel="noopener noreferrer"
                />
              }
            >
              <WhatsAppIcon data-icon="inline-start" />
              {t("needHelp")}
            </Button>
          </EmptyContent>
        </Empty>
      )}

      {foundOrder && (
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Left 7 cols: timeline & items */}
          <div className="flex min-w-0 flex-col gap-8 lg:col-span-7">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex flex-col gap-1">
                <div className="flex flex-wrap items-center gap-2.5">
                  <h2 className="font-mono text-xl font-semibold text-foreground sm:text-2xl">
                    {foundOrder.id}
                  </h2>
                  {foundOrder.warrantyActive && (
                    <Badge variant="secondary" className="gap-1">
                      <ShieldCheckIcon
                        className="size-3.5"
                        aria-hidden="true"
                      />
                      {tAccount("warrantyBadge")}
                    </Badge>
                  )}
                </div>
                <p className="text-sm text-muted-foreground">
                  {formatOrderDate(foundOrder.createdAt, locale)} ·{" "}
                  {foundOrder.customer.city}, {foundOrder.customer.province}
                </p>
              </div>
              <Badge variant="outline" className="uppercase">
                {foundOrder.paymentMethod}
              </Badge>
            </div>

            <OrderStatusTimeline status={foundOrder.status ?? "confirmed"} />

            <div className="flex flex-col divide-y divide-border border-y border-border">
              {foundOrder.items.map((item) => (
                <OrderItemRow
                  key={item.productId}
                  item={item}
                  action={
                    foundOrder.status === "delivered" ? (
                      <Button
                        size="sm"
                        variant="outline"
                        render={<Link href={`/products/${item.slug}#reviews`} />}
                      >
                        <StarIcon
                          data-icon="inline-start"
                          aria-hidden="true"
                        />
                        {tAccount("reviewProduct")}
                      </Button>
                    ) : undefined
                  }
                />
              ))}
            </div>
          </div>

          {/* Right 5 cols: hairline dispatch & total summary */}
          <aside className="flex flex-col gap-6 lg:sticky lg:top-24 lg:col-span-5 lg:border-s lg:border-border lg:ps-10">
            <div className="flex flex-col gap-4 text-sm">
              <div className="flex flex-col gap-1">
                <span className="text-xs font-medium text-muted-foreground">
                  {t("carrierLabel")}
                </span>
                <span className="flex items-center gap-2 font-medium text-foreground">
                  <TruckIcon className="size-4 shrink-0" aria-hidden="true" />
                  {foundOrder.trackingCarrier ?? "Smart Sun Power Dispatch"}
                </span>
              </div>

              <div className="flex flex-col gap-1">
                <span className="text-xs font-medium text-muted-foreground">
                  {t("etaLabel")}
                </span>
                <span className="font-medium text-foreground">
                  {foundOrder.estimatedDelivery ?? "2–4 business days"}
                </span>
              </div>

              <Separator />

              <div className="flex flex-col gap-1">
                <span className="text-xs font-medium text-muted-foreground">
                  {tOrder("deliveryTo")}
                </span>
                <span className="font-medium text-foreground">
                  {foundOrder.customer.fullName}
                </span>
                <span className="text-muted-foreground">
                  {foundOrder.customer.address}, {foundOrder.customer.city},{" "}
                  {foundOrder.customer.province}
                </span>
                <MaskedValue
                  value={foundOrder.customer.phone}
                  kind="phone"
                  className="w-fit text-xs text-muted-foreground"
                />
              </div>

              <Separator />

              <div className="flex items-baseline justify-between text-base font-semibold">
                <span>{locale === "ur" ? "کل رقم" : "Order Total"}</span>
                <span className="tabular-nums">
                  {formatPkr(foundOrder.totalPkr, locale)}
                </span>
              </div>
            </div>

            <Button
              size="lg"
              variant="outline"
              fit="full"
              render={
                <a
                  href={whatsAppHelp}
                  target="_blank"
                  rel="noopener noreferrer"
                />
              }
            >
              <WhatsAppIcon data-icon="inline-start" />
              {t("needHelp")}
            </Button>
          </aside>
        </div>
      )}
    </div>
  )
}
