import {
  ArrowRightIcon,
  CalendarIcon,
  MessageCircleIcon,
  PackageIcon,
  ShieldCheckIcon,
  StarIcon,
  TrendingUpIcon,
  WrenchIcon,
} from "lucide-react"
import { getTranslations, setRequestLocale } from "next-intl/server"

import { CalBookingButton } from "@/components/cal-booking-trigger"
import { ProductCard } from "@/components/product-card"
import { ProductImage } from "@/components/product-image"
import { SolarCalculator } from "@/components/solar-calculator"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { CATEGORIES, getLocalized, PRODUCTS } from "@/data/catalog"
import { BLOG_POSTS, REVIEWS } from "@/data/content"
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
        ? "اسمارٹ سن پاور — پاکستان کا ٹیر-1 سولر ویب شاپ اور انجینئرنگ سروسز"
        : "SmartSunPower — Pakistan's Tier-1 Solar Store & Engineering Services",
    description:
      typedLocale === "ur"
        ? "پاکستان میں اصلی این-ٹائپ سولر پینلز، ہائبرڈ انورٹرز، لیتھیم بیٹریاں اور 5 تا 15 کلو واٹ سولر پیکجز خریدیں۔"
        : "Shop verified Tier-1 N-Type solar panels, IP65 hybrid inverters, lithium batteries & turnkey 5kW–15kW solar packages across Pakistan.",
    path: "/",
    locale: typedLocale,
    image: PRODUCTS[0].images[0],
  })
}

const SERVICE_ICONS = {
  wrench: WrenchIcon,
  calendar: CalendarIcon,
  shield: ShieldCheckIcon,
  trending: TrendingUpIcon,
  package: PackageIcon,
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

  const featuredProducts = PRODUCTS.filter((p) => p.featured).slice(0, 6)
  const topReviews = REVIEWS.slice(0, 3)
  const latestPosts = BLOG_POSTS.slice(0, 3)

  const stats = [
    { value: t("stat1Value"), label: t("stat1Label") },
    { value: t("stat2Value"), label: t("stat2Label") },
    { value: t("stat3Value"), label: t("stat3Label") },
    { value: t("stat4Value"), label: t("stat4Label") },
  ]

  const whatsAppHref = buildWhatsAppUrl(
    typedLocale === "ur"
      ? "السلام علیکم اسمارٹ سن پاور، مجھے اپنے گھر کے لیے سولر کوٹیشن درکار ہے۔"
      : "Assalam-o-Alaikum SmartSunPower, I want a solar quotation for my home."
  )

  return (
    <div className="flex flex-col gap-16 pb-16 sm:gap-24">
      {/* Hero */}
      <section className="border-b bg-muted/20">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 md:py-16 lg:grid-cols-12 lg:items-center">
          <div className="flex flex-col gap-5 lg:col-span-6">
            <Badge variant="secondary" className="w-fit">
              {t("eyebrow")}
            </Badge>
            <h1 className="text-3xl font-bold tracking-tight sm:text-5xl sm:leading-[1.1]">
              {t("heroTitle")}
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              {t("heroSubtitle")}
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Button size="lg" render={<Link href="/shop" />}>
                {t("heroCtaPrimary")}
                <ArrowRightIcon
                  data-icon="inline-end"
                  className="rtl:rotate-180"
                />
              </Button>
              <Button
                size="lg"
                variant="outline"
                render={<Link href="/calculator" />}
              >
                {t("heroCtaSecondary")}
              </Button>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-4 sm:grid-cols-4">
              {stats.map((stat) => (
                <div key={stat.label} className="flex flex-col gap-0.5">
                  <span className="font-mono text-xl font-bold tracking-tight sm:text-2xl">
                    {stat.value}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 lg:col-span-6">
            <Link
              href={`/products/${PRODUCTS[1].slug}`}
              className="group relative col-span-2 aspect-[16/10] overflow-hidden rounded-2xl border bg-muted"
            >
              <ProductImage
                src={PRODUCTS[0].images[0]}
                alt={getLocalized(PRODUCTS[1].name, typedLocale)}
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="size-full"
                imageClassName="transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/35 to-transparent p-4 text-white">
                <p className="text-xs font-medium opacity-85">
                  {PRODUCTS[1].capacityLabel}
                </p>
                <div className="flex items-end justify-between gap-2">
                  <p className="text-sm font-semibold sm:text-base">
                    {getLocalized(PRODUCTS[1].name, typedLocale)}
                  </p>
                  <span className="shrink-0 font-mono text-sm font-bold">
                    {formatPkr(PRODUCTS[1].pricePkr, typedLocale)}
                  </span>
                </div>
              </div>
            </Link>

            {[PRODUCTS[4], PRODUCTS[7]].map((item) => (
              <Link
                key={item.id}
                href={`/products/${item.slug}`}
                className="group relative aspect-[4/3] overflow-hidden rounded-2xl border bg-muted"
              >
                <ProductImage
                  src={item.images[0]}
                  alt={getLocalized(item.name, typedLocale)}
                  priority
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="size-full"
                  imageClassName="transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent p-3 text-white">
                  <p className="truncate text-xs font-semibold sm:text-sm">
                    {getLocalized(item.name, typedLocale)}
                  </p>
                  <p className="font-mono text-xs opacity-90">
                    {formatPkr(item.pricePkr, typedLocale)}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div className="flex flex-col gap-1">
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              {t("categoriesTitle")}
            </h2>
            <p className="text-sm text-muted-foreground">
              {t("categoriesSubtitle")}
            </p>
          </div>
          <Button variant="ghost" render={<Link href="/shop" />} className="w-fit">
            {tCommon("viewAll")}
            <ArrowRightIcon data-icon="inline-end" className="rtl:rotate-180" />
          </Button>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.slug}
              href={`/shop/${cat.slug}`}
              className="group relative flex aspect-[4/5] flex-col justify-end overflow-hidden rounded-2xl border bg-muted p-4"
            >
              <ProductImage
                src={cat.image}
                alt={getLocalized(cat.name, typedLocale)}
                sizes="(max-width: 640px) 50vw, 20vw"
                className="absolute inset-0 size-full"
                imageClassName="transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
              <div className="relative z-10 flex flex-col gap-1 text-white">
                <h3 className="text-sm font-semibold leading-snug sm:text-base">
                  {getLocalized(cat.name, typedLocale)}
                </h3>
                <p className="line-clamp-2 text-xs text-white/80">
                  {getLocalized(cat.description, typedLocale)}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div className="flex flex-col gap-1">
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              {t("featuredTitle")}
            </h2>
            <p className="text-sm text-muted-foreground">
              {t("featuredSubtitle")}
            </p>
          </div>
          <Button variant="outline" render={<Link href="/shop" />} className="w-fit">
            {tCommon("viewAll")}
            <ArrowRightIcon data-icon="inline-end" className="rtl:rotate-180" />
          </Button>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 5 Engineering Services */}
      <section className="border-y bg-muted/25 py-14">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div className="flex flex-col gap-1">
              <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                {t("servicesTitle")}
              </h2>
              <p className="text-sm text-muted-foreground">
                {t("servicesSubtitle")}
              </p>
            </div>
            <Button
              variant="outline"
              render={<Link href="/services" />}
              className="w-fit"
            >
              {tCommon("viewAll")}
              <ArrowRightIcon
                data-icon="inline-end"
                className="rtl:rotate-180"
              />
            </Button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {SERVICES.map((service) => {
              const Icon = SERVICE_ICONS[service.iconName]
              return (
                <Link key={service.slug} href={`/services/${service.slug}`}>
                  <Card className="flex h-full flex-col transition-shadow hover:shadow-md">
                    <CardHeader className="gap-3">
                      <span className="inline-flex size-10 items-center justify-center rounded-xl border bg-muted">
                        <Icon className="size-5" />
                      </span>
                      <CardTitle className="text-base">
                        {getLocalized(service.shortTitle, typedLocale)}
                      </CardTitle>
                      <CardDescription className="line-clamp-3 text-xs leading-relaxed">
                        {getLocalized(service.summary, typedLocale)}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="mt-auto pt-0">
                      <span className="font-mono text-xs font-semibold text-foreground">
                        {service.startingPricePkr === 0
                          ? tCommon("free")
                          : `${tCommon("startingFrom")} ${formatPkr(service.startingPricePkr, typedLocale)}`}
                      </span>
                    </CardContent>
                  </Card>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* Interactive Calculator Preview */}
      <section className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 sm:px-6">
        <div className="flex flex-col gap-1">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
            {t("calculatorTitle")}
          </h2>
          <p className="max-w-2xl text-sm text-muted-foreground">
            {t("calculatorSubtitle")}
          </p>
        </div>
        <SolarCalculator compact />
      </section>

      {/* Verified Reviews */}
      <section className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div className="flex flex-col gap-1">
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              {t("reviewsTitle")}
            </h2>
            <p className="text-sm text-muted-foreground">
              {t("reviewsSubtitle")}
            </p>
          </div>
          <Button
            variant="outline"
            render={<Link href="/reviews" />}
            className="w-fit"
          >
            {tCommon("viewAll")}
            <ArrowRightIcon data-icon="inline-end" className="rtl:rotate-180" />
          </Button>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {topReviews.map((rev) => (
            <Card key={rev.id} className="flex flex-col justify-between">
              <CardHeader className="gap-2">
                <div className="flex items-center justify-between gap-2">
                  <Badge variant="secondary">
                    {getLocalized(rev.systemInstalled, typedLocale)}
                  </Badge>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold">
                    <StarIcon className="size-3.5 fill-foreground text-foreground" />
                    {rev.rating.toFixed(1)}
                  </span>
                </div>
                <CardTitle className="text-base">{rev.customerName}</CardTitle>
                <CardDescription>
                  {getLocalized(rev.city, typedLocale)}
                </CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-4">
                <p className="text-sm leading-relaxed text-muted-foreground">
                  “{getLocalized(rev.quote, typedLocale)}”
                </p>
                <div className="flex items-center justify-between rounded-xl bg-muted/60 px-3 py-2 font-mono text-xs">
                  <span className="line-through opacity-70">
                    {formatPkr(rev.beforeBillPkr, typedLocale)}
                  </span>
                  <span className="font-bold">
                    {rev.afterBillPkr < 0
                      ? `${formatPkr(Math.abs(rev.afterBillPkr), typedLocale)} CR`
                      : formatPkr(rev.afterBillPkr, typedLocale)}
                  </span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Guides / Blog */}
      <section className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div className="flex flex-col gap-1">
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              {t("blogTitle")}
            </h2>
            <p className="text-sm text-muted-foreground">{t("blogSubtitle")}</p>
          </div>
          <Button
            variant="outline"
            render={<Link href="/blog" />}
            className="w-fit"
          >
            {tCommon("viewAll")}
            <ArrowRightIcon data-icon="inline-end" className="rtl:rotate-180" />
          </Button>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {latestPosts.map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}`}>
              <Card className="group flex h-full flex-col overflow-hidden p-0 transition-shadow hover:shadow-md">
                <div className="relative aspect-[16/9] w-full overflow-hidden">
                  <ProductImage
                    src={post.image}
                    alt={getLocalized(post.title, typedLocale)}
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="size-full"
                    imageClassName="transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <CardContent className="flex flex-1 flex-col gap-2 p-5">
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <Badge variant="secondary">
                      {getLocalized(post.category, typedLocale)}
                    </Badge>
                    <span>
                      {post.readTimeMin} {tCommon("minRead")}
                    </span>
                  </div>
                  <h3 className="text-base font-semibold leading-snug group-hover:underline">
                    {getLocalized(post.title, typedLocale)}
                  </h3>
                  <p className="line-clamp-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                    {getLocalized(post.excerpt, typedLocale)}
                  </p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      {/* Final CTA Banner */}
      <section className="mx-auto w-full max-w-7xl px-4 sm:px-6">
        <Card className="bg-muted/40">
          <CardContent className="flex flex-col items-start justify-between gap-6 p-6 sm:p-10 lg:flex-row lg:items-center">
            <div className="flex max-w-2xl flex-col gap-2">
              <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                {t("ctaBannerTitle")}
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                {t("ctaBannerSubtitle")}
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <CalBookingButton
                label={tCommon("bookConsultation")}
                size="lg"
              />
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
                {tCommon("whatsappUs")}
              </Button>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  )
}
