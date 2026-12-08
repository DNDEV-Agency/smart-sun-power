import { getTranslations, setRequestLocale } from "next-intl/server"

import { ReviewsClient } from "@/components/reviews-client"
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
    title: typedLocale === "ur" ? "صارفین کے ریویوز" : "Customer Reviews & Completed Projects",
    description:
      typedLocale === "ur"
        ? "اسلام آباد، راولپنڈی اور لاہور میں اسمارٹ سن پاور کے صارفین کے حقیقی تجربات۔"
        : "Verified Pakistani residential and commercial solar installations by SmartSunPower with before/after WAPDA electricity bill proof.",
    path: "/reviews",
    locale: typedLocale,
  })
}

export default async function ReviewsPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  setRequestLocale(locale)
  const t = await getTranslations("reviews")

  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-8 sm:px-6 sm:py-12">
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-bold tracking-tight sm:text-4xl">
          {t("title")}
        </h1>
        <p className="max-w-2xl text-sm text-muted-foreground sm:text-base">
          {t("subtitle")}
        </p>
      </div>
      <ReviewsClient />
    </div>
  )
}
