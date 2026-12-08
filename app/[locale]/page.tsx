import { ArrowRightIcon } from "lucide-react"
import { getTranslations, setRequestLocale } from "next-intl/server"

import { CalBookingButton } from "@/components/cal-booking-trigger"
import { ProductCard } from "@/components/product-card"
import { ProductImage } from "@/components/product-image"
import { ReviewCard } from "@/components/review-card"
import { SolarCalculator } from "@/components/solar-calculator"
import { ServiceIcon } from "@/components/solar-icons"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { CATEGORIES, getLocalized, PRODUCTS } from "@/data/catalog"
import { BLOG_POSTS, REVIEWS } from "@/data/content"
import { SERVICES } from "@/data/services"
import { Link } from "@/i18n/navigation"
import type { AppLocale } from "@/i18n/routing"
import { buildPageMetadata } from "@/lib/seo"
import { formatPkr } from "@/lib/site-config"

const PARTNER_BRANDS = [
  "LONGi",
  "JinkoSolar",
  "Canadian Solar",
  "GoodWe",
  "Inverex",
  "Solis",
  "Pylontech",
]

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
        ? "اسمارٹ سن پاور | پاکستان میں سولر آلات اور انجینئرنگ"
        : "Smart Sun Power | Solar Equipment & Engineering in Pakistan",
    description:
      typedLocale === "ur"
        ? "پاکستان میں اصلی این-ٹائپ سولر پینلز، ہائبرڈ انورٹرز، لیتھیم بیٹریاں اور 5 تا 15 کلو واٹ سولر پیکجز۔"
        : "Original Tier-1 N-Type solar panels, IP65 hybrid inverters, lithium batteries, and installed 5kW to 15kW solar packages across Pakistan.",
    path: "/",
    locale: typedLocale,
  })
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  setRequestLocale(locale)
  const typedLocale = locale as AppLocale
  const t = await getTranslations("home")
  const tCommon = await getTranslations("common")
  const tReviews = await getTranslations("reviews")

  const catalogProducts = PRODUCTS.slice(0, 8)
  const topReviews = REVIEWS.slice(0, 3)
  const featuredGuides = BLOG_POSTS.slice(0, 3)

  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="relative flex min-h-[68vh] flex-col justify-end border-b border-border bg-muted lg:min-h-[74vh]">
        <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
          <div className="flex max-w-xl flex-col gap-5 border border-border bg-background/95 p-6 backdrop-blur-sm sm:p-10">
            <h1 className="text-3xl font-semibold leading-[1.06] tracking-tight text-foreground sm:text-5xl rtl:leading-[1.35]">
              {t("heroTitle")}
            </h1>
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
              {t("heroSubtitle")}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Button size="lg" render={<Link href="/shop" />}>
                {t("heroCtaPrimary")}
                <ArrowRightIcon
                  data-icon="inline-end"
                  className="rtl:rotate-180"
                  aria-hidden="true"
                />
              </Button>
              <CalBookingButton
                label={t("heroCtaSecondary")}
                variant="outline"
                size="lg"
              />
            </div>
          </div>
        </div>

        <div className="border-t border-border bg-background/90 backdrop-blur-sm">
          <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
            <span className="text-xs text-muted-foreground">
              {t("brandsLabel")}
            </span>
            <div
              className="flex flex-wrap items-center gap-x-6 gap-y-1.5 text-sm font-medium text-foreground"
              translate="no"
            >
              {PARTNER_BRANDS.map((brand) => (
                <span key={brand}>{brand}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Catalog */}
      <section className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-4">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <h2 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
              {t("featuredTitle")}
            </h2>
            <div className="hidden flex-wrap items-center gap-1.5 md:flex">
              {CATEGORIES.map((cat) => (
                <Button
                  key={cat.slug}
                  variant="ghost"
                  size="sm"
                  render={<Link href={`/shop/${cat.slug}`} />}
                >
                  {getLocalized(cat.name, typedLocale)}
                </Button>
              ))}
            </div>
          </div>
          <Button variant="outline" size="sm" render={<Link href="/shop" />}>
            {tCommon("viewAll")}
            <ArrowRightIcon
              data-icon="inline-end"
              className="rtl:rotate-180"
              aria-hidden="true"
            />
          </Button>
        </div>

        <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 lg:grid-cols-4">
          {catalogProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Engineering Services — clean stock Card grid */}
      <section className="border-y border-border bg-muted/25">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="flex flex-col gap-1.5">
              <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                {t("servicesTitle")}
              </h2>
              <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
                {t("servicesSubtitle")}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <CalBookingButton label={tCommon("bookConsultation")} size="sm" />
              <Button
                variant="outline"
                size="sm"
                render={<Link href="/services" />}
              >
                {tCommon("viewAll")}
                <ArrowRightIcon
                  data-icon="inline-end"
                  className="rtl:rotate-180"
                  aria-hidden="true"
                />
              </Button>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
            {SERVICES.map((service, index) => (
              <Card
                key={service.slug}
                className={
                  index < 2
                    ? "flex flex-col lg:col-span-3"
                    : "flex flex-col lg:col-span-2"
                }
              >
                <CardHeader>
                  <div className="flex items-center justify-between gap-2">
                    <ServiceIcon
                      slug={service.slug}
                      className="size-4 text-foreground"
                    />
                    <Badge variant="secondary">
                      {getLocalized(service.turnaround, typedLocale)}
                    </Badge>
                  </div>
                  <CardTitle className="pt-2">
                    <Link
                      href={`/services/${service.slug}`}
                      className="underline-offset-4 hover:underline"
                    >
                      {getLocalized(service.title, typedLocale)}
                    </Link>
                  </CardTitle>
                  <CardDescription className="leading-relaxed">
                    {getLocalized(service.summary, typedLocale)}
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex-1" />
                <CardFooter className="justify-between gap-3">
                  <span className="text-sm font-medium tabular-nums text-foreground">
                    {service.startingPricePkr === 0
                      ? tCommon("free")
                      : `${tCommon("startingFrom")} ${formatPkr(service.startingPricePkr, typedLocale)}`}
                  </span>
                  <Button
                    variant="outline"
                    size="sm"
                    render={<Link href={`/services/${service.slug}`} />}
                  >
                    {tCommon("viewDetails")}
                    <ArrowRightIcon
                      data-icon="inline-end"
                      className="rtl:rotate-180"
                      aria-hidden="true"
                    />
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Solar Calculator */}
      <section className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            {t("calculatorTitle")}
          </h2>
          <Button
            variant="outline"
            size="sm"
            render={<Link href="/calculator" />}
          >
            {tCommon("viewDetails")}
            <ArrowRightIcon
              data-icon="inline-end"
              className="rtl:rotate-180"
              aria-hidden="true"
            />
          </Button>
        </div>
        <SolarCalculator compact />
      </section>

      {/* Verified Customer Reviews */}
      <section className="border-t border-border bg-muted/25">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="flex flex-col gap-1.5">
              <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                {t("reviewsTitle")}
              </h2>
              <p className="text-sm text-muted-foreground">
                {t("reviewsSubtitle")}
              </p>
            </div>
            <Button
              variant="outline"
              size="sm"
              render={<Link href="/reviews" />}
            >
              {tCommon("viewAll")}
              <ArrowRightIcon
                data-icon="inline-end"
                className="rtl:rotate-180"
                aria-hidden="true"
              />
            </Button>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {topReviews.map((rev) => (
              <ReviewCard
                key={rev.id}
                review={rev}
                locale={typedLocale}
                beforeLabel={tReviews("beforeBill")}
                afterLabel={tReviews("afterBill")}
                creditLabel={tReviews("creditBalance")}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Buying Guides */}
      <section className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="flex flex-col gap-1.5">
              <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                {t("blogTitle")}
              </h2>
              <p className="text-sm text-muted-foreground">
                {t("blogSubtitle")}
              </p>
            </div>
            <Button variant="outline" size="sm" render={<Link href="/blog" />}>
              {tCommon("viewAll")}
              <ArrowRightIcon
                data-icon="inline-end"
                className="rtl:rotate-180"
                aria-hidden="true"
              />
            </Button>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {featuredGuides.map((post) => (
              <Card key={post.slug} className="group flex flex-col overflow-hidden">
                <Link
                  href={`/blog/${post.slug}`}
                  className="relative block aspect-[16/9] w-full overflow-hidden bg-muted"
                >
                  <ProductImage
                    alt={getLocalized(post.title, typedLocale)}
                    kind="guide"
                    className="size-full group-hover:bg-accent"
                  />
                </Link>
                <CardHeader>
                  <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
                    <Badge variant="secondary">
                      {getLocalized(post.category, typedLocale)}
                    </Badge>
                    <span className="tabular-nums">
                      {post.readTimeMin} {tCommon("minRead")}
                    </span>
                  </div>
                  <CardTitle className="pt-1 leading-snug">
                    <Link
                      href={`/blog/${post.slug}`}
                      className="underline-offset-4 hover:underline"
                    >
                      {getLocalized(post.title, typedLocale)}
                    </Link>
                  </CardTitle>
                  <CardDescription className="line-clamp-2 leading-relaxed">
                    {getLocalized(post.excerpt, typedLocale)}
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex-1" />
                <CardFooter>
                  <Button
                    variant="outline"
                    size="sm"
                    render={<Link href={`/blog/${post.slug}`} />}
                  >
                    {tCommon("readMore")}
                    <ArrowRightIcon
                      data-icon="inline-end"
                      className="rtl:rotate-180"
                      aria-hidden="true"
                    />
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
