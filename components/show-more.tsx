"use client"

import { RollingNumber } from "@kitlangton/rolling-number/react"
import { ChevronDownIcon } from "lucide-react"
import { useLocale, useTranslations } from "next-intl"
import * as React from "react"

import { Button } from "@/components/ui/button"
import { useFeedback } from "@/hooks/use-feedback"
import type { AppLocale } from "@/i18n/routing"

export function ShowMore({
  shown,
  total,
  unitEn,
  unitUr,
  onShowMore,
}: {
  shown: number
  total: number
  unitEn: string
  unitUr: string
  onShowMore: () => void
}) {
  const tCommon = useTranslations("common")
  const locale = useLocale() as AppLocale
  const feedback = useFeedback("tick")

  if (total <= 0) {
    return null
  }

  const hasMore = shown < total

  return (
    <div className="flex flex-col items-center gap-3 pt-2">
      <p className="inline-flex items-baseline gap-1 text-xs tabular-nums text-muted-foreground">
        {locale === "ur" ? (
          <>
            <span>{total}</span>
            <span>میں سے</span>
            <RollingNumber value={shown} duration={240} />
            <span>{unitUr}</span>
          </>
        ) : (
          <>
            <span>Showing</span>
            <RollingNumber value={shown} duration={240} />
            <span>of</span>
            <span>{total}</span>
            <span>{unitEn}</span>
          </>
        )}
      </p>

      {hasMore && (
        <Button
          type="button"
          variant="outline"
          size="lg"
          onClick={() => {
            feedback("tick")
            onShowMore()
          }}
        >
          {tCommon("showMore")}
          <ChevronDownIcon data-icon="inline-end" aria-hidden="true" />
        </Button>
      )}
    </div>
  )
}
