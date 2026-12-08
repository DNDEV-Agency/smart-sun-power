import { getTranslations, setRequestLocale } from "next-intl/server"

import { ReviewsClient } from "@/components/reviews-client"
import { Separator } from "@/components/ui/separator"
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
    title:
      typedLocale === "ur"
        ? "صارفین کے ریویوز"
        : "Customer Reviews & Installations",
    description:
      typedLocale === "ur"
        ? "اسلام آباد، راولپنڈی، کراچی اور لاہور میں اسمارٹ سن پاور کے صارفین کے تجربات۔"
        : "Residential and commercial solar installations by SmartSunPower across Islamabad, Karachi, Rawalpindi, and Lahore with before/after electricity bill comparisons.",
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
    <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          {t("title")}
        </h1>
        <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          {t("subtitle")}
        </p>
      </div>
      <Separator />
      <ReviewsClient />
    </div>
  )
}
