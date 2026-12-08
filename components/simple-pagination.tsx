"use client"

import { useLocale } from "next-intl"
import * as React from "react"

import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"
import { useFeedback } from "@/hooks/use-feedback"
import type { AppLocale } from "@/i18n/routing"

export function SimplePagination({
  page,
  totalPages,
  onPageChange,
}: {
  page: number
  totalPages: number
  onPageChange: (nextPage: number) => void
}) {
  const locale = useLocale() as AppLocale
  const feedback = useFeedback("tick")

  if (totalPages <= 1) {
    return null
  }

  const go = (event: React.MouseEvent, next: number) => {
    event.preventDefault()
    if (next < 1 || next > totalPages || next === page) {
      return
    }
    feedback("tick")
    onPageChange(next)
  }

  return (
    <Pagination>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious
            href={`#page-${Math.max(1, page - 1)}`}
            text={locale === "ur" ? "پچھلا" : "Previous"}
            aria-disabled={page <= 1}
            tabIndex={page <= 1 ? -1 : undefined}
            className={page <= 1 ? "pointer-events-none opacity-50" : undefined}
            onClick={(e) => go(e, page - 1)}
          />
        </PaginationItem>

        {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((num) => (
          <PaginationItem key={num}>
            <PaginationLink
              href={`#page-${num}`}
              isActive={num === page}
              onClick={(e) => go(e, num)}
            >
              {num}
            </PaginationLink>
          </PaginationItem>
        ))}

        <PaginationItem>
          <PaginationNext
            href={`#page-${Math.min(totalPages, page + 1)}`}
            text={locale === "ur" ? "اگلا" : "Next"}
            aria-disabled={page >= totalPages}
            tabIndex={page >= totalPages ? -1 : undefined}
            className={
              page >= totalPages ? "pointer-events-none opacity-50" : undefined
            }
            onClick={(e) => go(e, page + 1)}
          />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  )
}
