import { setRequestLocale } from "next-intl/server"
import * as React from "react"

import { OrderConfirmedClient } from "@/components/order-confirmed-client"
import type { AppLocale } from "@/i18n/routing"
import { buildPageMetadata } from "@/lib/seo"

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  const typedLocale = locale as AppLocale
  return buildPageMetadata({
    title: typedLocale === "ur" ? "آرڈر کنفرم" : "Order Confirmed",
    description: "SmartSunPower order confirmation and receipt.",
    path: "/order-confirmed",
    locale: typedLocale,
    noIndex: true,
  })
}

export default async function OrderConfirmedPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  setRequestLocale(locale)
  return (
    <React.Suspense fallback={null}>
      <OrderConfirmedClient />
    </React.Suspense>
  )
}
