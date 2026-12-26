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
import { ActionGroup, Button } from "@/components/ui/button"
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
    <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
        <h1 className="text-[34px] leading-[1.04] font-[450] tracking-[-0.045em] text-foreground sm:text-[44px] rtl:font-medium rtl:tracking-normal rtl:leading-[1.35]">
          {t("title")}
        </h1>
        <ActionGroup layout="bar">
          <Button
            size="lg"
            fit="bar"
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
            size="lg"
            fit="bar"
          />
        </ActionGroup>
      </div>

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
        <div className="min-w-0 lg:col-span-7">
          <ContactForm />
        </div>

        <div className="flex min-w-0 flex-col gap-10 lg:col-span-5 lg:border-s lg:border-border lg:ps-10">
          <section className="flex flex-col gap-4">
            <h2 className="text-lg font-[450] tracking-[-0.02em] text-foreground sm:text-xl rtl:font-medium rtl:tracking-normal">
              {typedLocale === "ur" ? "براہِ راست رابطہ" : "Direct Channels"}
            </h2>
            <div className="flex flex-col gap-3.5 text-[15px]">
              <a
                href={`tel:${SITE_CONFIG.phoneSales.replace(/\s+/g, "")}`}
                className="flex items-center justify-between gap-2 py-1 transition-opacity hover:opacity-75"
              >
                <span className="flex items-center gap-2.5 text-foreground">
                  <PhoneIcon
                    className="size-4 shrink-0 text-foreground"
                    aria-hidden="true"
                  />
                  <span>{typedLocale === "ur" ? "اسلام آباد" : "Islamabad"}</span>
                </span>
                <span dir="ltr" className="font-semibold tabular-nums text-foreground">
                  {SITE_CONFIG.phoneSales}
                </span>
              </a>

              <a
                href={`tel:${SITE_CONFIG.phoneKarachi.replace(/\s+/g, "")}`}
                className="flex items-center justify-between gap-2 py-1 transition-opacity hover:opacity-75"
              >
                <span className="flex items-center gap-2.5 text-foreground">
                  <PhoneIcon
                    className="size-4 shrink-0 text-foreground"
                    aria-hidden="true"
                  />
                  <span>{typedLocale === "ur" ? "کراچی" : "Karachi"}</span>
                </span>
                <span dir="ltr" className="font-semibold tabular-nums text-foreground">
                  {SITE_CONFIG.phoneKarachi}
                </span>
              </a>

              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="flex items-center justify-between gap-2 py-1 transition-opacity hover:opacity-75"
              >
                <span className="flex items-center gap-2.5 text-foreground">
                  <MailIcon
                    className="size-4 shrink-0 text-foreground"
                    aria-hidden="true"
                  />
                  <span>{typedLocale === "ur" ? "ای میل" : "Email"}</span>
                </span>
                <span className="font-semibold text-foreground">
                  {SITE_CONFIG.email}
                </span>
              </a>
            </div>
          </section>

          <section className="flex flex-col gap-4">
            <h2 className="text-lg font-[450] tracking-[-0.02em] text-foreground sm:text-xl rtl:font-medium rtl:tracking-normal">
              {t("officesTitle")}
            </h2>
            <div className="flex flex-col divide-y divide-border/70">
              {SITE_CONFIG.offices.map((office) => (
                <div
                  key={office.id}
                  className="flex flex-col gap-2.5 py-5 first:pt-0 last:pb-0"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-base font-medium text-foreground">
                      {typedLocale === "ur" ? office.cityUr : office.cityEn}
                    </h3>
                    <Button
                      size="sm"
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
                  <p className="flex items-start gap-2.5 text-sm leading-relaxed text-muted-foreground">
                    <MapPinIcon
                      className="mt-0.5 size-4 shrink-0 text-foreground"
                      aria-hidden="true"
                    />
                    <span>
                      {typedLocale === "ur"
                        ? office.addressUr
                        : office.addressEn}
                    </span>
                  </p>
                  <p className="flex items-center gap-2.5 text-sm text-muted-foreground">
                    <ClockIcon
                      className="size-4 shrink-0 text-foreground"
                      aria-hidden="true"
                    />
                    <span>
                      {typedLocale === "ur" ? office.hoursUr : office.hoursEn}
                    </span>
                  </p>
                  <a
                    href={`tel:${office.phone.replace(/\s+/g, "")}`}
                    className="inline-flex w-fit items-center gap-2.5 pt-0.5 text-sm font-semibold text-foreground underline-offset-4 hover:underline"
                  >
                    <PhoneIcon
                      className="size-4 shrink-0 text-foreground"
                      aria-hidden="true"
                    />
                    <span dir="ltr" className="tabular-nums">
                      {office.phone}
                    </span>
                  </a>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}
