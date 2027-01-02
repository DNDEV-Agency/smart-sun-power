"use client"

import { ArrowRightIcon, XIcon } from "lucide-react"
import { useLocale } from "next-intl"
import * as React from "react"

import { Button } from "@/components/ui/button"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { useFeedback } from "@/hooks/use-feedback"
import { Link } from "@/i18n/navigation"
import type { AppLocale } from "@/i18n/routing"

import { useStorefront } from "@/components/storefront-provider"
import type { StoreAnnouncement } from "@/lib/storefront/types"

const DISMISS_KEY = "smart-sun-power:offer-bar-dismissed"
const DISMISS_EVENT = "smart-sun-power:offer-bar-change"

function hashAnnouncement(text: string, href: string): string {
  const input = `${text}|${href}`
  let hash = 0
  for (let i = 0; i < input.length; i += 1) {
    hash = (hash * 31 + input.charCodeAt(i)) | 0
  }
  return `v1:${Math.abs(hash).toString(36)}`
}

function subscribeDismiss(callback: () => void) {
  window.addEventListener("storage", callback)
  window.addEventListener(DISMISS_EVENT, callback)
  return () => {
    window.removeEventListener("storage", callback)
    window.removeEventListener(DISMISS_EVENT, callback)
  }
}

export function AnnouncementBar({
  announcement: announcementProp,
}: {
  announcement?: StoreAnnouncement
} = {}) {
  const { storeConfig } = useStorefront()
  const announcement = announcementProp ?? storeConfig.announcement
  const locale = useLocale() as AppLocale
  const feedback = useFeedback("click")
  const defaultOfferText =
    locale === "ur"
      ? "کوڈ SOLAR5 سے مکمل سولر پیکجز پر 5% رعایت · 2 لاکھ سے زائد پر مفت ڈیلیوری"
      : "Use code SOLAR5 for 5% off solar packages · Free insured delivery over PKR 200,000"
  const offerText =
    (locale === "ur" ? announcement?.text.ur : announcement?.text.en) ||
    defaultOfferText
  const offerHref = announcement?.href || "/shop/packages"
  const dismissToken = React.useMemo(
    () => hashAnnouncement(offerText, offerHref),
    [offerText, offerHref]
  )
  const isEnabled = announcement?.enabled !== false

  const dismissedRaw = React.useSyncExternalStore(
    subscribeDismiss,
    () => {
      try {
        return window.sessionStorage.getItem(DISMISS_KEY)
      } catch {
        return null
      }
    },
    () => null
  )

  if (!isEnabled || dismissedRaw === dismissToken || dismissedRaw === "true") {
    return null
  }

  const handleDismiss = () => {
    feedback("toggle")
    try {
      window.sessionStorage.setItem(DISMISS_KEY, dismissToken)
      window.dispatchEvent(new Event(DISMISS_EVENT))
    } catch {
      // Ignore storage errors.
    }
  }

  const ctaText = locale === "ur" ? "پیکجز دیکھیں" : "Shop Packages"

  const renderItem = (isDuplicate: boolean, key: string) => (
    <div
      key={key}
      aria-hidden={isDuplicate || undefined}
      className={
        isDuplicate
          ? "ssp-marquee-duplicate inline-flex shrink-0 items-center gap-2.5 pe-10 whitespace-nowrap"
          : "inline-flex shrink-0 items-center gap-2.5 pe-10 whitespace-nowrap"
      }
    >
      <span className="whitespace-nowrap font-normal">{offerText}</span>
      <Link
        href={offerHref}
        tabIndex={isDuplicate ? -1 : undefined}
        className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap font-medium underline underline-offset-4 transition-opacity hover:opacity-80"
      >
        <span>{ctaText}</span>
        <ArrowRightIcon
          className="size-3 rtl:rotate-180"
          aria-hidden="true"
        />
      </Link>
      <span
        className="ssp-marquee-duplicate text-primary-foreground/45"
        aria-hidden="true"
      >
        ·
      </span>
    </div>
  )

  return (
    <div
      role="region"
      aria-label={locale === "ur" ? "خصوصی آفر" : "Current offer"}
      className="ssp-marquee relative w-full overflow-hidden border-b border-black/10 bg-primary text-primary-foreground"
    >
      <div className="mx-auto flex h-9 max-w-7xl items-center gap-2 px-3 text-xs leading-none sm:px-6 lg:px-8">
        <div className="ssp-marquee-viewport min-w-0 flex-1 overflow-hidden">
          <div className="ssp-marquee-track items-center">
            <div className="flex shrink-0 items-center">
              {renderItem(false, "a-0")}
              {renderItem(true, "a-1")}
              {renderItem(true, "a-2")}
            </div>
            <div
              aria-hidden="true"
              className="ssp-marquee-duplicate flex shrink-0 items-center"
            >
              {renderItem(true, "b-0")}
              {renderItem(true, "b-1")}
              {renderItem(true, "b-2")}
            </div>
          </div>
        </div>

        <Tooltip>
          <TooltipTrigger
            render={
              <Button
                type="button"
                variant="ghost-inverse"
                size="icon-xs"
                aria-label={
                  locale === "ur" ? "آفر بار بند کریں" : "Dismiss offer bar"
                }
                onClick={handleDismiss}
                className="shrink-0"
              />
            }
          >
            <XIcon aria-hidden="true" />
          </TooltipTrigger>
          <TooltipContent side="bottom">
            {locale === "ur" ? "بند کریں" : "Dismiss"}
          </TooltipContent>
        </Tooltip>
      </div>
    </div>
  )
}
