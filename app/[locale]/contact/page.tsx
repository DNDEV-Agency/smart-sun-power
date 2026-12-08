import {
  ClockIcon,
  ExternalLinkIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
} from "lucide-react"
import { getTranslations, setRequestLocale } from "next-intl/server"

import { WhatsAppIcon } from "@/components/brand-icons"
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
        : "Contact Smart Sun Power Pakistan",
    description:
      typedLocale === "ur"
        ? "اسلام آباد پی ڈبلیو ڈی اور بحریہ ٹاؤن کراچی دفاتر کے پتے، فون نمبرز اور واٹس ایپ رابطہ۔"
        : "Visit Smart Sun Power's Islamabad PWD or Bahria Town Karachi offices. Call, message on WhatsApp, or schedule a site survey.",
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
      : "Assalam-o-Alaikum Smart Sun Power, I have a solar inquiry."
  )

  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      <div className="flex flex-col justify-between gap-4 border-b border-border pb-6 sm:flex-row sm:items-end">
        <div className="flex flex-col gap-1.5">
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            {t("title")}
          </h1>
          <p className="max-w-xl text-sm text-muted-foreground">
            {t("subtitle")}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <Button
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
          <CalBookingButton
            label={tCommon("bookConsultation")}
            variant="outline"
          />
        </div>
      </div>

      <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-7">
          <ContactForm />
        </div>

        <div className="flex flex-col gap-8 border-t border-border pt-8 lg:col-span-5 lg:border-s lg:border-t-0 lg:ps-10 lg:pt-0">
          <section className="flex flex-col gap-3">
            <h2 className="text-base font-semibold tracking-tight">
              {typedLocale === "ur" ? "براہِ راست رابطہ" : "Direct Channels"}
            </h2>
            <div className="divide-y divide-border border-y border-border text-sm">
              <a
                href={`tel:${SITE_CONFIG.phoneSales.replace(/\s+/g, "")}`}
                className="flex items-center justify-between gap-2 py-3 transition-colors hover:text-foreground"
              >
                <span className="flex items-center gap-2 text-muted-foreground">
                  <PhoneIcon className="size-4" aria-hidden="true" />
                  <span>{typedLocale === "ur" ? "اسلام آباد" : "Islamabad"}</span>
                </span>
                <span dir="ltr" className="font-medium tabular-nums">
                  {SITE_CONFIG.phoneSales}
                </span>
              </a>

              <a
                href={`tel:${SITE_CONFIG.phoneKarachi.replace(/\s+/g, "")}`}
                className="flex items-center justify-between gap-2 py-3 transition-colors hover:text-foreground"
              >
                <span className="flex items-center gap-2 text-muted-foreground">
                  <PhoneIcon className="size-4" aria-hidden="true" />
                  <span>{typedLocale === "ur" ? "کراچی" : "Karachi"}</span>
                </span>
                <span dir="ltr" className="font-medium tabular-nums">
                  {SITE_CONFIG.phoneKarachi}
                </span>
              </a>

              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="flex items-center justify-between gap-2 py-3 transition-colors hover:text-foreground"
              >
                <span className="flex items-center gap-2 text-muted-foreground">
                  <MailIcon className="size-4" aria-hidden="true" />
                  <span>{typedLocale === "ur" ? "ای میل" : "Email"}</span>
                </span>
                <span className="font-medium">{SITE_CONFIG.email}</span>
              </a>
            </div>
          </section>

          <section className="flex flex-col gap-3">
            <h2 className="text-base font-semibold tracking-tight">
              {t("officesTitle")}
            </h2>
            <div className="flex flex-col">
              {SITE_CONFIG.offices.map((office, index) => (
                <div key={office.id}>
                  {index > 0 && <Separator className="my-4" />}
                  <div className="flex flex-col gap-1.5">
                    <h3 className="text-sm font-medium text-foreground">
                      {typedLocale === "ur" ? office.cityUr : office.cityEn}
                    </h3>
                    <p className="flex items-start gap-2 text-xs leading-relaxed text-muted-foreground">
                      <MapPinIcon
                        className="mt-0.5 size-3.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>
                        {typedLocale === "ur"
                          ? office.addressUr
                          : office.addressEn}
                      </span>
                    </p>
                    <p className="flex items-center gap-2 text-xs text-muted-foreground">
                      <ClockIcon
                        className="size-3.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>
                        {typedLocale === "ur"
                          ? office.hoursUr
                          : office.hoursEn}
                      </span>
                    </p>
                    <div className="flex items-center justify-between pt-1.5">
                      <a
                        href={`tel:${office.phone.replace(/\s+/g, "")}`}
                        dir="ltr"
                        className="text-xs font-medium tabular-nums text-foreground hover:underline"
                      >
                        {office.phone}
                      </a>
                      <Button
                        size="xs"
                        variant="outline"
                        render={
                          <a
                            href={office.mapUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                          />
                        }
                      >
                        {t("openMap")}
                        <ExternalLinkIcon
                          data-icon="inline-end"
                          aria-hidden="true"
                        />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}
