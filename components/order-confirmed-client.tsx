"use client"

import {
  CheckCircle2Icon,
  ShoppingBagIcon,
} from "lucide-react"
import { useLocale, useTranslations } from "next-intl"
import { useSearchParams } from "next/navigation"

import { WhatsAppIcon } from "@/components/brand-icons"

import { CalBookingButton } from "@/components/cal-booking-trigger"
import { useCart } from "@/components/cart-provider"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"
import { Separator } from "@/components/ui/separator"
import { Link } from "@/i18n/navigation"
import type { AppLocale } from "@/i18n/routing"
import { buildWhatsAppUrl, formatPkr } from "@/lib/site-config"

export function OrderConfirmedClient() {
  const t = useTranslations("orderConfirmed")
  const locale = useLocale() as AppLocale
  const params = useSearchParams()
  const orderId = params.get("id")
  const { orders, getOrder } = useCart()

  const order = (orderId ? getOrder(orderId) : undefined) ?? orders[0]

  if (!order) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
        <Empty>
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <ShoppingBagIcon />
            </EmptyMedia>
            <EmptyTitle>{t("notFoundTitle")}</EmptyTitle>
            <EmptyDescription>{t("notFoundDesc")}</EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <Button render={<Link href="/shop" />}>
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
    <div className="mx-auto flex max-w-3xl flex-col gap-8 px-4 py-12 sm:px-6 lg:py-16">
      <div className="flex flex-col items-center gap-3 text-center">
        <CheckCircle2Icon className="size-10 text-foreground" />
        <Badge variant="secondary">{t("status")}</Badge>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          {t("title")}
        </h1>
        <p className="max-w-lg text-sm leading-relaxed text-muted-foreground sm:text-base">
          {t("subtitle")}
        </p>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between gap-4">
            <div className="flex flex-col gap-0.5">
              <CardDescription>{t("orderId")}</CardDescription>
              <CardTitle className="font-mono text-lg">{order.id}</CardTitle>
            </div>
            <Badge variant="outline">{order.paymentMethod.toUpperCase()}</Badge>
          </div>
        </CardHeader>
        <CardContent className="flex flex-col gap-6">
          <div className="grid gap-4 rounded-2xl bg-muted/50 p-4 text-sm sm:grid-cols-2">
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
              <span dir="ltr" className="w-fit text-sm tabular-nums text-muted-foreground">
                {order.customer.phone}
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-xs font-medium text-muted-foreground">
                {t("paymentVia")}
              </span>
              <span className="font-medium uppercase text-foreground">
                {order.paymentMethod}
              </span>
              <span className="text-muted-foreground">
                {order.customer.email}
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-2.5 text-sm">
            {order.items.map((item) => (
              <div
                key={item.productId}
                className="flex items-center justify-between gap-2"
              >
                <span>
                  {item.quantity} ×{" "}
                  {locale === "ur" ? item.nameUr : item.nameEn}
                </span>
                <span className="font-medium tabular-nums">
                  {formatPkr(item.pricePkr * item.quantity, locale)}
                </span>
              </div>
            ))}
          </div>

          <Separator />

          <div className="flex items-center justify-between text-base font-semibold">
            <span>{locale === "ur" ? "کل رقم" : "Total"}</span>
            <span className="tabular-nums">
              {formatPkr(order.totalPkr, locale)}
            </span>
          </div>

          <div className="grid gap-2.5 sm:grid-cols-3">
            <Button
              className="w-full"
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
            <CalBookingButton
              label={t("bookInstall")}
              variant="outline"
              className="w-full"
            />
            <Button
              variant="secondary"
              render={<Link href="/shop" />}
              className="w-full"
            >
              {t("continueShopping")}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
