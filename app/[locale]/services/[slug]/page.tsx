import {
  CheckCircle2Icon,
  ClockIcon,
  MessageCircleIcon,
} from "lucide-react"
import { getTranslations, setRequestLocale } from "next-intl/server"
import { notFound } from "next/navigation"

import { CalBookingButton } from "@/components/cal-booking-trigger"
import { ProductImage } from "@/components/product-image"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Badge } from "@/components/ui/badge"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { getLocalized } from "@/data/catalog"
import { getServiceBySlug, SERVICES } from "@/data/services"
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
  const jsonLd = buildServiceJsonLd(service, typedLocale)

  const whatsAppHref = buildWhatsAppUrl(
    typedLocale === "ur"
      ? `السلام علیکم، مجھے اسمارٹ سن پاور کی "${title}" سروس کے لیے کوٹیشن درکار ہے۔`
      : `Assalam-o-Alaikum SmartSunPower, I would like a quote for ${service.title.en}.`
  )

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 py-8 sm:px-6 sm:py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink render={<Link href="/" />}>
              {tNav("home")}
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink render={<Link href="/services" />}>
              {tNav("services")}
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>{title}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
        <div className="flex flex-col gap-4 lg:col-span-6">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="secondary">
              {service.startingPricePkr === 0
                ? tCommon("free")
                : `${tCommon("startingFrom")} ${formatPkr(service.startingPricePkr, typedLocale)}`}
            </Badge>
            <Badge variant="outline" className="gap-1">
              <ClockIcon className="size-3" />
              {getLocalized(service.turnaround, typedLocale)}
            </Badge>
          </div>
          <h1 className="text-2xl font-bold tracking-tight sm:text-4xl">
            {title}
          </h1>
          <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
            {getLocalized(service.description, typedLocale)}
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <CalBookingButton label={t("bookThis")} size="lg" />
            <Button
              size="lg"
              variant="outline"
              render={
                <a
                  href={whatsAppHref}
                  target="_blank"
                  rel="noopener noreferrer"
                />
              }
            >
              <MessageCircleIcon data-icon="inline-start" />
              {t("whatsappQuote")}
            </Button>
          </div>
        </div>

        <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border lg:col-span-6">
          <ProductImage
            src={service.image}
            alt={title}
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="size-full"
          />
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>{t("deliverables")}</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            {service.deliverables.map((item) => (
              <div key={item.en} className="flex items-start gap-2.5 text-sm">
                <CheckCircle2Icon className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                <span>{getLocalized(item, typedLocale)}</span>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>{t("process")}</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            {service.steps.map((step, idx) => (
              <div key={step.title.en} className="flex items-start gap-3">
                <span className="inline-flex size-6 shrink-0 items-center justify-center rounded-full border bg-muted font-mono text-xs font-semibold">
                  {idx + 1}
                </span>
                <div className="flex flex-col gap-0.5">
                  <span className="text-sm font-semibold">
                    {getLocalized(step.title, typedLocale)}
                  </span>
                  <span className="text-xs leading-relaxed text-muted-foreground">
                    {getLocalized(step.detail, typedLocale)}
                  </span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {service.faqs.length > 0 && (
        <section className="flex flex-col gap-4">
          <h2 className="text-xl font-bold tracking-tight">{t("faqs")}</h2>
          <Accordion
            aria-label={t("faqs")}
            defaultValue={["0"]}
            className="rounded-2xl border bg-card px-5"
          >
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
        </section>
      )}
    </div>
  )
}
