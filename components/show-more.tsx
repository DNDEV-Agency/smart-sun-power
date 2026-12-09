"use client"

import { ChevronDownIcon } from "lucide-react"
import { useTranslations } from "next-intl"
import * as React from "react"

import { ActionGroup, Button } from "@/components/ui/button"
import { useFeedback } from "@/hooks/use-feedback"

export function ShowMore({
  shown,
  total,
  onShowMore,
}: {
  shown: number
  total: number
  onShowMore: () => void
}) {
  const tCommon = useTranslations("common")
  const feedback = useFeedback("tick")

  if (total <= 0 || shown >= total) {
    return null
  }

  return (
    <ActionGroup className="justify-center pt-2">
      <Button
        type="button"
        variant="outline"
        size="lg"
        fit="mobileFull"
        onClick={() => {
          feedback("tick")
          onShowMore()
        }}
      >
        {tCommon("showMore")}
        <ChevronDownIcon data-icon="inline-end" aria-hidden="true" />
      </Button>
    </ActionGroup>
  )
}
