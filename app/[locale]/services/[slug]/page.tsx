import { ArrowRightIcon } from "lucide-react"
import { getTranslations, setRequestLocale } from "next-intl/server"
import { notFound } from "next/navigation"

import { WhatsAppIcon } from "@/components/brand-icons"
import {
  CalBookingButton,
  CalInlineEmbed,
} from "@/components/cal-booking-trigger"
import { MarkdownProse } from "@/components/markdown-prose"
import { ProductImage } from "@/components/product-image"
import { ResponsiveBreadcrumb } from "@/components/responsive-breadcrumb"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Badge } from "@/components/ui/badge"
import { ActionGroup, Button } from "@/components/ui/button"
import {
  Table,
  TableBody,
  TableCell,
  TableRow,
} from "@/components/ui/table"
import { UnderlineTabsCarousel } from "@/components/underline-tabs-carousel"
import { getLocalized } from "@/data/catalog"
import {
  getServiceBySlug,
  getServiceIncludedMarkdown,
  SERVICES,
} from "@/data/services"
import { Link } from "@/i18n/navigation"
import type { AppLocale } from "@/i18n/routing"
import { buildPageMetadata, buildServiceJsonLd } from "@/lib/seo"
import { buildWhatsAppUrl, formatPkr } from "@/lib/site-config"

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>
}) {
  const { locale, slug } = await params
  const typedLocale = locale as AppLocale
  const service = getServiceBySlug(slug)
  if (!service) {
    return {}
  }
  return buildPageMetadata({
    title: getLocalized(service.title, typedLocale),
    description: getLocalized(service.summary, typedLocale),
    path: `/services/${service.slug}`,
    locale: typedLocale,
    image: service.image,
  })
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>
}) {
  const { locale, slug } = await params
  setRequestLocale(locale)
  const typedLocale = locale as AppLocale
  const service = getServiceBySlug(slug)
  if (!service) {
    notFound()
  }

  const t = await getTranslations("services")
  const tCommon = await getTranslations("common")
  const tNav = await getTranslations("nav")
  const title = getLocalized(service.title, typedLocale)
  const includedMarkdown = getServiceIncludedMarkdown(service, typedLocale)
  const jsonLd = buildServiceJsonLd(service, typedLocale)
  const otherServices = SERVICES.filter((s) => s.slug !== service.slug)

  const whatsAppHref = buildWhatsAppUrl(
    typedLocale === "ur"
      ? `السلام علیکم، مجھے اسمارٹ سن پاور کی "${title}" سروس کے لیے کوٹیشن درکار ہے۔`
      : `Assalam-o-Alaikum Smart Sun Power, I would like a quote for ${service.title.en}.`
  )

  const summaryRows = [
    {
      label: typedLocale === "ur" ? "ابتدائی فیس" : "Starting Fee",
      value:
        service.startingPricePkr === 0
          ? tCommon("free")
          : formatPkr(service.startingPricePkr, typedLocale),
    },
    {
      label: t("turnaround"),
      value: getLocalized(service.turnaround, typedLocale),
    },
    {
      label: typedLocale === "ur" ? "کوریج ایریا" : "Service Coverage",
      value:
        typedLocale === "ur"
          ? "اسلام آباد، راولپنڈی، بحریہ ٹاؤن کراچی، لاہور اور ملک بھر"
          : "Islamabad, Rawalpindi, Bahria Town Karachi, Lahore & nationwide",
    },
    {
      label: typedLocale === "ur" ? "ٹیم" : "Execution Team",
      value:
        typedLocale === "ur"
          ? "مستند پی ای سی / اے ای ڈی بی انجینئرز"
          : "PEC / AEDB compliant engineering crew",
    },
  ]

  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <ResponsiveBreadcrumb
        items={[
          { label: tNav("home"), href: "/" },
          { label: tNav("services"), href: "/services" },
          { label: title },
        ]}
      />

      <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-start lg:gap-12">
        <div className="relative aspect-[16/10] w-full min-w-0 overflow-hidden bg-muted md:col-span-6">
          <ProductImage
            src={service.image}
            alt={title}
            kind="service"
            fit="cover"
            sizes="(max-width: 768px) 100vw, 50vw"
            priority
            className="size-full"
          />
        </div>

        <div className="flex min-w-0 flex-col gap-5 md:col-span-6">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="secondary" className="tabular-nums">
              {service.startingPricePkr === 0
                ? tCommon("free")
                : `${tCommon("startingFrom")} ${formatPkr(service.startingPricePkr, typedLocale)}`}
            </Badge>
            <Badge variant="outline">
              {getLocalized(service.turnaround, typedLocale)}
            </Badge>
          </div>

          <h1 className="text-[30px] leading-[1.06] font-[450] tracking-[-0.04em] text-foreground sm:text-[40px] rtl:font-medium rtl:tracking-normal rtl:leading-[1.35]">
            {title}
          </h1>

          <p className="text-[15px] leading-relaxed text-muted-foreground sm:text-base">
            {getLocalized(service.description, typedLocale)}
          </p>

          <ActionGroup>
            <CalBookingButton label={t("bookThis")} size="xl" fit="adaptive" />
            <Button
              size="xl"
              variant="outline"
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
              {t("whatsappQuote")}
            </Button>
          </ActionGroup>

          <div className="border-y border-border">
            <Table>
              <TableBody>
                {summaryRows.map((row) => (
                  <TableRow key={row.label}>
                    <TableCell className="w-2/5 whitespace-normal text-muted-foreground">
                      {row.label}
                    </TableCell>
                    <TableCell className="whitespace-normal text-end font-medium tabular-nums text-foreground">
                      {row.value}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      </div>

      {service.slug === "consultation" && <CalInlineEmbed />}

      <UnderlineTabsCarousel
        ariaLabel={t("deliverables")}
        className="pt-2"
        items={[
          {
            value: "scope",
            label: t("deliverables"),
            content: <MarkdownProse content={includedMarkdown} />,
          },
          {
            value: "steps",
            label: t("process"),
            content: (
              <div className="grid grid-cols-1 gap-y-8 sm:grid-cols-2 sm:gap-x-8 lg:grid-cols-4 lg:gap-x-0 lg:divide-x lg:divide-border">
                {service.steps.map((step, idx) => (
                  <div
                    key={step.title.en}
                    className="flex flex-col gap-2 lg:px-6 lg:first:ps-0 lg:last:pe-0"
                  >
                    <span className="inline-flex w-fit items-center rounded-full border border-[var(--solar-ink)] bg-[var(--solar-cta)] px-2.5 py-0.5 text-xs font-semibold tabular-nums text-[var(--solar-cta-ink)]">
                      {typedLocale === "ur"
                        ? `مرحلہ ${idx + 1}`
                        : `Step ${idx + 1}`}
                    </span>
                    <h3 className="text-base font-[450] tracking-[-0.015em] text-foreground rtl:font-medium rtl:tracking-normal">
                      {getLocalized(step.title, typedLocale)}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {getLocalized(step.detail, typedLocale)}
                    </p>
                  </div>
                ))}
              </div>
            ),
          },
          ...(service.faqs.length > 0
            ? [
                {
                  value: "faqs",
                  label: t("faqs"),
                  content: (
                    <div className="max-w-3xl">
                      <Accordion aria-label={t("faqs")} defaultValue={["0"]}>
                        {service.faqs.map((faq, idx) => (
                          <AccordionItem key={faq.q.en} value={String(idx)}>
                            <AccordionTrigger>
                              {getLocalized(faq.q, typedLocale)}
                            </AccordionTrigger>
                            <AccordionContent className="text-muted-foreground">
                              {getLocalized(faq.a, typedLocale)}
                            </AccordionContent>
                          </AccordionItem>
                        ))}
                      </Accordion>
                    </div>
                  ),
                },
              ]
            : []),
        ]}
      />

      <section className="flex flex-col gap-4 pt-4">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-lg font-[450] tracking-[-0.02em] text-foreground rtl:font-medium rtl:tracking-normal">
            {typedLocale === "ur"
              ? "دیگر سولر سولوشنز اور سروسز"
              : "More Solar Solutions & Services"}
          </h2>
          <Button variant="outline" size="sm" render={<Link href="/services" />}>
            {tCommon("viewAll")}
            <ArrowRightIcon
              data-icon="inline-end"
              className="rtl:rotate-180"
              aria-hidden="true"
            />
          </Button>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {otherServices.map((other) => (
            <Button
              key={other.slug}
              variant="outline"
              render={<Link href={`/services/${other.slug}`} />}
              className="h-auto justify-between py-3 text-start"
            >
              <span>{getLocalized(other.shortTitle, typedLocale)}</span>
              <ArrowRightIcon
                data-icon="inline-end"
                className="rtl:rotate-180"
                aria-hidden="true"
              />
            </Button>
          ))}
        </div>
      </section>
    </div>
  )
}
