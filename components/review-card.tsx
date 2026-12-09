import { BadgeCheckIcon, StarIcon } from "lucide-react"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { getLocalized } from "@/data/catalog"
import type { CustomerReview } from "@/data/content"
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
  if (Number.isNaN(parsed.getTime())) {
    return isoDate
  }
  return new Intl.DateTimeFormat(locale === "ur" ? "ur-PK" : "en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(parsed)
}

export function ReviewCard({
  review,
  locale,
}: {
  review: CustomerReview
  locale: AppLocale
}) {
  const starCount = Math.round(review.rating)
  const formattedDate = formatReviewDate(review.date, locale)

  return (
    <article className="flex h-full min-w-0 flex-col justify-between gap-6">
      <div className="flex flex-col gap-3.5">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
          <div
            className="flex items-center gap-0.5"
            aria-label={`${review.rating} out of 5 stars`}
          >
            {Array.from({ length: 5 }, (_, idx) => (
              <StarIcon
                key={idx}
                className={
                  idx < starCount
                    ? "size-4 fill-foreground text-foreground"
                    : "size-4 text-muted-foreground/35"
                }
                aria-hidden="true"
              />
            ))}
          </div>
          <span className="text-muted-foreground/60" aria-hidden="true">
            ·
          </span>
          <time
            dateTime={review.date}
            className="text-xs font-medium tabular-nums text-muted-foreground"
          >
            {formattedDate}
          </time>
        </div>

        <p className="text-[15px] leading-relaxed text-foreground">
          “{getLocalized(review.quote, locale)}”
        </p>
      </div>

      <div className="flex items-center gap-3.5">
        <Avatar size="lg">
          <AvatarImage src={review.avatar} alt={review.customerName} />
          <AvatarFallback>{getInitials(review.customerName)}</AvatarFallback>
        </Avatar>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5">
            <p className="truncate text-[15px] font-semibold text-foreground">
              {review.customerName}
            </p>
            {review.verified && (
              <Tooltip toggleable>
                <TooltipTrigger
                  type="button"
                  aria-label={
                    locale === "ur" ? "تصدیق شدہ تنصیب" : "Verified installation"
                  }
                  className="inline-flex shrink-0 items-center justify-center rounded-full text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <BadgeCheckIcon className="size-4" aria-hidden="true" />
                </TooltipTrigger>
                <TooltipContent>
                  {locale === "ur" ? "تصدیق شدہ تنصیب" : "Verified installation"}
                </TooltipContent>
              </Tooltip>
            )}
          </div>
          <p className="truncate text-xs text-muted-foreground sm:text-sm">
            {getLocalized(review.city, locale)} ·{" "}
            {getLocalized(review.systemInstalled, locale)}
          </p>
        </div>
      </div>
    </article>
  )
}
