import {
  ClockIcon,
  ExternalLinkIcon,
  MailIcon,
  MapPinIcon,
  MessageCircleIcon,
  PhoneIcon,
} from "lucide-react"
import { getTranslations, setRequestLocale } from "next-intl/server"

import { CalBookingButton } from "@/components/cal-booking-trigger"
import { ContactForm } from "@/components/contact-form"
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
    title: typedLocale === "ur" ? "اسمارٹ سن پاور سے رابطہ کریں" : "Contact SmartSunPower Pakistan",
    description:
      typedLocale === "ur"
        ? "اسلام آباد ہیڈ آفس، راولپنڈی اور لاہور ڈیسک کے پتے، فون نمبرز اور واٹس ایپ رابطہ۔"
        : "Visit SmartSunPower's Islamabad PWD Head Office or regional desks in Rawalpindi and Lahore. Call, WhatsApp, or send an inquiry.",
    path: "/contact",
    locale: typedLocale,
  })
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  setRequestLocale(locale)
  const typedLocale = locale as AppLocale
  const t = await getTranslations("contact")
  const tCommon = await getTranslations("common")

  const whatsAppHref = buildWhatsAppUrl(
    typedLocale === "ur"
      ? "السلام علیکم اسمارٹ سن پاور، مجھے رابطہ کرنا ہے۔"
      : "Assalam-o-Alaikum SmartSunPower, I have a solar inquiry."
  )

  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 py-8 sm:px-6 sm:py-12">
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-bold tracking-tight sm:text-4xl">
          {t("title")}
        </h1>
        <p className="max-w-2xl text-sm text-muted-foreground sm:text-base">
          {t("subtitle")}
        </p>
      </div>

      {/* Quick contact CTAs */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="gap-1 pb-2">
            <CardDescription className="flex items-center gap-1.5">
              <MessageCircleIcon className="size-4" />
              WhatsApp Sales
            </CardDescription>
            <CardTitle dir="ltr" className="w-fit font-mono text-base">
              {SITE_CONFIG.phoneSales}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Button
              size="sm"
              className="w-full"
              render={
                <a
                  href={whatsAppHref}
                  target="_blank"
                  rel="noopener noreferrer"
                />
              }
            >
              {tCommon("whatsappUs")}
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="gap-1 pb-2">
            <CardDescription className="flex items-center gap-1.5">
              <PhoneIcon className="size-4" />
              Technical Support
            </CardDescription>
            <CardTitle dir="ltr" className="w-fit font-mono text-base">
              {SITE_CONFIG.phoneSupport}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Button
              size="sm"
              variant="outline"
              className="w-full"
              render={
                <a
                  href={`tel:${SITE_CONFIG.phoneSupport.replace(/\s+/g, "")}`}
                />
              }
            >
              {tCommon("callNow")}
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="gap-1 pb-2">
            <CardDescription className="flex items-center gap-1.5">
              <MailIcon className="size-4" />
              Email
            </CardDescription>
            <CardTitle className="truncate font-mono text-sm">
              {SITE_CONFIG.email}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Button
              size="sm"
              variant="outline"
              className="w-full"
              render={<a href={`mailto:${SITE_CONFIG.email}`} />}
            >
              Email Us
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="gap-1 pb-2">
            <CardDescription>Cal.com Engineering Call</CardDescription>
            <CardTitle className="text-base">20-Min Free Survey</CardTitle>
          </CardHeader>
          <CardContent>
            <CalBookingButton
              label={tCommon("bookConsultation")}
              variant="outline"
              size="sm"
              className="w-full"
            />
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <ContactForm />
        </div>

        <div className="flex flex-col gap-4 lg:col-span-5">
          <h2 className="text-xl font-bold tracking-tight">
            {t("officesTitle")}
          </h2>
          {SITE_CONFIG.offices.map((office) => (
            <Card key={office.id}>
              <CardHeader className="gap-1.5">
                <CardTitle className="text-base">
                  {typedLocale === "ur" ? office.cityUr : office.cityEn}
                </CardTitle>
                <CardDescription className="flex items-start gap-2 text-xs leading-relaxed">
                  <MapPinIcon className="mt-0.5 size-3.5 shrink-0" />
                  <span>
                    {typedLocale === "ur" ? office.addressUr : office.addressEn}
                  </span>
                </CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-2 text-xs text-muted-foreground">
                <div className="flex items-center gap-2">
                  <ClockIcon className="size-3.5 shrink-0" />
                  <span>
                    {typedLocale === "ur" ? office.hoursUr : office.hoursEn}
                  </span>
                </div>
                <div className="flex items-center justify-between pt-1">
                  <a
                    href={`tel:${office.phone.replace(/\s+/g, "")}`}
                    dir="ltr"
                    className="font-mono font-medium text-foreground hover:underline"
                  >
                    {office.phone}
                  </a>
                  <Button
                    size="xs"
                    variant="ghost"
                    render={
                      <a
                        href={office.mapUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      />
                    }
                  >
                    {t("openMap")}
                    <ExternalLinkIcon data-icon="inline-end" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
