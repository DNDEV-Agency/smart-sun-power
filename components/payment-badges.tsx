import { BanknoteIcon, LandmarkIcon } from "lucide-react"

import type { AppLocale } from "@/i18n/routing"

export function PaymentBadges({ locale }: { locale: AppLocale }) {
  return (
    <div
      aria-label={
        locale === "ur" ? "ادائیگی کے طریقے" : "Accepted payment methods"
      }
      className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted-foreground select-none"
    >
      <span className="inline-flex items-center gap-1.5 font-medium">
        <BanknoteIcon className="size-3.5 shrink-0" aria-hidden="true" />
        <span>{locale === "ur" ? "کیش آن ڈیلیوری" : "Cash on Delivery"}</span>
      </span>

      <span className="inline-flex items-center gap-1.5 font-medium">
        <LandmarkIcon className="size-3.5 shrink-0" aria-hidden="true" />
        <span>{locale === "ur" ? "بینک ٹرانسفر (IBFT)" : "Bank IBFT"}</span>
      </span>

      <span translate="no" className="font-semibold tracking-tight">
        JazzCash
      </span>

      <span translate="no" className="font-semibold tracking-tight">
        EasyPaisa
      </span>

      <span
        translate="no"
        className="font-sans font-bold italic tracking-wider"
      >
        VISA
      </span>

      <span
        translate="no"
        className="inline-flex items-center gap-1.5 font-medium"
      >
        <svg
          viewBox="0 0 24 16"
          className="h-3.5 w-4.5 shrink-0"
          aria-hidden="true"
        >
          <circle cx="9" cy="8" r="6" fill="currentColor" fillOpacity="0.85" />
          <circle cx="15" cy="8" r="6" fill="currentColor" fillOpacity="0.4" />
        </svg>
        <span>Mastercard</span>
      </span>
    </div>
  )
}
