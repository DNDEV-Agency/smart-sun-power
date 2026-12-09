import { CheckIcon, StarIcon } from "lucide-react"

import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar"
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

export function ReviewCard({
  review,
  locale,
}: {
  review: CustomerReview
  locale: AppLocale
}) {
  const starCount = Math.round(review.rating)

  return (
    <article className="flex h-full flex-col justify-between gap-5">
      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between gap-2">
          <div
            className="flex items-center gap-0.5"
            aria-label={`${review.rating} out of 5 stars`}
          >
            {Array.from({ length: 5 }, (_, idx) => (
              <StarIcon
                key={idx}
                className={
                  idx < starCount
                    ? "size-3.5 fill-foreground text-foreground"
                    : "size-3.5 text-muted-foreground/35"
                }
                aria-hidden="true"
              />
            ))}
          </div>
          <time
            dateTime={review.date}
            className="text-xs tabular-nums text-muted-foreground"
          >
            {review.date}
          </time>
        </div>

        <p className="text-sm leading-relaxed text-foreground">
          “{getLocalized(review.quote, locale)}”
        </p>
      </div>

      <div className="flex items-center gap-3">
        <Avatar size="lg">
          <AvatarImage src={review.avatar} alt={review.customerName} />
          <AvatarFallback>{getInitials(review.customerName)}</AvatarFallback>
          {review.verified && (
            <AvatarBadge
              variant="verified"
              title={locale === "ur" ? "تصدیق شدہ صارف" : "Verified customer"}
              aria-label={
                locale === "ur" ? "تصدیق شدہ صارف" : "Verified customer"
              }
            >
              <CheckIcon strokeWidth={3} aria-hidden="true" />
            </AvatarBadge>
          )}
        </Avatar>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-medium text-foreground">
            {review.customerName}
          </p>
          <p className="truncate text-xs text-muted-foreground">
            {getLocalized(review.city, locale)} ·{" "}
            {getLocalized(review.systemInstalled, locale)}
          </p>
        </div>
      </div>
    </article>
  )
}
