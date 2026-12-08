import { ArrowRightIcon } from "lucide-react"
import { getTranslations, setRequestLocale } from "next-intl/server"

import { ProductImage } from "@/components/product-image"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { getLocalized } from "@/data/catalog"
import { BLOG_POSTS } from "@/data/content"
import { Link } from "@/i18n/navigation"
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
    title: typedLocale === "ur" ? "سولر گائیڈز اور بلاگ" : "Solar Buying & Net-Metering Guides",
    description:
      typedLocale === "ur"
        ? "پاکستان میں سولر قیمتوں، نیٹ میٹرنگ اور پینل کے انتخاب پر مستند گائیڈز۔"
        : "Engineering guides on 2026 Pakistan solar prices, WAPDA net metering, hybrid vs on-grid systems, and N-Type bifacial panels.",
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
  const typedLocale = locale as AppLocale
  const t = await getTranslations("blog")
  const tCommon = await getTranslations("common")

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

      <div className="grid gap-6 md:grid-cols-2">
        {BLOG_POSTS.map((post, idx) => (
          <Card
            key={post.slug}
            className="group flex flex-col overflow-hidden p-0 transition-shadow hover:shadow-md"
          >
            <Link
              href={`/blog/${post.slug}`}
              className="relative block aspect-[16/9] w-full overflow-hidden"
            >
              <ProductImage
                src={post.image}
                alt={getLocalized(post.title, typedLocale)}
                priority={idx < 2}
                sizes="(max-width: 768px) 100vw, 50vw"
                className="size-full"
                imageClassName="transition-transform duration-500 group-hover:scale-105"
              />
            </Link>
            <CardContent className="flex flex-1 flex-col gap-3 p-6">
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <Badge variant="secondary">
                  {getLocalized(post.category, typedLocale)}
                </Badge>
                <span>
                  {post.publishedAt} · {post.readTimeMin} {tCommon("minRead")}
                </span>
              </div>
              <h2 className="text-xl font-bold leading-snug tracking-tight">
                <Link href={`/blog/${post.slug}`} className="hover:underline">
                  {getLocalized(post.title, typedLocale)}
                </Link>
              </h2>
              <p className="flex-1 text-sm leading-relaxed text-muted-foreground">
                {getLocalized(post.excerpt, typedLocale)}
              </p>
              <Button
                variant="outline"
                size="sm"
                render={<Link href={`/blog/${post.slug}`} />}
                className="w-fit"
              >
                {tCommon("readMore")}
                <ArrowRightIcon
                  data-icon="inline-end"
                  className="rtl:rotate-180"
                />
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
