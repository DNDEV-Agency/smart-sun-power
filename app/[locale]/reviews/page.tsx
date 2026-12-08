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
    title:
      typedLocale === "ur"
        ? "صارفین کے ریویوز"
        : "Customer Reviews & Installations",
    description:
      typedLocale === "ur"
        ? "اسلام آباد، راولپنڈی، کراچی اور لاہور میں اسمارٹ سن پاور کے صارفین کے تجربات۔"
        : "Residential and commercial solar installations by Smart Sun Power across Islamabad, Karachi, Rawalpindi, and Lahore with before/after electricity bill comparisons.",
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
    <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <div className="border-b border-border pb-6">
        <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          {t("title")}
        </h1>
      </div>
      <ReviewsClient />
    </div>
  )
}
