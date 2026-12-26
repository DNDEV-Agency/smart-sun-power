"use client"

import { ArrowRightIcon } from "lucide-react"
import { motion } from "motion/react"
import { useLocale, useTranslations } from "next-intl"
import * as React from "react"

import { ProductImage } from "@/components/product-image"
import { ShowMore } from "@/components/show-more"
import { ActionGroup, Button } from "@/components/ui/button"
import { getLocalized } from "@/data/catalog"
import { BLOG_POSTS } from "@/data/content"
import { Link } from "@/i18n/navigation"
import type { AppLocale } from "@/i18n/routing"

const PAGE_SIZE = 4

export function BlogListClient() {
  const tCommon = useTranslations("common")
  const locale = useLocale() as AppLocale
  const [visibleCount, setVisibleCount] = React.useState(PAGE_SIZE)
  const [batchStart, setBatchStart] = React.useState(0)

  const shownCount = Math.min(visibleCount, BLOG_POSTS.length)
  const visiblePosts = React.useMemo(
    () => BLOG_POSTS.slice(0, shownCount),
    [shownCount]
  )

  const handleShowMore = () => {
    setBatchStart(shownCount)
    setVisibleCount((prev) => Math.min(BLOG_POSTS.length, prev + PAGE_SIZE))
  }

  return (
    <div className="flex flex-col gap-12">
      <div className="grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2">
        {visiblePosts.map((post, idx) => {
          const isNewBatch = batchStart > 0 && idx >= batchStart
          return (
            <motion.article
              key={post.slug}
              initial={isNewBatch ? { opacity: 0, y: 12 } : false}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.22,
                ease: [0.23, 1, 0.32, 1],
                delay: isNewBatch ? Math.min(idx - batchStart, 4) * 0.04 : 0,
              }}
              className="group relative flex flex-col gap-4"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted">
                <ProductImage
                  src={post.image}
                  alt={getLocalized(post.title, locale)}
                  kind="guide"
                  fit="cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="size-full"
                  imageClassName="group-hover:scale-[1.02]"
                />
              </div>

              <div className="flex flex-1 flex-col gap-2">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-muted-foreground">
                  <span className="font-medium text-foreground">
                    {getLocalized(post.category, locale)}
                  </span>
                  <span aria-hidden="true">·</span>
                  <time dateTime={post.publishedAt} className="tabular-nums">
                    {post.publishedAt}
                  </time>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">
                    {post.readTimeMin} {tCommon("minRead")}
                  </span>
                </div>

                <h2 className="text-xl font-[450] leading-snug tracking-[-0.025em] text-foreground rtl:font-medium rtl:tracking-normal rtl:leading-[1.4]">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="underline-offset-4 after:absolute after:inset-0 group-hover:underline"
                  >
                    {getLocalized(post.title, locale)}
                  </Link>
                </h2>

                <p className="line-clamp-2 flex-1 text-[15px] leading-relaxed text-muted-foreground">
                  {getLocalized(post.excerpt, locale)}
                </p>

                <ActionGroup className="relative z-10 pt-2">
                  <Button
                    variant="outline"
                    size="default"
                    fit="mobileFull"
                    render={<Link href={`/blog/${post.slug}`} />}
                  >
                    {tCommon("readMore")}
                    <ArrowRightIcon
                      data-icon="inline-end"
                      className="rtl:rotate-180"
                      aria-hidden="true"
                    />
                  </Button>
                </ActionGroup>
              </div>
            </motion.article>
          )
        })}
      </div>

      <ShowMore
        shown={shownCount}
        total={BLOG_POSTS.length}
        onShowMore={handleShowMore}
      />
    </div>
  )
}
