"use client"

import {
  CheckCircle2Icon,
  ShieldCheckIcon,
  ShoppingBagIcon,
  TruckIcon,
} from "lucide-react"
import { useLocale, useTranslations } from "next-intl"
import { useSearchParams } from "next/navigation"

import { useAuth } from "@/components/auth-provider"
import { WhatsAppIcon } from "@/components/brand-icons"
import { CalBookingButton } from "@/components/cal-booking-trigger"
import { useCart } from "@/components/cart-provider"
import { MaskedValue } from "@/components/masked-value"
import { OrderItemRow } from "@/components/order-item-row"
import { OrderStatusTimeline } from "@/components/order-status-timeline"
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
import { Separator } from "@/components/ui/separator"
import { useFeedback } from "@/hooks/use-feedback"
import { Link } from "@/i18n/navigation"
import type { AppLocale } from "@/i18n/routing"
import { buildWhatsAppUrl, formatPkr } from "@/lib/site-config"

export function OrderConfirmedClient() {
  const t = useTranslations("orderConfirmed")
  const locale = useLocale() as AppLocale
  const params = useSearchParams()
  const orderId = params.get("id")
  const { orders, getOrder } = useCart()
  const { isAuthenticated, openAuthModal, addAddress } = useAuth()
  const feedback = useFeedback("open")

  const order = (orderId ? getOrder(orderId) : undefined) ?? orders[0]

  if (!order) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <Empty>
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <ShoppingBagIcon />
            </EmptyMedia>
            <EmptyTitle>{t("notFoundTitle")}</EmptyTitle>
            <EmptyDescription>{t("notFoundDesc")}</EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <Button size="lg" render={<Link href="/shop" />}>
              {t("continueShopping")}
            </Button>
          </EmptyContent>
        </Empty>
      </div>
    )
  }

  const whatsAppSummary = buildWhatsAppUrl(
    `Order ${order.id} - ${order.customer.fullName} (${order.customer.city})\nItems:\n${order.items
      .map((i) => `- ${i.quantity}x ${i.nameEn}`)
      .join("\n")}\nTotal: ${formatPkr(order.totalPkr, "en")}`
  )

  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <div className="flex flex-col items-start gap-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <CheckCircle2Icon className="size-6 text-foreground" />
          <Badge variant="secondary">{t("status")}</Badge>
          {isAuthenticated && (
            <Badge variant="outline" className="gap-1">
              <ShieldCheckIcon className="size-3.5" aria-hidden="true" />
              {t("accountSavedNote")}
            </Badge>
          )}
        </div>
        <h1 className="text-[32px] leading-[1.04] font-[450] tracking-[-0.045em] text-foreground sm:text-[42px] rtl:font-medium rtl:tracking-normal rtl:leading-[1.35]">
          {t("title")}
        </h1>
        <p className="max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          {t("subtitle")}
        </p>
      </div>

      <OrderStatusTimeline status={order.status ?? "confirmed"} compact />

      <div className="grid grid-cols-1 gap-10 border-t border-border pt-8 lg:grid-cols-12 lg:items-start lg:gap-12">
        <div className="flex min-w-0 flex-col gap-6 lg:col-span-7">
          <div className="flex items-center justify-between gap-4">
            <div className="flex flex-col gap-0.5">
              <span className="text-xs text-muted-foreground">
                {t("orderId")}
              </span>
              <span className="font-mono text-xl font-semibold text-foreground">
                {order.id}
              </span>
            </div>
            <Badge variant="outline" className="uppercase">
              {order.paymentMethod}
            </Badge>
          </div>

          <div className="flex flex-col divide-y divide-border border-y border-border">
            {order.items.map((item) => (
              <OrderItemRow key={item.productId} item={item} />
            ))}
          </div>

          <div className="flex items-center justify-between text-base font-semibold">
            <span>{locale === "ur" ? "کل رقم" : "Total"}</span>
            <span className="tabular-nums">
              {formatPkr(order.totalPkr, locale)}
            </span>
          </div>
        </div>

        <aside className="flex flex-col gap-6 lg:col-span-5 lg:border-s lg:border-border lg:ps-10">
          <div className="flex flex-col gap-4 text-sm">
            <div className="flex flex-col gap-1">
              <span className="text-xs font-medium text-muted-foreground">
                {t("deliveryTo")}
              </span>
              <span className="font-medium text-foreground">
                {order.customer.fullName}
              </span>
              <span className="text-muted-foreground">
                {order.customer.address}, {order.customer.city},{" "}
                {order.customer.province}
              </span>
              <MaskedValue
                value={order.customer.phone}
                kind="phone"
                className="w-fit text-sm text-muted-foreground"
              />
            </div>

            <Separator />

            <div className="flex flex-col gap-1">
              <span className="text-xs font-medium text-muted-foreground">
                {t("paymentVia")}
              </span>
              <span className="font-medium uppercase text-foreground">
                {order.paymentMethod}
              </span>
              {order.customer.email && (
                <MaskedValue
                  value={order.customer.email}
                  kind="email"
                  className="w-fit text-muted-foreground"
                />
              )}
            </div>
          </div>

          {!isAuthenticated && (
            <div className="flex flex-col gap-3 rounded-2xl border border-border p-5">
              <div className="flex items-center gap-2">
                <ShieldCheckIcon
                  className="size-4 shrink-0 text-foreground"
                  aria-hidden="true"
                />
                <span className="text-sm font-semibold text-foreground">
                  {t("saveAccountTitle")}
                </span>
              </div>
              <p className="text-xs leading-relaxed text-muted-foreground">
                {t("saveAccountDesc")}
              </p>
              <Button
                type="button"
                variant="outline"
                size="default"
                fit="full"
                onClick={() => {
                  feedback("open")
                  openAuthModal({
                    defaultPhone: order.customer.phone,
                    defaultName: order.customer.fullName,
                    reason: t("saveAccountTitle"),
                    onSuccess: () => {
                      addAddress({
                        label: order.customer.city,
                        fullName: order.customer.fullName,
                        phone: order.customer.phone,
                        province: order.customer.province,
                        city: order.customer.city,
                        address: order.customer.address,
                        isDefault: true,
                      })
                    },
                  })
                }}
              >
                {t("saveAccountCta")}
              </Button>
            </div>
          )}

          <div className="flex flex-col gap-2.5">
            <Button
              size="lg"
              fit="full"
              render={
                <a
                  href={whatsAppSummary}
                  target="_blank"
                  rel="noopener noreferrer"
                />
              }
            >
              <WhatsAppIcon data-icon="inline-start" />
              {t("sendWhatsAppReceipt")}
            </Button>
            <Button
              size="lg"
              variant="outline"
              fit="full"
              render={<Link href={`/track-order?id=${order.id}`} />}
            >
              <TruckIcon data-icon="inline-start" aria-hidden="true" />
              {t("trackOrder")}
            </Button>
            <CalBookingButton
              label={t("bookInstall")}
              variant="outline"
              size="lg"
              fit="full"
            />
            <Button
              size="lg"
              variant="secondary"
              fit="full"
              render={<Link href="/shop" />}
            >
              {t("continueShopping")}
            </Button>
          </div>
        </aside>
      </div>
    </div>
  )
}
