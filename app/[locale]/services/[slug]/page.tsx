import { ArrowRightIcon, CheckIcon } from "lucide-react"
import { getTranslations, setRequestLocale } from "next-intl/server"
import { notFound } from "next/navigation"

import { WhatsAppIcon } from "@/components/brand-icons"
import {
  CalBookingButton,
  CalInlineEmbed,
} from "@/components/cal-booking-trigger"
import { ProductImage } from "@/components/product-image"
import { ServiceIcon } from "@/components/solar-icons"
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
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import {
  Table,
  TableBody,
  TableCell,
  TableRow,
} from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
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
          ? "اسلام آباد، راولپنڈی، کراچی، لاہور اور ملک بھر"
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

      {/* Top Engineering Overview */}
      <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
        <div className="relative aspect-[16/11] w-full overflow-hidden bg-muted lg:col-span-6">
          <ProductImage alt={title} kind="service" className="size-full" />
        </div>

        <div className="flex flex-col gap-5 lg:col-span-6">
          <div className="flex flex-wrap items-center gap-2">
            <ServiceIcon slug={service.slug} className="size-4 text-foreground" />
            <Badge variant="secondary" className="tabular-nums">
              {service.startingPricePkr === 0
                ? tCommon("free")
                : `${tCommon("startingFrom")} ${formatPkr(service.startingPricePkr, typedLocale)}`}
            </Badge>
            <Badge variant="outline">
              {getLocalized(service.turnaround, typedLocale)}
            </Badge>
          </div>

          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            {title}
          </h1>

          <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
            {getLocalized(service.description, typedLocale)}
          </p>

          <div className="flex flex-wrap gap-3">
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
              <WhatsAppIcon data-icon="inline-start" />
              {t("whatsappQuote")}
            </Button>
          </div>

          <Separator />

          <Table>
            <TableBody>
              {summaryRows.map((row) => (
                <TableRow key={row.label}>
                  <TableCell className="w-2/5 font-medium text-muted-foreground">
                    {row.label}
                  </TableCell>
                  <TableCell className="font-medium tabular-nums text-foreground">
                    {row.value}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>

      {service.slug === "consultation" && (
        <>
          <Separator />
          <CalInlineEmbed />
        </>
      )}

      {/* Tabbed Scope, Execution Steps & FAQs */}
      <Tabs defaultValue="scope" className="w-full">
        <TabsList>
          <TabsTrigger value="scope">{t("deliverables")}</TabsTrigger>
          <TabsTrigger value="steps">{t("process")}</TabsTrigger>
          {service.faqs.length > 0 && (
            <TabsTrigger value="faqs">{t("faqs")}</TabsTrigger>
          )}
        </TabsList>

        <TabsContent value="scope" className="pt-4">
          <Card>
            <CardHeader>
              <CardTitle>{t("deliverables")}</CardTitle>
              <CardDescription>{getLocalized(service.summary, typedLocale)}</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-3 sm:grid-cols-2">
              {service.deliverables.map((item) => (
                <div
                  key={item.en}
                  className="flex items-start gap-2.5 rounded-lg border p-3.5 text-sm"
                >
                  <CheckIcon
                    className="mt-0.5 size-4 shrink-0 text-foreground"
                    aria-hidden="true"
                  />
                  <span className="leading-relaxed text-foreground">
                    {getLocalized(item, typedLocale)}
                  </span>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="steps" className="pt-4">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {service.steps.map((step, idx) => (
              <Card key={step.title.en}>
                <CardHeader>
                  <Badge variant="outline" className="w-fit tabular-nums">
                    {typedLocale === "ur" ? `مرحلہ ${idx + 1}` : `Step ${idx + 1}`}
                  </Badge>
                  <CardTitle className="pt-1 text-base">
                    {getLocalized(step.title, typedLocale)}
                  </CardTitle>
                  <CardDescription className="leading-relaxed">
                    {getLocalized(step.detail, typedLocale)}
                  </CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </TabsContent>

        {service.faqs.length > 0 && (
          <TabsContent value="faqs" className="pt-4">
            <Card>
              <CardContent>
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
              </CardContent>
            </Card>
          </TabsContent>
        )}
      </Tabs>

      {/* Related Services */}
      <section className="flex flex-col gap-4 border-t pt-8">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-lg font-semibold tracking-tight">
            {typedLocale === "ur" ? "دیگر سروسز" : "Other Engineering Services"}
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
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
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
