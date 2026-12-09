import { ArrowLeftIcon } from "lucide-react"
import { getTranslations, setRequestLocale } from "next-intl/server"
import { notFound } from "next/navigation"

import { CalBookingButton } from "@/components/cal-booking-trigger"
import { ProductImage } from "@/components/product-image"
import { ActionGroup, Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { getLocalized } from "@/data/catalog"
import { BLOG_POSTS, getBlogBySlug } from "@/data/content"
import { Link } from "@/i18n/navigation"
import type { AppLocale } from "@/i18n/routing"
import { buildArticleJsonLd, buildPageMetadata } from "@/lib/seo"

export function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>
}) {
  const { locale, slug } = await params
  const typedLocale = locale as AppLocale
  const post = getBlogBySlug(slug)
  if (!post) {
    return {}
  }
  return buildPageMetadata({
    title: getLocalized(post.title, typedLocale),
    description: getLocalized(post.excerpt, typedLocale),
    path: `/blog/${post.slug}`,
    locale: typedLocale,
    image: post.image,
  })
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>
}) {
  const { locale, slug } = await params
  setRequestLocale(locale)
  const typedLocale = locale as AppLocale
  const post = getBlogBySlug(slug)
  if (!post) {
    notFound()
  }

  const t = await getTranslations("blog")
  const tCommon = await getTranslations("common")
  const title = getLocalized(post.title, typedLocale)
  const jsonLd = buildArticleJsonLd(post, typedLocale)

  return (
    <article className="mx-auto flex max-w-3xl flex-col gap-10 px-4 py-10 sm:px-6 lg:py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Button
        variant="outline"
        size="sm"
        render={<Link href="/blog" />}
        className="w-fit"
      >
        <ArrowLeftIcon data-icon="inline-start" className="rtl:rotate-180" />
        {t("backToBlog")}
      </Button>

      <header className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
          <span className="font-medium text-foreground">
            {getLocalized(post.category, typedLocale)}
          </span>
          <span aria-hidden="true">·</span>
          <time dateTime={post.publishedAt} className="tabular-nums">
            {post.publishedAt}
          </time>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">
            {post.readTimeMin} {tCommon("minRead")}
          </span>
          <span aria-hidden="true">·</span>
          <span>{post.author}</span>
        </div>
        <h1 className="text-[30px] leading-[1.08] font-[450] tracking-[-0.04em] text-foreground sm:text-[40px] rtl:font-medium rtl:tracking-normal rtl:leading-[1.35]">
          {title}
        </h1>
        <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
          {getLocalized(post.excerpt, typedLocale)}
        </p>
      </header>

      <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted">
        <ProductImage
          src={post.image}
          alt={title}
          kind="guide"
          fit="cover"
          sizes="(max-width: 768px) 100vw, 768px"
          priority
          className="size-full"
        />
      </div>

      <div className="typeset">
        {post.sections.map((section) => (
          <section key={section.heading.en}>
            <h2>{getLocalized(section.heading, typedLocale)}</h2>
            {section.paragraphs.map((p) => (
              <p key={p.en}>{getLocalized(p, typedLocale)}</p>
            ))}
            {section.bullets && (
              <ul>
                {section.bullets.map((b) => (
                  <li key={b.en}>{getLocalized(b, typedLocale)}</li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>

      <Separator />

      <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
        <div className="flex flex-col gap-1">
          <h3 className="text-lg font-[450] tracking-[-0.02em] text-foreground rtl:font-medium rtl:tracking-normal">
            {typedLocale === "ur"
              ? "اپنے گھر کا درست حساب لگائیں"
              : "Want exact PKR numbers for your roof?"}
          </h3>
          <p className="text-sm text-muted-foreground">
            {typedLocale === "ur"
              ? "ہمارے کیلکولیٹر یا مفت انجینئرنگ کال سے فوری رہنمائی حاصل کریں۔"
              : "Try our sizing estimator or book a free 20-minute engineering call."}
          </p>
        </div>
        <ActionGroup layout="bar">
          <Button
            variant="outline"
            size="lg"
            fit="bar"
            render={<Link href="/calculator" />}
          >
            {typedLocale === "ur" ? "کیلکولیٹر" : "Calculator"}
          </Button>
          <CalBookingButton
            label={tCommon("bookConsultation")}
            size="lg"
            fit="bar"
          />
        </ActionGroup>
      </div>
    </article>
  )
}
