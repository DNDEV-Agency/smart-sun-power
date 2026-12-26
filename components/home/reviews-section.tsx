import { ArrowRightIcon, BadgeCheckIcon, StarIcon } from "lucide-react"
import { getTranslations } from "next-intl/server"

import { GoogleColorIcon } from "@/components/brand-icons"
import { AnimatedStat } from "@/components/home/animated-stat"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { getLocalized } from "@/data/catalog"
import { REVIEWS } from "@/data/content"
import { Link } from "@/i18n/navigation"
import type { AppLocale } from "@/i18n/routing"

function getInitials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase()
}

function formatReviewDate(isoDate: string, locale: AppLocale) {
  const parsed = new Date(`${isoDate}T00:00:00Z`)
  if (Number.isNaN(parsed.getTime())) return isoDate
  return new Intl.DateTimeFormat(locale === "ur" ? "ur-PK" : "en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(parsed)
}

export async function ReviewsSection({ locale }: { locale: AppLocale }) {
  const tCommon = await getTranslations("common")
  const topReviews = REVIEWS.slice(0, 3)

  return (
    <section
      id="google-reviews"
      style={{ backgroundColor: "var(--solar-band-bg)" }}
      className="ssp-deferred-section w-full overflow-x-clip text-[var(--solar-ink)]"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-14 sm:px-6 sm:py-18 lg:px-8 lg:py-20">
        <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
          <h2 className="inline-flex flex-wrap items-center gap-3 text-[28px] leading-[1.06] font-semibold tracking-[-0.04em] text-[var(--solar-ink)] sm:text-[38px] lg:text-[42px] rtl:font-[family-name:var(--font-urdu)] rtl:leading-[1.35] rtl:tracking-normal">
            <GoogleColorIcon className="size-7 shrink-0 sm:size-8" />
            <span>
              <AnimatedStat value={5.0} decimals={1} duration={600} />{" "}
              {locale === "ur" ? "اسٹار گوگل ریویوز" : "star reviews on Google"}
            </span>
          </h2>

          <Link
            href="/reviews"
            className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full border-[1.5px] border-[var(--solar-ink)] bg-transparent px-4 text-sm font-semibold text-[var(--solar-ink)] transition-[transform,background-color,color] duration-150 ease-[var(--ease-out)] hover:bg-[var(--solar-ink)] hover:text-[var(--solar-band-bg)] active:scale-[0.97] sm:h-10 sm:w-auto"
          >
            <span>{tCommon("viewAll")}</span>
            <ArrowRightIcon
              className="size-4 rtl:rotate-180"
              aria-hidden="true"
            />
          </Link>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-5 md:grid-cols-3">
          {topReviews.map((review) => (
            <article
              key={review.id}
              className="ssp-floating-card flex h-full min-w-0 flex-col justify-between gap-6 p-6 sm:p-7"
            >
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between gap-2">
                  <div
                    className="flex items-center gap-0.5 text-[var(--solar-orange)]"
                    aria-label={`${review.rating} out of 5 stars`}
                  >
                    {Array.from({ length: 5 }, (_, i) => (
                      <StarIcon
                        key={i}
                        className="size-4 fill-current"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <time
                    dateTime={review.date}
                    className="text-xs font-semibold tabular-nums text-foreground/80"
                  >
                    {formatReviewDate(review.date, locale)}
                  </time>
                </div>

                <p className="text-[15px] leading-relaxed text-foreground">
                  “{getLocalized(review.quote, locale)}”
                </p>
              </div>

              <div className="flex items-center gap-3.5 border-t border-foreground pt-4">
                <div className="relative shrink-0">
                  <Avatar size="lg">
                    <AvatarImage src={review.avatar} alt={review.customerName} />
                    <AvatarFallback>
                      {getInitials(review.customerName)}
                    </AvatarFallback>
                  </Avatar>
                  <span
                    className="absolute -end-1 -bottom-1 flex size-5 items-center justify-center rounded-full border border-foreground bg-white"
                    aria-hidden="true"
                  >
                    <GoogleColorIcon className="size-3" />
                  </span>
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <p className="truncate text-sm font-semibold text-foreground">
                      {review.customerName}
                    </p>
                    {review.verified && (
                      <BadgeCheckIcon
                        className="size-4 shrink-0 text-[var(--solar-orange)]"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                  <p className="truncate text-xs font-medium text-foreground/75">
                    {getLocalized(review.city, locale)} ·{" "}
                    {getLocalized(review.systemInstalled, locale)}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
