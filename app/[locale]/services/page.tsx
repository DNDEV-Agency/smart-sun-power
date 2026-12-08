import { ArrowRightIcon } from "lucide-react"
import { getTranslations, setRequestLocale } from "next-intl/server"

import { CalBookingButton } from "@/components/cal-booking-trigger"
import { ProductImage } from "@/components/product-image"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { getLocalized } from "@/data/catalog"
import { SERVICES } from "@/data/services"
import { Link } from "@/i18n/navigation"
import type { AppLocale } from "@/i18n/routing"
import { buildPageMetadata } from "@/lib/seo"
import { formatPkr } from "@/lib/site-config"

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

  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-12 px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
      <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            {t("title")}
          </h1>
          <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            {t("subtitle")}
          </p>
        </div>
        <CalBookingButton label={tCommon("bookConsultation")} size="lg" />
      </div>

      <Separator />

      <div className="grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map((service) => (
          <article key={service.slug} className="group flex flex-col gap-4">
            <Link
              href={`/services/${service.slug}`}
              className="relative block aspect-[16/10] w-full overflow-hidden rounded-2xl bg-secondary"
            >
              <ProductImage
                src={service.image}
                alt={getLocalized(service.title, typedLocale)}
                sizes="(max-width: 768px) 100vw, 33vw"
                className="size-full"
                imageClassName="transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </Link>

            <div className="flex flex-1 flex-col gap-2">
              <p className="text-xs text-muted-foreground">
                {getLocalized(service.turnaround, typedLocale)}
              </p>
              <h2 className="text-lg font-medium leading-snug text-foreground">
                <Link
                  href={`/services/${service.slug}`}
                  className="underline-offset-4 hover:underline"
                >
                  {getLocalized(service.title, typedLocale)}
                </Link>
              </h2>
              <p className="flex-1 text-sm leading-relaxed text-muted-foreground">
                {getLocalized(service.summary, typedLocale)}
              </p>
            </div>

            <div className="flex items-center justify-between border-t pt-4">
              <span className="font-mono text-sm font-medium tabular-nums text-foreground">
                {service.startingPricePkr === 0
                  ? tCommon("free")
                  : `${tCommon("startingFrom")} ${formatPkr(service.startingPricePkr, typedLocale)}`}
              </span>
              <Button
                size="sm"
                variant="ghost"
                render={<Link href={`/services/${service.slug}`} />}
              >
                {tCommon("viewDetails")}
                <ArrowRightIcon
                  data-icon="inline-end"
                  className="rtl:rotate-180"
                />
              </Button>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
