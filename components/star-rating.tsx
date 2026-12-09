"use client"

import { StarIcon } from "lucide-react"
import * as React from "react"

import { useFeedback } from "@/hooks/use-feedback"
import type { AppLocale } from "@/i18n/routing"
import { cn } from "@/lib/utils"

const SIZE_CLASSES = {
  xs: "size-3",
  sm: "size-3.5",
  md: "size-4",
  lg: "size-5",
} as const

export function StarRating({
  value,
  size = "sm",
  className,
  ariaLabel,
}: {
  value: number
  size?: keyof typeof SIZE_CLASSES
  className?: string
  ariaLabel?: string
}) {
  const clamped = Math.max(0, Math.min(5, value))
  const filledCount = Math.round(clamped)
  const sizeClass = SIZE_CLASSES[size]

  return (
    <div
      className={cn("inline-flex items-center gap-0.5", className)}
      aria-label={ariaLabel ?? `${clamped.toFixed(1)} out of 5 stars`}
      role="img"
    >
      {Array.from({ length: 5 }, (_, idx) => (
        <StarIcon
          key={idx}
          className={cn(
            sizeClass,
            idx < filledCount
              ? "fill-foreground text-foreground"
              : "text-muted-foreground/30"
          )}
          aria-hidden="true"
        />
      ))}
    </div>
  )
}

const RATING_LABELS: Record<number, { en: string; ur: string }> = {
  1: { en: "Poor", ur: "ناقص" },
  2: { en: "Fair", ur: "معمولی" },
  3: { en: "Good", ur: "اچھا" },
  4: { en: "Very Good", ur: "بہت اچھا" },
  5: { en: "Excellent", ur: "شاندار" },
}

export function StarRatingInput({
  value,
  onChange,
  locale = "en",
  id,
}: {
  value: 1 | 2 | 3 | 4 | 5
  onChange: (next: 1 | 2 | 3 | 4 | 5) => void
  locale?: AppLocale
  id?: string
}) {
  const [hovered, setHovered] = React.useState<number | null>(null)
  const feedback = useFeedback("tick")
  const activeRating = hovered ?? value
  const label = RATING_LABELS[activeRating]?.[locale] ?? ""

  return (
    <div id={id} className="flex flex-wrap items-center gap-3">
      <div
        role="radiogroup"
        aria-label={locale === "ur" ? "اسٹار ریٹنگ منتخب کریں" : "Select star rating"}
        className="inline-flex items-center gap-1"
        onMouseLeave={() => setHovered(null)}
      >
        {([1, 2, 3, 4, 5] as const).map((star) => {
          const isFilled = star <= activeRating
          return (
            <button
              key={star}
              type="button"
              role="radio"
              aria-checked={value === star}
              aria-label={
                locale === "ur"
                  ? `${star} اسٹار — ${RATING_LABELS[star].ur}`
                  : `${star} star${star > 1 ? "s" : ""} — ${RATING_LABELS[star].en}`
              }
              onMouseEnter={() => setHovered(star)}
              onClick={() => {
                feedback("tick")
                onChange(star)
              }}
              className="inline-flex size-10 items-center justify-center rounded-xl transition-transform duration-150 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-95"
            >
              <StarIcon
                className={cn(
                  "size-6 transition-colors",
                  isFilled
                    ? "fill-foreground text-foreground"
                    : "text-muted-foreground/35 hover:text-foreground/60"
                )}
                aria-hidden="true"
              />
            </button>
          )
        })}
      </div>
      <span className="text-sm font-medium text-foreground">
        {activeRating}/5 · {label}
      </span>
    </div>
  )
}
