"use client"

import { ArrowRightIcon } from "lucide-react"
import { useLocale, useTranslations } from "next-intl"
import * as React from "react"

import { ProductImage } from "@/components/product-image"
import { SimplePagination } from "@/components/simple-pagination"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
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
  const visiblePosts = React.useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE
    return BLOG_POSTS.slice(start, start + PAGE_SIZE)
  }, [safePage])

  return (
    <div className="flex flex-col gap-10">
      <div className="grid gap-6 md:grid-cols-2">
        {visiblePosts.map((post) => (
          <Card key={post.slug} className="group flex flex-col overflow-hidden">
            <Link
              href={`/blog/${post.slug}`}
              className="relative block aspect-[16/9] w-full overflow-hidden bg-muted"
            >
              <ProductImage
                alt={getLocalized(post.title, locale)}
                kind="guide"
                className="size-full group-hover:bg-accent"
              />
            </Link>
            <CardHeader>
              <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
                <Badge variant="secondary">
                  {getLocalized(post.category, locale)}
                </Badge>
                <span className="tabular-nums">
                  {post.publishedAt} · {post.readTimeMin} {tCommon("minRead")}
                </span>
              </div>
              <CardTitle className="pt-1 leading-snug">
                <Link
                  href={`/blog/${post.slug}`}
                  className="underline-offset-4 hover:underline"
                >
                  {getLocalized(post.title, locale)}
                </Link>
              </CardTitle>
              <CardDescription className="leading-relaxed">
                {getLocalized(post.excerpt, locale)}
              </CardDescription>
            </CardHeader>
            <CardContent className="flex-1" />
            <CardFooter>
              <Button
                variant="outline"
                size="sm"
                render={<Link href={`/blog/${post.slug}`} />}
              >
                {tCommon("readMore")}
                <ArrowRightIcon
                  data-icon="inline-end"
                  className="rtl:rotate-180"
                  aria-hidden="true"
                />
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>

      <SimplePagination
        page={safePage}
        totalPages={totalPages}
        onPageChange={(next) => {
          setPage(next)
          window.scrollTo({ top: 0, behavior: "smooth" })
        }}
      />
    </div>
  )
}
