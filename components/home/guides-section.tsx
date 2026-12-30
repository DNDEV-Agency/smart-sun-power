"use client"

import { ArrowRightIcon } from "lucide-react"
import Image from "next/image"
import { useLocale, useTranslations } from "next-intl"

import { useHomeVisualMode } from "@/components/home/visual-mode-provider"
import { getLocalized } from "@/data/catalog"
import { BLOG_POSTS } from "@/data/content"
import { Link } from "@/i18n/navigation"
import type { AppLocale } from "@/i18n/routing"

export function GuidesSection() {
  const t = useTranslations("home")
  const tCommon = useTranslations("common")
  const locale = useLocale() as AppLocale
  const { mode } = useHomeVisualMode()
  const featuredGuides = BLOG_POSTS.slice(0, 4)

  return (
    <section className="ssp-deferred-section w-full overflow-x-clip bg-background text-foreground">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-14 sm:px-6 sm:py-18 lg:px-8 lg:py-20">
        <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-end sm:justify-between">
          <h2 className="text-[30px] leading-[1.06] font-semibold tracking-[-0.04em] text-foreground sm:text-[38px] lg:text-[42px] rtl:font-[family-name:var(--font-urdu)] rtl:leading-[1.35] rtl:tracking-normal">
            {t("blogTitle")}
          </h2>

          <Link
            href="/blog"
            className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[var(--solar-ink)]/[0.06] px-4 text-sm font-semibold text-foreground transition-[transform,background-color] duration-150 ease-[var(--ease-out)] hover:bg-[var(--solar-ink)]/[0.11] active:scale-[0.97] sm:h-10 sm:w-auto"
          >
            <span>{tCommon("viewAll")}</span>
            <ArrowRightIcon
              className="size-4 rtl:rotate-180"
              aria-hidden="true"
            />
          </Link>
        </div>

        {/* Refined rounded editorial guide cards */}
        <div className="grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featuredGuides.map((post) => (
            <article
              key={post.slug}
              className="group relative flex h-full min-h-[300px] min-w-0 flex-col justify-between overflow-hidden rounded-2xl bg-[var(--solar-about-bg)] text-[var(--solar-ink)] transition-[transform,box-shadow] duration-200 ease-[var(--ease-out)] hover:-translate-y-1 hover:shadow-[0_18px_36px_-18px_rgb(28_20_16/0.14)] sm:min-h-[340px]"
            >
              {mode === "images" && (
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted">
                  <Image
                    src={post.image}
                    alt={getLocalized(post.title, locale)}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-300 ease-[var(--ease-out)] group-hover:scale-[1.04]"
                  />
                </div>
              )}

              <div className="flex flex-1 flex-col justify-between gap-10 p-6 sm:p-7">
                <div className="flex flex-col gap-3">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-semibold text-[var(--solar-ink)]/90">
                    <span>{getLocalized(post.category, locale)}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">
                      {post.readTimeMin} {tCommon("minRead")}
                    </span>
                  </div>

                  <h3 className="text-[21px] leading-[1.24] font-semibold tracking-[-0.025em] text-[var(--solar-ink)] sm:text-[22px] rtl:font-[family-name:var(--font-urdu)] rtl:leading-[1.4] rtl:tracking-normal">
                    <Link
                      href={`/blog/${post.slug}`}
                      className="underline-offset-4 after:absolute after:inset-0 group-hover:underline"
                    >
                      {getLocalized(post.title, locale)}
                    </Link>
                  </h3>
                </div>

                <div className="relative z-10">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[var(--solar-ink)]/[0.07] px-4.5 text-sm font-semibold text-foreground transition-[transform,background-color,color] duration-150 ease-[var(--ease-out)] group-hover:bg-[var(--solar-cta)] group-hover:text-white active:scale-[0.97] sm:h-10 sm:w-auto"
                  >
                    <span>{tCommon("readMore")}</span>
                    <ArrowRightIcon
                      className="size-4 rtl:rotate-180"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
