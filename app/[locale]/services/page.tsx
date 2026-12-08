import { ArrowRightIcon } from "lucide-react"
import { getTranslations, setRequestLocale } from "next-intl/server"

import { WhatsAppIcon } from "@/components/brand-icons"
import { CalBookingButton } from "@/components/cal-booking-trigger"
import { ProductImage } from "@/components/product-image"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { getLocalized } from "@/data/catalog"
import { SERVICES } from "@/data/services"
import { Link } from "@/i18n/navigation"
import type { AppLocale } from "@/i18n/routing"
import { buildPageMetadata } from "@/lib/seo"
import { buildWhatsAppUrl, formatPkr } from "@/lib/site-config"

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
        ? "سولر انجینئرنگ سروسز"
        : "Solar Engineering Services",
    description:
      typedLocale === "ur"
        ? "انسٹالیشن، مشاورت، مینٹیننس، اپ گریڈنگ اور ڈس مینٹلنگ سروسز۔"
        : "Residential and commercial solar installation, consultation, maintenance, upgrading, and dismantling across Pakistan.",
    path: "/services",
    locale: typedLocale,
  })
}

export default async function ServicesPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  setRequestLocale(locale)
  const typedLocale = locale as AppLocale
  const t = await getTranslations("services")
  const tCommon = await getTranslations("common")

  const whatsAppHref = buildWhatsAppUrl(
    typedLocale === "ur"
      ? "السلام علیکم اسمارٹ سن پاور، مجھے سولر انجینئرنگ سروس کے لیے رابطہ کرنا ہے۔"
      : "Assalam-o-Alaikum Smart Sun Power, I need help with a solar service."
  )

  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            {t("title")}
          </h1>
          <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            {t("subtitle")}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <CalBookingButton label={tCommon("bookConsultation")} />
          <Button
            variant="outline"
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
        </div>
      </div>

      <Separator />

      <div className="grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map((service, idx) => (
          <article
            key={service.slug}
            className="group relative flex flex-col gap-4"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted">
              <ProductImage
                alt={getLocalized(service.title, typedLocale)}
                kind="service"
                toneIndex={idx % 3}
                className="size-full group-hover:bg-accent"
              />
            </div>

            <div className="flex flex-1 flex-col gap-2">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-medium tabular-nums text-foreground">
                  {service.startingPricePkr === 0
                    ? tCommon("free")
                    : `${tCommon("startingFrom")} ${formatPkr(service.startingPricePkr, typedLocale)}`}
                </span>
                <Badge variant="secondary">
                  {getLocalized(service.turnaround, typedLocale)}
                </Badge>
              </div>

              <h2 className="text-lg font-semibold leading-snug tracking-tight text-foreground">
                <Link
                  href={`/services/${service.slug}`}
                  className="underline-offset-4 after:absolute after:inset-0 group-hover:underline"
                >
                  {getLocalized(service.title, typedLocale)}
                </Link>
              </h2>

              <p className="flex-1 text-sm leading-relaxed text-muted-foreground">
                {getLocalized(service.summary, typedLocale)}
              </p>

              <div className="pt-1">
                <Button
                  variant="outline"
                  size="sm"
                  render={<Link href={`/services/${service.slug}`} />}
                  className="relative z-10"
                >
                  {tCommon("viewDetails")}
                  <ArrowRightIcon
                    data-icon="inline-end"
                    className="rtl:rotate-180"
                    aria-hidden="true"
                  />
                </Button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
