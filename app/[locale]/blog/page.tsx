import { ArrowRightIcon } from "lucide-react"
import { getTranslations, setRequestLocale } from "next-intl/server"

import { ProductImage } from "@/components/product-image"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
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
    title: typedLocale === "ur" ? "سولر گائیڈز" : "Solar Buying Guides",
    description:
      typedLocale === "ur"
        ? "پاکستان میں سولر قیمتوں، نیٹ میٹرنگ اور پینل کے انتخاب پر مستند گائیڈز۔"
        : "Practical guides on 2026 Pakistan solar prices, WAPDA net metering, hybrid vs on-grid systems, and N-Type bifacial panels.",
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
    <div className="mx-auto flex max-w-7xl flex-col gap-12 px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          {t("title")}
        </h1>
        <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          {t("subtitle")}
        </p>
      </div>

      <Separator />

      <div className="grid gap-x-8 gap-y-12 md:grid-cols-2">
        {BLOG_POSTS.map((post, idx) => (
          <article key={post.slug} className="group flex flex-col gap-4">
            <Link
              href={`/blog/${post.slug}`}
              className="relative block aspect-[16/10] w-full overflow-hidden rounded-2xl bg-secondary"
            >
              <ProductImage
                src={post.image}
                alt={getLocalized(post.title, typedLocale)}
                priority={idx < 2}
                sizes="(max-width: 768px) 100vw, 50vw"
                className="size-full"
                imageClassName="transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </Link>
            <div className="flex flex-1 flex-col gap-2.5">
              <p className="text-xs text-muted-foreground">
                {getLocalized(post.category, typedLocale)} · {post.publishedAt}{" "}
                · {post.readTimeMin} {tCommon("minRead")}
              </p>
              <h2 className="text-xl font-semibold leading-snug tracking-tight text-foreground">
                <Link
                  href={`/blog/${post.slug}`}
                  className="underline-offset-4 hover:underline"
                >
                  {getLocalized(post.title, typedLocale)}
                </Link>
              </h2>
              <p className="flex-1 text-sm leading-relaxed text-muted-foreground">
                {getLocalized(post.excerpt, typedLocale)}
              </p>
              <Button
                variant="ghost"
                size="sm"
                render={<Link href={`/blog/${post.slug}`} />}
                className="mt-1 w-fit"
              >
                {tCommon("readMore")}
                <ArrowRightIcon
                  data-icon="inline-end"
                  className="rtl:rotate-180"
                />
              </Button>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
