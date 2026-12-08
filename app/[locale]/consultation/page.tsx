import { MessageCircleIcon, PhoneIcon } from "lucide-react"
import { getTranslations, setRequestLocale } from "next-intl/server"

import {
  CalBookingButton,
  CalInlineEmbed,
} from "@/components/cal-booking-trigger"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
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
    title: typedLocale === "ur" ? "مفت سولر مشاورت بک کریں" : "Book Free Solar Consultation",
    description:
      typedLocale === "ur"
        ? "Cal.com پر اسمارٹ سن پاور کے انجینئر سے مفت سولر مشاورت شیڈول کریں۔"
        : "Schedule a free 20-minute solar engineering consultation on Cal.com for kW sizing, net metering, or an on-site roof survey in Pakistan.",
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
      : "Assalam-o-Alaikum SmartSunPower, I'd like a free solar consultation based on my electricity bill."
  )

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-8 sm:px-6 sm:py-12">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="flex flex-col gap-2">
          <h1 className="text-2xl font-bold tracking-tight sm:text-4xl">
            {t("title")}
          </h1>
          <p className="max-w-2xl text-sm text-muted-foreground sm:text-base">
            {t("subtitle")}
          </p>
        </div>
        <CalBookingButton label={t("modalCta")} variant="outline" size="lg" />
      </div>

      <CalInlineEmbed />

      <Card className="bg-muted/30">
        <CardHeader>
          <CardTitle>{t("fallbackTitle")}</CardTitle>
          <CardDescription>{t("fallbackDesc")}</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-3">
          <Button
            render={
              <a
                href={whatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
              />
            }
          >
            <MessageCircleIcon data-icon="inline-start" />
            {tCommon("whatsappUs")}
          </Button>
          <Button
            variant="outline"
            render={
              <a href={`tel:${SITE_CONFIG.phoneSales.replace(/\s+/g, "")}`} />
            }
          >
            <PhoneIcon data-icon="inline-start" />
            <span dir="ltr">{SITE_CONFIG.phoneSales}</span>
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
