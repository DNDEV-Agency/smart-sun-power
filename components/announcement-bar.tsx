"use client"

import { ArrowRightIcon, XIcon } from "lucide-react"
import { useLocale } from "next-intl"
import * as React from "react"

import { Button } from "@/components/ui/button"
import { useFeedback } from "@/hooks/use-feedback"
import { Link } from "@/i18n/navigation"
import type { AppLocale } from "@/i18n/routing"

const DISMISS_KEY = "smart-sun-power:offer-bar-dismissed"
const DISMISS_EVENT = "smart-sun-power:offer-bar-change"

function subscribeDismiss(callback: () => void) {
  window.addEventListener("storage", callback)
  window.addEventListener(DISMISS_EVENT, callback)
  return () => {
    window.removeEventListener("storage", callback)
    window.removeEventListener(DISMISS_EVENT, callback)
  }
}

function getDismissSnapshot() {
  try {
    return window.sessionStorage.getItem(DISMISS_KEY) === "true"
  } catch {
    return false
  }
}

export function AnnouncementBar() {
  const locale = useLocale() as AppLocale
  const feedback = useFeedback("click")
  const dismissed = React.useSyncExternalStore(
    subscribeDismiss,
    getDismissSnapshot,
    () => false
  )

  if (dismissed) {
    return null
  }

  const handleDismiss = () => {
    feedback("toggle")
    try {
      window.sessionStorage.setItem(DISMISS_KEY, "true")
      window.dispatchEvent(new Event(DISMISS_EVENT))
    } catch {
      // Ignore storage errors.
    }
  }

  return (
    <div
      role="region"
      aria-label={locale === "ur" ? "خصوصی آفر" : "Current offer"}
      className="w-full border-b bg-primary text-primary-foreground"
    >
      <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-2 text-xs leading-snug sm:px-6 lg:px-8">
        <div className="flex min-w-0 flex-1 flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-center sm:justify-start sm:text-start">
          <p className="text-pretty font-normal">
            {locale === "ur"
              ? "کوڈ SOLAR5 سے مکمل سولر پیکجز پر 5% رعایت · 2 لاکھ سے زائد پر مفت ڈیلیوری"
              : "Use code SOLAR5 for 5% off solar packages · Free insured delivery over PKR 200,000"}
          </p>
          <Link
            href="/shop/packages"
            className="inline-flex shrink-0 items-center gap-1 font-medium underline underline-offset-4 transition-opacity hover:opacity-80"
          >
            <span>{locale === "ur" ? "پیکجز دیکھیں" : "Shop Packages"}</span>
            <ArrowRightIcon
              className="size-3 rtl:rotate-180"
              aria-hidden="true"
            />
          </Link>
        </div>

        <Button
          type="button"
          variant="ghost"
          size="icon-xs"
          aria-label={locale === "ur" ? "آفر بار بند کریں" : "Dismiss offer bar"}
          onClick={handleDismiss}
          className="shrink-0 text-primary-foreground/80 hover:bg-primary-foreground/15 hover:text-primary-foreground"
        >
          <XIcon aria-hidden="true" />
        </Button>
      </div>
    </div>
  )
}
