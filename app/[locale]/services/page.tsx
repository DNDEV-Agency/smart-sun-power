import { ArrowRightIcon } from "lucide-react"
import { getTranslations, setRequestLocale } from "next-intl/server"

import { WhatsAppIcon } from "@/components/brand-icons"
import { CalBookingButton } from "@/components/cal-booking-trigger"
import { StaggerItem } from "@/components/motion-primitives"
import { ProductImage } from "@/components/product-image"
import { ActionGroup, Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { getLocalized } from "@/data/catalog"
import {
  ENGINEERING_SERVICES,
  SOLUTION_SERVICES,
  type SolarService,
} from "@/data/services"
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
        ? "سولر سولوشنز اور انجینئرنگ سروسز"
        : "Solar Solutions & Engineering Services",
    description:
      typedLocale === "ur"
        ? "پاکستان میں گھریلو، کمرشل اور زرعی سولر سولوشنز، انسٹالیشن، مشاورت، مینٹیننس، اپ گریڈنگ اور ڈس مینٹلنگ۔"
        : "Residential, commercial, and agricultural solar solutions alongside installation, site surveys, maintenance, upgrading, and dismantling across Pakistan.",
    path: "/services",
    locale: typedLocale,
  })
}

function ServiceGrid({
  items,
  locale,
  tCommon,
}: {
  items: SolarService[]
  locale: AppLocale
  tCommon: Awaited<ReturnType<typeof getTranslations>>
}) {
  return (
    <div className="grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
      {items.map((service, idx) => (
        <StaggerItem key={service.slug} index={idx}>
          <article className="group relative flex h-full min-w-0 flex-col gap-4">
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted">
              <ProductImage
                src={service.image}
                alt={getLocalized(service.title, locale)}
                kind="service"
                fit="cover"
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                toneIndex={idx % 3}
                className="size-full"
                imageClassName="group-hover:scale-[1.02]"
              />
            </div>

            <div className="flex flex-1 flex-col gap-2.5">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium tabular-nums text-muted-foreground">
                <span className="font-semibold text-foreground">
                  {service.startingPricePkr === 0
                    ? tCommon("free")
                    : `${tCommon("startingFrom")} ${formatPkr(service.startingPricePkr, locale)}`}
                </span>
                <span aria-hidden="true">·</span>
                <span>{getLocalized(service.turnaround, locale)}</span>
              </div>

              <h3 className="text-xl font-[450] leading-snug tracking-[-0.025em] text-foreground rtl:font-medium rtl:tracking-normal rtl:leading-[1.4]">
                <Link
                  href={`/services/${service.slug}`}
                  className="underline-offset-4 after:absolute after:inset-0 group-hover:underline"
                >
                  {getLocalized(service.title, locale)}
                </Link>
              </h3>

              <p className="flex-1 text-[15px] leading-relaxed text-muted-foreground">
                {getLocalized(service.summary, locale)}
              </p>

              <ActionGroup className="relative z-10 pt-2">
                <Button
                  variant="outline"
                  size="default"
                  fit="mobileFull"
                  render={<Link href={`/services/${service.slug}`} />}
                >
                  {tCommon("viewDetails")}
                  <ArrowRightIcon
                    data-icon="inline-end"
                    className="rtl:rotate-180"
                    aria-hidden="true"
                  />
                </Button>
              </ActionGroup>
            </div>
          </article>
        </StaggerItem>
      ))}
    </div>
  )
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
      ? "السلام علیکم اسمارٹ سن پاور، مجھے سولر سولوشنز یا انجینئرنگ سروس کے لیے رابطہ کرنا ہے۔"
      : "Assalam-o-Alaikum Smart Sun Power, I need help with a solar solution or engineering service."
  )

  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
        <h1 className="text-[34px] leading-[1.04] font-[450] tracking-[-0.045em] text-foreground sm:text-[44px] rtl:font-medium rtl:tracking-normal rtl:leading-[1.35]">
          {t("title")}
        </h1>
        <ActionGroup layout="bar">
          <CalBookingButton
            label={tCommon("bookConsultation")}
            size="lg"
            fit="bar"
          />
          <Button
            variant="outline"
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
        </ActionGroup>
      </div>

      <Separator />

      <section className="flex flex-col gap-7">
        <h2 className="text-[24px] leading-[1.1] font-[450] tracking-[-0.03em] text-foreground sm:text-[28px] rtl:font-medium rtl:tracking-normal rtl:leading-[1.35]">
          {typedLocale === "ur"
            ? "شعبہ جات کے مطابق سولر سولوشنز"
            : "Solar Solutions by Sector"}
        </h2>
        <ServiceGrid
          items={SOLUTION_SERVICES}
          locale={typedLocale}
          tCommon={tCommon}
        />
      </section>

      <Separator />

      <section className="flex flex-col gap-7">
        <h2 className="text-[24px] leading-[1.1] font-[450] tracking-[-0.03em] text-foreground sm:text-[28px] rtl:font-medium rtl:tracking-normal rtl:leading-[1.35]">
          {typedLocale === "ur"
            ? "انجینئرنگ سروسز"
            : "Engineering Services"}
        </h2>
        <ServiceGrid
          items={ENGINEERING_SERVICES}
          locale={typedLocale}
          tCommon={tCommon}
        />
      </section>
    </div>
  )
}
