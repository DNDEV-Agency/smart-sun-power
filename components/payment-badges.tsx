import { BanknoteIcon, LandmarkIcon } from "lucide-react"

import type { AppLocale } from "@/i18n/routing"

export function PaymentBadges({ locale }: { locale: AppLocale }) {
  return (
    <div
      aria-label={
        locale === "ur" ? "ادائیگی کے طریقے" : "Accepted payment methods"
      }
      className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-current select-none"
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
    </div>
  )
}
