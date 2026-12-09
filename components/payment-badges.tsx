import { BanknoteIcon, LandmarkIcon } from "lucide-react"

import type { AppLocale } from "@/i18n/routing"

export function PaymentBadges({ locale }: { locale: AppLocale }) {
  return (
    <div
      aria-label={locale === "ur" ? "ادائیگی کے طریقے" : "Accepted payment methods"}
      className="flex flex-wrap items-center gap-2"
    >
      <span className="inline-flex h-8 items-center gap-1.5 rounded-full border border-foreground/20 bg-background px-3 text-xs font-semibold text-foreground">
        <BanknoteIcon className="size-3.5 shrink-0 text-foreground" aria-hidden="true" />
        <span>{locale === "ur" ? "کیش آن ڈیلیوری" : "Cash on Delivery"}</span>
      </span>

      <span className="inline-flex h-8 items-center gap-1.5 rounded-full border border-foreground/20 bg-background px-3 text-xs font-semibold text-foreground">
        <LandmarkIcon className="size-3.5 shrink-0 text-foreground" aria-hidden="true" />
        <span>{locale === "ur" ? "بینک ٹرانسفر (IBFT)" : "Bank IBFT"}</span>
      </span>

      <span
        translate="no"
        className="inline-flex h-8 items-center rounded-full border border-foreground/20 bg-background px-3 text-xs font-bold tracking-tight text-foreground"
      >
        JazzCash
      </span>

      <span
        translate="no"
        className="inline-flex h-8 items-center rounded-full border border-foreground/20 bg-background px-3 text-xs font-bold tracking-tight text-foreground"
      >
        EasyPaisa
      </span>

      <span
        translate="no"
        className="inline-flex h-8 items-center rounded-full border border-foreground/20 bg-background px-3 font-sans text-xs font-extrabold italic tracking-wider text-foreground"
      >
        VISA
      </span>

      <span
        translate="no"
        className="inline-flex h-8 items-center gap-1.5 rounded-full border border-foreground/20 bg-background px-3 text-xs font-semibold text-foreground"
      >
        <svg
          viewBox="0 0 24 16"
          className="h-3.5 w-5 shrink-0"
          aria-hidden="true"
        >
          <circle cx="9" cy="8" r="6" fill="currentColor" fillOpacity="0.9" />
          <circle cx="15" cy="8" r="6" fill="currentColor" fillOpacity="0.45" />
        </svg>
        <span>Mastercard</span>
      </span>
    </div>
  )
}
