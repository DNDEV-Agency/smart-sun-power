import { BadgeCheckIcon, StarIcon } from "lucide-react"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card, CardContent } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { getLocalized } from "@/data/catalog"
import type { CustomerReview } from "@/data/content"
import type { AppLocale } from "@/i18n/routing"
import { formatPkr } from "@/lib/site-config"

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
  beforeLabel,
  afterLabel,
  creditLabel,
}: {
  review: CustomerReview
  locale: AppLocale
  beforeLabel: string
  afterLabel: string
  creditLabel: string
}) {
  const starCount = Math.round(review.rating)

  return (
    <Card className="h-full">
      <CardContent className="flex h-full flex-col justify-between gap-5">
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
                      : "size-3.5 text-muted-foreground/40"
                  }
                  aria-hidden="true"
                />
              ))}
            </div>
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              {review.verified && (
                <BadgeCheckIcon
                  className="size-3.5 text-foreground"
                  aria-label="Verified customer"
                />
              )}
              <time dateTime={review.date} className="tabular-nums">
                {review.date}
              </time>
            </div>
          </div>

          <p className="text-sm leading-relaxed text-foreground">
            “{getLocalized(review.quote, locale)}”
          </p>
        </div>

        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between gap-3 rounded-lg bg-muted/60 px-3 py-2 text-xs tabular-nums">
            <span className="text-muted-foreground">
              {beforeLabel}:{" "}
              <span className="line-through">
                {formatPkr(review.beforeBillPkr, locale)}
              </span>
            </span>
            <span className="font-semibold text-foreground">
              {afterLabel}:{" "}
              {review.afterBillPkr < 0
                ? `${formatPkr(Math.abs(review.afterBillPkr), locale)} ${creditLabel}`
                : formatPkr(review.afterBillPkr, locale)}
            </span>
          </div>

          <Separator />

          <div className="flex items-center gap-3">
            <Avatar className="size-9">
              <AvatarImage src={review.avatar} alt={review.customerName} />
              <AvatarFallback>{getInitials(review.customerName)}</AvatarFallback>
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
        </div>
      </CardContent>
    </Card>
  )
}
