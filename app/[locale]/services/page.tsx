import {
  ArrowRightIcon,
  CalendarIcon,
  ClockIcon,
  PackageIcon,
  ShieldCheckIcon,
  TrendingUpIcon,
  WrenchIcon,
} from "lucide-react"
import { getTranslations, setRequestLocale } from "next-intl/server"

import { CalBookingButton } from "@/components/cal-booking-trigger"
import { ProductImage } from "@/components/product-image"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { getLocalized } from "@/data/catalog"
import { SERVICES } from "@/data/services"
import { Link } from "@/i18n/navigation"
import type { AppLocale } from "@/i18n/routing"
import { buildPageMetadata } from "@/lib/seo"
import { formatPkr } from "@/lib/site-config"

const ICONS = {
  wrench: WrenchIcon,
  calendar: CalendarIcon,
  shield: ShieldCheckIcon,
  trending: TrendingUpIcon,
  package: PackageIcon,
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  const typedLocale = locale as AppLocale
  return buildPageMetadata({
    title: typedLocale === "ur" ? "سولر انجینئرنگ سروسز" : "Solar Engineering Services",
    description:
      typedLocale === "ur"
        ? "انسٹالیشن، مشاورت، مینٹیننس، اپ گریڈنگ اور ڈس مینٹلنگ سروسز۔"
        : "Turnkey solar installation, consultation, maintenance, system upgrading, and safe dismantling across Pakistan.",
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
    <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-8 sm:px-6 sm:py-12">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="flex flex-col gap-2">
          <h1 className="text-2xl font-bold tracking-tight sm:text-4xl">
            {t("title")}
          </h1>
          <p className="max-w-2xl text-sm text-muted-foreground sm:text-base">
            {t("subtitle")}
          </p>
        </div>
        <CalBookingButton label={tCommon("bookConsultation")} size="lg" />
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map((service) => {
          const Icon = ICONS[service.iconName]
          return (
            <Card
              key={service.slug}
              className="group flex flex-col overflow-hidden p-0 transition-shadow hover:shadow-md"
            >
              <Link
                href={`/services/${service.slug}`}
                className="relative block aspect-[16/9] w-full overflow-hidden"
              >
                <ProductImage
                  src={service.image}
                  alt={getLocalized(service.title, typedLocale)}
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="size-full"
                  imageClassName="transition-transform duration-500 group-hover:scale-105"
                />
              </Link>
              <CardHeader className="gap-2.5 p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex size-9 items-center justify-center rounded-xl border bg-muted">
                    <Icon className="size-4" />
                  </span>
                  <Badge variant="secondary" className="gap-1">
                    <ClockIcon className="size-3" />
                    {getLocalized(service.turnaround, typedLocale)}
                  </Badge>
                </div>
                <CardTitle className="text-lg">
                  <Link
                    href={`/services/${service.slug}`}
                    className="hover:underline"
                  >
                    {getLocalized(service.title, typedLocale)}
                  </Link>
                </CardTitle>
                <CardDescription className="text-sm leading-relaxed">
                  {getLocalized(service.summary, typedLocale)}
                </CardDescription>
              </CardHeader>
              <CardContent className="mt-auto flex items-center justify-between gap-2 border-t px-5 py-3.5">
                <span className="font-mono text-sm font-semibold">
                  {service.startingPricePkr === 0
                    ? tCommon("free")
                    : `${tCommon("startingFrom")} ${formatPkr(service.startingPricePkr, typedLocale)}`}
                </span>
                <Button
                  size="sm"
                  variant="outline"
                  render={<Link href={`/services/${service.slug}`} />}
                >
                  {tCommon("viewDetails")}
                  <ArrowRightIcon
                    data-icon="inline-end"
                    className="rtl:rotate-180"
                  />
                </Button>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
