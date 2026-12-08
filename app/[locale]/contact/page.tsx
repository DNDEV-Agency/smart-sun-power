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
        ? "اسمارٹ سن پاور سے رابطہ"
        : "Contact SmartSunPower Pakistan",
    description:
      typedLocale === "ur"
        ? "اسلام آباد پی ڈبلیو ڈی اور بحریہ ٹاؤن کراچی دفاتر کے پتے، فون نمبرز اور واٹس ایپ رابطہ۔"
        : "Visit SmartSunPower's Islamabad PWD or Bahria Town Karachi offices. Call, message on WhatsApp, or schedule a site survey.",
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
    <div className="mx-auto flex max-w-7xl flex-col gap-12 px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          {t("title")}
        </h1>
        <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          {t("subtitle")}
        </p>
      </div>

      <div className="grid gap-6 border-y py-8 sm:grid-cols-2 lg:grid-cols-4">
        <div className="flex flex-col gap-2">
          <span className="text-xs font-medium text-muted-foreground">
            {typedLocale === "ur" ? "اسلام آباد / واٹس ایپ" : "Islamabad & WhatsApp"}
          </span>
          <a
            href={`tel:${SITE_CONFIG.phoneSales.replace(/\s+/g, "")}`}
            dir="ltr"
            className="w-fit font-mono text-base font-semibold text-foreground hover:underline"
          >
            {SITE_CONFIG.phoneSales}
          </a>
          <Button
            size="sm"
            variant="outline"
            className="mt-1 w-fit"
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
        </div>

        <div className="flex flex-col gap-2">
          <span className="text-xs font-medium text-muted-foreground">
            {typedLocale === "ur" ? "کراچی آفس" : "Bahria Town Karachi"}
          </span>
          <a
            href={`tel:${SITE_CONFIG.phoneKarachi.replace(/\s+/g, "")}`}
            dir="ltr"
            className="w-fit font-mono text-base font-semibold text-foreground hover:underline"
          >
            {SITE_CONFIG.phoneKarachi}
          </a>
          <Button
            size="sm"
            variant="outline"
            className="mt-1 w-fit"
            render={
              <a href={`tel:${SITE_CONFIG.phoneKarachi.replace(/\s+/g, "")}`} />
            }
          >
            <PhoneIcon data-icon="inline-start" />
            {tCommon("callNow")}
          </Button>
        </div>

        <div className="flex flex-col gap-2">
          <span className="text-xs font-medium text-muted-foreground">
            {typedLocale === "ur" ? "ای میل" : "Email"}
          </span>
          <a
            href={`mailto:${SITE_CONFIG.email}`}
            className="w-fit font-mono text-sm font-semibold text-foreground hover:underline"
          >
            {SITE_CONFIG.email}
          </a>
          <Button
            size="sm"
            variant="outline"
            className="mt-1 w-fit"
            render={<a href={`mailto:${SITE_CONFIG.email}`} />}
          >
            <MailIcon data-icon="inline-start" />
            {typedLocale === "ur" ? "ای میل کریں" : "Email Desk"}
          </Button>
        </div>

        <div className="flex flex-col gap-2">
          <span className="text-xs font-medium text-muted-foreground">
            {typedLocale === "ur" ? "انجینئرنگ مشاورت" : "Engineering Call"}
          </span>
          <span className="text-base font-semibold text-foreground">
            {typedLocale === "ur" ? "مفت 20 منٹ کال / سروے" : "Free 20-Min Call"}
          </span>
          <CalBookingButton
            label={tCommon("bookConsultation")}
            variant="outline"
            size="sm"
            className="mt-1 w-fit"
          />
        </div>
      </div>

      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <ContactForm />
        </div>

        <div className="flex flex-col gap-6 lg:col-span-5">
          <h2 className="text-xl font-semibold tracking-tight">
            {t("officesTitle")}
          </h2>
          <div className="flex flex-col">
            {SITE_CONFIG.offices.map((office, index) => (
              <div key={office.id}>
                {index > 0 && <Separator />}
                <div className="flex flex-col gap-2 py-5">
                  <h3 className="text-base font-medium text-foreground">
                    {typedLocale === "ur" ? office.cityUr : office.cityEn}
                  </h3>
                  <p className="flex items-start gap-2 text-sm leading-relaxed text-muted-foreground">
                    <MapPinIcon className="mt-1 size-4 shrink-0" />
                    <span>
                      {typedLocale === "ur"
                        ? office.addressUr
                        : office.addressEn}
                    </span>
                  </p>
                  <p className="flex items-center gap-2 text-xs text-muted-foreground">
                    <ClockIcon className="size-3.5 shrink-0" />
                    <span>
                      {typedLocale === "ur" ? office.hoursUr : office.hoursEn}
                    </span>
                  </p>
                  <div className="flex items-center justify-between pt-1">
                    <a
                      href={`tel:${office.phone.replace(/\s+/g, "")}`}
                      dir="ltr"
                      className="font-mono text-sm font-medium text-foreground hover:underline"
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
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
