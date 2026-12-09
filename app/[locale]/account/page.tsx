import { setRequestLocale } from "next-intl/server"
import * as React from "react"

import { AccountClient } from "@/components/account-client"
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
    title: typedLocale === "ur" ? "میرا اکاؤنٹ" : "My Account",
    description:
      typedLocale === "ur"
        ? "اپنے سولر آرڈرز، وارنٹی، محفوظ آلات اور پتے منظم کریں۔"
        : "Manage your Smart Sun Power orders, warranty summaries, saved solar equipment, and delivery addresses.",
    path: "/account",
    locale: typedLocale,
    noIndex: true,
  })
}

export default async function AccountPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  setRequestLocale(locale)
  return (
    <React.Suspense fallback={null}>
      <AccountClient />
    </React.Suspense>
  )
}
