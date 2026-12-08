import { getTranslations, setRequestLocale } from "next-intl/server"

import { BlogListClient } from "@/components/blog-list-client"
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
    title: typedLocale === "ur" ? "سولر گائیڈز" : "Solar Buying Guides",
    description:
      typedLocale === "ur"
        ? "پاکستان میں سولر قیمتوں، نیٹ میٹرنگ اور پینل کے انتخاب پر مستند گائیڈز۔"
        : "Practical guides on 2026 Pakistan solar prices, WAPDA net metering, hybrid vs on-grid systems, lithium batteries, and N-Type bifacial panels.",
    path: "/blog",
    locale: typedLocale,
  })
}

export default async function BlogPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  setRequestLocale(locale)
  const t = await getTranslations("blog")

  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          {t("title")}
        </h1>
        <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          {t("subtitle")}
        </p>
      </div>

      <Separator />

      <BlogListClient />
    </div>
  )
}
