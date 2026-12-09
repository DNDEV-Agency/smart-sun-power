import { setRequestLocale } from "next-intl/server"

import { CheckoutClient } from "@/components/checkout-client"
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
    title: typedLocale === "ur" ? "چیک آؤٹ" : "Checkout",
    description:
      typedLocale === "ur"
        ? "اسمارٹ سن پاور آرڈر مکمل کریں۔"
        : "Complete your SmartSunPower solar order with COD, Bank Transfer, JazzCash, EasyPaisa, or WhatsApp confirmation.",
    path: "/checkout",
    locale: typedLocale,
    noIndex: true,
  })
}

export default async function CheckoutPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  setRequestLocale(locale)
  return <CheckoutClient />
}
