import { setRequestLocale } from "next-intl/server"
import * as React from "react"

import { TrackOrderClient } from "@/components/track-order-client"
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
    title: typedLocale === "ur" ? "آرڈر ٹریک کریں" : "Track Order",
    description:
      typedLocale === "ur"
        ? "اسمارٹ سن پاور کے آرڈر، کارگو اور وارنٹی اسٹیٹس کو لائیو ٹریک کریں۔"
        : "Track your Smart Sun Power solar equipment order, cargo dispatch, and warranty status.",
    path: "/track-order",
    locale: typedLocale,
  })
}

export default async function TrackOrderPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  setRequestLocale(locale)
  return (
    <React.Suspense fallback={null}>
      <TrackOrderClient />
    </React.Suspense>
  )
}
