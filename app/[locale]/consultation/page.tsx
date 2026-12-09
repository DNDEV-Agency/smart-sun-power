import { PhoneIcon } from "lucide-react"
import { getTranslations, setRequestLocale } from "next-intl/server"

import { WhatsAppIcon } from "@/components/brand-icons"

import {
  CalBookingButton,
  CalInlineEmbed,
} from "@/components/cal-booking-trigger"
import { ActionGroup, Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import type { AppLocale } from "@/i18n/routing"
import { buildPageMetadata } from "@/lib/seo"
import { buildWhatsAppUrl, SITE_CONFIG } from "@/lib/site-config"

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  const typedLocale = locale as AppLocale
  return buildPageMetadata({
    title:
      typedLocale === "ur"
        ? "مفت سولر کال بک کریں"
        : "Book a Free Solar Consultation",
    description:
      typedLocale === "ur"
        ? "اسمارٹ سن پاور کے انجینئر سے مفت 20 منٹ کی سولر کال یا سائٹ سروے شیڈول کریں۔"
        : "Book a free 20-minute call with a SmartSunPower engineer for kW sizing, net metering advice, or an on-site roof survey in Pakistan.",
    path: "/consultation",
    locale: typedLocale,
  })
}

export default async function ConsultationPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  setRequestLocale(locale)
  const typedLocale = locale as AppLocale
  const t = await getTranslations("consultation")
  const tCommon = await getTranslations("common")

  const whatsAppHref = buildWhatsAppUrl(
    typedLocale === "ur"
      ? "السلام علیکم، میں اپنے بجلی بل کی بنیاد پر سولر مشاورت لینا چاہتا ہوں۔"
      : "Assalam-o-Alaikum SmartSunPower, I would like a free solar consultation based on my electricity bill."
  )

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
      <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
        <h1 className="text-[34px] leading-[1.04] font-[450] tracking-[-0.045em] text-foreground sm:text-[42px] rtl:font-medium rtl:tracking-normal rtl:leading-[1.35]">
          {t("title")}
        </h1>
        <ActionGroup className="sm:justify-end">
          <CalBookingButton
            label={t("modalCta")}
            variant="outline"
            size="lg"
            fit="mobileFull"
          />
        </ActionGroup>
      </div>

      <CalInlineEmbed />

      <Separator />

      <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
        <div className="flex max-w-xl flex-col gap-1.5">
          <h2 className="text-xl font-[450] tracking-[-0.025em] text-foreground rtl:font-medium rtl:tracking-normal">
            {t("fallbackTitle")}
          </h2>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {t("fallbackDesc")}
          </p>
        </div>
        <ActionGroup className="w-full sm:w-auto sm:justify-end">
          <Button
            size="lg"
            fit="adaptive"
            render={
              <a
                href={whatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
              />
            }
          >
            <WhatsAppIcon data-icon="inline-start" />
            {tCommon("whatsappUs")}
          </Button>
          <Button
            variant="outline"
            size="lg"
            fit="adaptive"
            render={
              <a href={`tel:${SITE_CONFIG.phoneSales.replace(/\s+/g, "")}`} />
            }
          >
            <PhoneIcon data-icon="inline-start" />
            <span dir="ltr">{SITE_CONFIG.phoneSales}</span>
          </Button>
        </ActionGroup>
      </div>
    </div>
  )
}
