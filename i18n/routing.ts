import { defineRouting } from "next-intl/routing"

export const routing = defineRouting({
  locales: ["en", "ur"],
  defaultLocale: "en",
  localePrefix: "as-needed",
})

export type AppLocale = (typeof routing.locales)[number]

export function isRtlLocale(locale: string): boolean {
  return locale === "ur"
}
