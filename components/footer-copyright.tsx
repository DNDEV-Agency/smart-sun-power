"use client"

import { useTranslations } from "next-intl"
import * as React from "react"

const subscribe = () => () => {}
const getClientYear = () => new Date().getFullYear()

export function FooterCopyright({ initialYear }: { initialYear: number }) {
  const t = useTranslations("footer")
  const year = React.useSyncExternalStore(
    subscribe,
    getClientYear,
    () => initialYear
  )

  return (
    <p className="text-xs font-semibold text-[var(--solar-ink)]">
      {t("copyright", { year })}
    </p>
  )
}
