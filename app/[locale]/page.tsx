import { ArrowRightIcon } from "lucide-react"
import { getTranslations, setRequestLocale } from "next-intl/server"

import { CalBookingButton } from "@/components/cal-booking-trigger"
import { Reveal, StaggerItem } from "@/components/motion-primitives"
import { ProductCard } from "@/components/product-card"
import { ProductImage } from "@/components/product-image"
import { ReviewCard } from "@/components/review-card"
import { SolarCalculator } from "@/components/solar-calculator"
import { Button } from "@/components/ui/button"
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
  "Narada",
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

  const catalogProducts = PRODUCTS.slice(0, 8)
  const topReviews = REVIEWS.slice(0, 3)
  const featuredGuides = BLOG_POSTS.slice(0, 3)

  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="relative flex min-h-[60vh] flex-col justify-end bg-muted lg:min-h-[66vh]">
        <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
          <Reveal>
            <div className="flex max-w-xl flex-col gap-5 border border-border bg-background/95 p-6 backdrop-blur-sm sm:p-10">
              <h1 className="text-3xl font-bold leading-[1.06] tracking-tight text-foreground sm:text-5xl rtl:leading-[1.35]">
                {t("heroTitle")}
              </h1>
              <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
                {t("heroSubtitle")}
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Button size="xl" render={<Link href="/shop" />}>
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
                  size="xl"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* High-Contrast Partner Brands Showcase */}
      <section
        aria-label={t("brandsLabel")}
        className="ssp-marquee ssp-marquee-brands-wrap w-full overflow-hidden bg-primary text-primary-foreground"
      >
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 pt-6 pb-2 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <span className="text-xs font-semibold uppercase tracking-[0.16em] text-primary-foreground/80">
            {t("brandsLabel")}
          </span>
          <span className="text-xs font-medium text-primary-foreground/75">
            {typedLocale === "ur"
              ? "فیکٹری بارکوڈ سے تصدیق شدہ اصل آلات"
              : "Tier-1 Factory Barcode Verified"}
          </span>
        </div>

        <div className="ssp-marquee-viewport overflow-hidden pt-2 pb-7">
          <div className="ssp-marquee-track ssp-marquee-track-slow items-center">
            <ul
              translate="no"
              className="ssp-marquee-group flex shrink-0 items-center gap-x-10 gap-y-3 pe-10 sm:gap-x-14 sm:pe-14"
            >
              {PARTNER_BRANDS.map((brand) => (
                <li
                  key={`primary-${brand}`}
                  className="flex shrink-0 items-center gap-10 whitespace-nowrap sm:gap-14"
                >
                  <span className="text-xl font-bold tracking-tight sm:text-2xl lg:text-3xl">
                    {brand}
                  </span>
                  <span
                    className="text-sm text-primary-foreground/40"
                    aria-hidden="true"
                  >
                    /
                  </span>
                </li>
              ))}
            </ul>
            <ul
              aria-hidden="true"
              translate="no"
              className="ssp-marquee-duplicate flex shrink-0 items-center gap-x-10 pe-10 sm:gap-x-14 sm:pe-14"
            >
              {PARTNER_BRANDS.map((brand) => (
                <li
                  key={`clone-${brand}`}
                  className="flex shrink-0 items-center gap-10 whitespace-nowrap sm:gap-14"
                >
                  <span className="text-xl font-bold tracking-tight sm:text-2xl lg:text-3xl">
                    {brand}
                  </span>
                  <span
                    className="text-sm text-primary-foreground/40"
                    aria-hidden="true"
                  >
                    /
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Featured Catalog */}
      <section className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 py-14 sm:px-6 lg:px-8 lg:py-18">
        <Reveal>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                {t("featuredTitle")}
              </h2>
              <div className="hidden flex-wrap items-center gap-1 md:flex">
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
            <Button variant="outline" size="default" render={<Link href="/shop" />}>
              {tCommon("viewAll")}
              <ArrowRightIcon
                data-icon="inline-end"
                className="rtl:rotate-180"
                aria-hidden="true"
              />
            </Button>
          </div>
        </Reveal>

        <div className="grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-3 lg:grid-cols-4">
          {catalogProducts.map((product, idx) => (
            <StaggerItem key={product.id} index={idx}>
              <ProductCard product={product} />
            </StaggerItem>
          ))}
        </div>
      </section>

      {/* Engineering Services */}
      <section className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 py-14 sm:px-6 lg:px-8 lg:py-18">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              {t("servicesTitle")}
            </h2>
            <div className="flex flex-wrap items-center gap-2.5">
              <CalBookingButton label={tCommon("bookConsultation")} size="default" />
              <Button
                variant="outline"
                size="default"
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
        </Reveal>

        <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-5">
          {SERVICES.map((service, idx) => (
            <StaggerItem key={service.slug} index={idx}>
              <article className="group relative flex h-full flex-col gap-3.5">
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-muted">
                  <ProductImage
                    alt={getLocalized(service.title, typedLocale)}
                    kind="service"
                    toneIndex={idx % 3}
                    className="ssp-hover-scale size-full group-hover:bg-accent"
                  />
                </div>
                <div className="flex flex-1 flex-col gap-2">
                  <h3 className="text-base font-bold leading-snug text-foreground">
                    <Link
                      href={`/services/${service.slug}`}
                      className="underline-offset-4 after:absolute after:inset-0 group-hover:underline"
                    >
                      {getLocalized(service.shortTitle, typedLocale)}
                    </Link>
                  </h3>
                  <p className="line-clamp-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {getLocalized(service.summary, typedLocale)}
                  </p>
                  <div className="inline-flex w-fit items-center gap-1.5 pt-1 text-sm font-bold tabular-nums text-foreground">
                    <span>
                      {service.startingPricePkr === 0
                        ? tCommon("free")
                        : `${tCommon("startingFrom")} ${formatPkr(service.startingPricePkr, typedLocale)}`}
                    </span>
                    <ArrowRightIcon
                      className="size-4 text-foreground transition-transform duration-150 ease-[var(--ease-out)] group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </article>
            </StaggerItem>
          ))}
        </div>
      </section>

      {/* Solar Calculator */}
      <section className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 py-14 sm:px-6 lg:px-8 lg:py-18">
        <Reveal>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              {t("calculatorTitle")}
            </h2>
            <Button
              variant="outline"
              size="default"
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
        </Reveal>
        <Reveal delay={0.05}>
          <SolarCalculator compact />
        </Reveal>
      </section>

      {/* Verified Customer Reviews — vertical column dividers on desktop */}
      <section className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 py-14 sm:px-6 lg:px-8 lg:py-18">
        <Reveal>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              {t("reviewsTitle")}
            </h2>
            <Button
              variant="outline"
              size="default"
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
        </Reveal>

        <div className="grid gap-y-10 md:grid-cols-3 md:divide-x md:divide-border">
          {topReviews.map((rev, idx) => (
            <StaggerItem
              key={rev.id}
              index={idx}
              className={
                idx === 0
                  ? "md:pe-8"
                  : idx === 1
                    ? "md:px-8"
                    : "md:ps-8"
              }
            >
              <ReviewCard review={rev} locale={typedLocale} />
            </StaggerItem>
          ))}
        </div>
      </section>

      {/* Buying Guides */}
      <section className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 py-14 sm:px-6 lg:px-8 lg:py-18">
        <Reveal>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              {t("blogTitle")}
            </h2>
            <Button variant="outline" size="default" render={<Link href="/blog" />}>
              {tCommon("viewAll")}
              <ArrowRightIcon
                data-icon="inline-end"
                className="rtl:rotate-180"
                aria-hidden="true"
              />
            </Button>
          </div>
        </Reveal>

        <div className="grid gap-x-6 gap-y-10 md:grid-cols-3">
          {featuredGuides.map((post, idx) => (
            <StaggerItem key={post.slug} index={idx}>
              <article className="group relative flex h-full flex-col gap-3.5">
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted">
                  <ProductImage
                    alt={getLocalized(post.title, typedLocale)}
                    kind="guide"
                    className="ssp-hover-scale size-full group-hover:bg-accent"
                  />
                </div>
                <div className="flex flex-1 flex-col gap-2">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-muted-foreground">
                    <span className="font-semibold uppercase tracking-wider text-foreground">
                      {getLocalized(post.category, typedLocale)}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">
                      {post.readTimeMin} {tCommon("minRead")}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold leading-snug text-foreground">
                    <Link
                      href={`/blog/${post.slug}`}
                      className="underline-offset-4 after:absolute after:inset-0 group-hover:underline"
                    >
                      {getLocalized(post.title, typedLocale)}
                    </Link>
                  </h3>
                  <p className="line-clamp-2 text-[15px] leading-relaxed text-muted-foreground">
                    {getLocalized(post.excerpt, typedLocale)}
                  </p>
                </div>
              </article>
            </StaggerItem>
          ))}
        </div>
      </section>
    </div>
  )
}
