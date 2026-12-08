"use client"

import { ArrowRightIcon } from "lucide-react"
import { useLocale, useTranslations } from "next-intl"
import * as React from "react"

import { ProductImage } from "@/components/product-image"
import { SimplePagination } from "@/components/simple-pagination"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { getLocalized } from "@/data/catalog"
import { BLOG_POSTS } from "@/data/content"
import { Link } from "@/i18n/navigation"
import type { AppLocale } from "@/i18n/routing"

const PAGE_SIZE = 4

export function BlogListClient() {
  const tCommon = useTranslations("common")
  const locale = useLocale() as AppLocale
  const [page, setPage] = React.useState(1)

  const totalPages = Math.max(1, Math.ceil(BLOG_POSTS.length / PAGE_SIZE))
  const safePage = Math.min(page, totalPages)
  const startIdx = (safePage - 1) * PAGE_SIZE
  const visiblePosts = React.useMemo(
    () => BLOG_POSTS.slice(startIdx, startIdx + PAGE_SIZE),
    [startIdx]
  )

  return (
    <div className="flex flex-col gap-12">
      <div className="grid gap-x-8 gap-y-12 md:grid-cols-2">
        {visiblePosts.map((post) => (
          <article
            key={post.slug}
            className="group relative flex flex-col gap-4"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted">
              <ProductImage
                alt={getLocalized(post.title, locale)}
                kind="guide"
                className="size-full group-hover:bg-accent"
              />
            </div>

            <div className="flex flex-1 flex-col gap-2">
              <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
                <Badge variant="secondary">
                  {getLocalized(post.category, locale)}
                </Badge>
                <span className="tabular-nums">
                  {post.publishedAt} · {post.readTimeMin} {tCommon("minRead")}
                </span>
              </div>

              <h2 className="text-lg font-semibold leading-snug tracking-tight text-foreground">
                <Link
                  href={`/blog/${post.slug}`}
                  className="underline-offset-4 after:absolute after:inset-0 group-hover:underline"
                >
                  {getLocalized(post.title, locale)}
                </Link>
              </h2>

              <p className="line-clamp-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                {getLocalized(post.excerpt, locale)}
              </p>

              <div className="pt-1">
                <Button
                  variant="outline"
                  size="sm"
                  render={<Link href={`/blog/${post.slug}`} />}
                  className="relative z-10"
                >
                  {tCommon("readMore")}
                  <ArrowRightIcon
                    data-icon="inline-end"
                    className="rtl:rotate-180"
                    aria-hidden="true"
                  />
                </Button>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="flex flex-col items-center gap-3">
        <SimplePagination
          page={safePage}
          totalPages={totalPages}
          onPageChange={(next) => {
            setPage(next)
            window.scrollTo({ top: 0, behavior: "smooth" })
          }}
        />
        <p className="text-xs tabular-nums text-muted-foreground">
          {locale === "ur"
            ? `${BLOG_POSTS.length} میں سے ${startIdx + 1}–${Math.min(startIdx + PAGE_SIZE, BLOG_POSTS.length)} گائیڈز`
            : `Showing ${startIdx + 1}–${Math.min(startIdx + PAGE_SIZE, BLOG_POSTS.length)} of ${BLOG_POSTS.length} guides`}
        </p>
      </div>
    </div>
  )
}
