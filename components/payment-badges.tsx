import { BanknoteIcon, LandmarkIcon } from "lucide-react"

import type { AppLocale } from "@/i18n/routing"

export function PaymentBadges({ locale }: { locale: AppLocale }) {
  return (
    <div
      aria-label={
        locale === "ur" ? "ادائیگی کے طریقے" : "Accepted payment methods"
      }
      className="flex flex-wrap items-center gap-1.5"
    >
      <span className="inline-flex h-7 items-center gap-1.5 rounded-md border border-border bg-muted/40 px-2.5 text-[11px] font-medium text-foreground/90">
        <BanknoteIcon
          className="size-3.5 shrink-0 text-muted-foreground"
          aria-hidden="true"
        />
        <span>{locale === "ur" ? "کیش آن ڈیلیوری" : "Cash on Delivery"}</span>
      </span>

      <span className="inline-flex h-7 items-center gap-1.5 rounded-md border border-border bg-muted/40 px-2.5 text-[11px] font-medium text-foreground/90">
        <LandmarkIcon
          className="size-3.5 shrink-0 text-muted-foreground"
          aria-hidden="true"
        />
        <span>{locale === "ur" ? "بینک ٹرانسفر (IBFT)" : "Bank IBFT"}</span>
      </span>

      <span
        translate="no"
        className="inline-flex h-7 items-center rounded-md border border-border bg-muted/40 px-2.5 text-[11px] font-semibold tracking-tight text-foreground/90"
      >
        JazzCash
      </span>

      <span
        translate="no"
        className="inline-flex h-7 items-center rounded-md border border-border bg-muted/40 px-2.5 text-[11px] font-semibold tracking-tight text-foreground/90"
      >
        EasyPaisa
      </span>

      <span
        translate="no"
        className="inline-flex h-7 items-center rounded-md border border-border bg-muted/40 px-2.5 font-sans text-[11px] font-bold italic tracking-wider text-foreground/90"
      >
        VISA
      </span>

      <span
        translate="no"
        className="inline-flex h-7 items-center gap-1.5 rounded-md border border-border bg-muted/40 px-2.5 text-[11px] font-medium text-foreground/90"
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
