import { getTranslations, setRequestLocale } from "next-intl/server"

import { BlogListClient } from "@/components/blog-list-client"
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
    <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <h1 className="text-[34px] leading-[1.04] font-[450] tracking-[-0.045em] text-foreground sm:text-[44px] rtl:font-medium rtl:tracking-normal rtl:leading-[1.35]">
        {t("title")}
      </h1>

      <BlogListClient />
    </div>
  )
}
