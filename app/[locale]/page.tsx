import { ArrowRightIcon } from "lucide-react"
import { getTranslations, setRequestLocale } from "next-intl/server"

import { CalBookingButton } from "@/components/cal-booking-trigger"
import { Reveal, StaggerItem } from "@/components/motion-primitives"
import { ProductCard } from "@/components/product-card"
import { ProductImage } from "@/components/product-image"
import { ReviewCard } from "@/components/review-card"
import { ServicesCarousel } from "@/components/services-carousel"
import { SolarCalculator } from "@/components/solar-calculator"
import { ActionGroup, Button } from "@/components/ui/button"
import { CATEGORIES, getLocalized, PRODUCTS } from "@/data/catalog"
import { BLOG_POSTS, REVIEWS } from "@/data/content"
import { Link } from "@/i18n/navigation"
import type { AppLocale } from "@/i18n/routing"
import { buildPageMetadata } from "@/lib/seo"
import { cn } from "@/lib/utils"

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
      <section className="relative flex min-h-[58vh] flex-col justify-end bg-muted lg:min-h-[64vh]">
        <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
          <Reveal>
            <div className="flex max-w-2xl flex-col gap-5 border border-border bg-background/95 p-6 backdrop-blur-sm sm:p-10">
              <h1 className="text-[34px] leading-[1.04] font-[450] tracking-[-0.045em] text-foreground sm:text-[46px] lg:text-[52px] rtl:font-medium rtl:tracking-normal rtl:leading-[1.35]">
                {t("heroTitle")}
              </h1>
              <p className="max-w-[50ch] text-base leading-relaxed text-muted-foreground sm:text-lg">
                {t("heroSubtitle")}
              </p>
              <ActionGroup className="pt-1">
                <Button size="xl" fit="adaptive" render={<Link href="/shop" />}>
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
                  fit="adaptive"
                />
              </ActionGroup>
            </div>
          </Reveal>
        </div>
      </section>

      {/* High-Contrast Partner Brands Showcase */}
      <section
        aria-label={t("brandsLabel")}
        className="ssp-marquee ssp-marquee-brands-wrap w-full overflow-hidden bg-primary text-primary-foreground"
      >
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 pt-6 pb-2 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <span className="text-xs font-medium uppercase tracking-[0.16em] text-primary-foreground/80">
            {t("brandsLabel")}
          </span>
          <span className="text-xs font-normal text-primary-foreground/75">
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
                  <span className="text-xl font-medium tracking-[-0.02em] sm:text-2xl lg:text-3xl">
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
                  <span className="text-xl font-medium tracking-[-0.02em] sm:text-2xl lg:text-3xl">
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
      <section className="mx-auto flex w-full max-w-7xl flex-col gap-7 px-4 py-14 sm:px-6 lg:px-8 lg:py-18">
        <Reveal>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <h2 className="text-[26px] leading-[1.08] font-[450] tracking-[-0.035em] text-foreground sm:text-[32px] lg:text-[36px] rtl:font-medium rtl:tracking-normal rtl:leading-[1.35]">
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
            <Button
              variant="outline"
              size="default"
              className="hidden sm:inline-flex"
              render={<Link href="/shop" />}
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

        <div className="grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-3 lg:grid-cols-4">
          {catalogProducts.map((product, idx) => (
            <StaggerItem key={product.id} index={idx}>
              <ProductCard product={product} />
            </StaggerItem>
          ))}
        </div>

        <Button
          variant="outline"
          size="lg"
          fit="full"
          className="sm:hidden"
          render={<Link href="/shop" />}
        >
          {tCommon("viewAll")}
          <ArrowRightIcon
            data-icon="inline-end"
            className="rtl:rotate-180"
            aria-hidden="true"
          />
        </Button>
      </section>

      {/* Engineering Services — Swipeable Carousel on mobile/tablet */}
      <ServicesCarousel heading={t("servicesTitle")} />

      {/* Solar Calculator */}
      <section className="mx-auto flex w-full max-w-7xl flex-col gap-7 px-4 py-14 sm:px-6 lg:px-8 lg:py-18">
        <Reveal>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-[26px] leading-[1.08] font-[450] tracking-[-0.035em] text-foreground sm:text-[32px] lg:text-[36px] rtl:font-medium rtl:tracking-normal rtl:leading-[1.35]">
              {t("calculatorTitle")}
            </h2>
            <Button
              variant="outline"
              size="default"
              className="hidden sm:inline-flex"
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

        <Button
          variant="outline"
          size="lg"
          fit="full"
          className="sm:hidden"
          render={<Link href="/calculator" />}
        >
          {tCommon("viewDetails")}
          <ArrowRightIcon
            data-icon="inline-end"
            className="rtl:rotate-180"
            aria-hidden="true"
          />
        </Button>
      </section>

      {/* Verified Customer Reviews — horizontal dividers on mobile, vertical column dividers on desktop */}
      <section className="mx-auto flex w-full max-w-7xl flex-col gap-7 px-4 py-14 sm:px-6 lg:px-8 lg:py-18">
        <Reveal>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-[26px] leading-[1.08] font-[450] tracking-[-0.035em] text-foreground sm:text-[32px] lg:text-[36px] rtl:font-medium rtl:tracking-normal rtl:leading-[1.35]">
              {t("reviewsTitle")}
            </h2>
            <Button
              variant="outline"
              size="default"
              className="hidden sm:inline-flex"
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

        <div className="grid grid-cols-1 md:grid-cols-3">
          {topReviews.map((rev, idx) => (
            <StaggerItem
              key={rev.id}
              index={idx}
              className={cn(
                "border-border",
                idx > 0 ? "border-t pt-7" : "pt-0",
                "pb-7 last:pb-0 md:border-t-0 md:py-0",
                idx === 0
                  ? "md:pe-8"
                  : idx === 1
                    ? "md:border-s md:px-8"
                    : "md:border-s md:ps-8"
              )}
            >
              <ReviewCard review={rev} locale={typedLocale} />
            </StaggerItem>
          ))}
        </div>

        <Button
          variant="outline"
          size="lg"
          fit="full"
          className="sm:hidden"
          render={<Link href="/reviews" />}
        >
          {tCommon("viewAll")}
          <ArrowRightIcon
            data-icon="inline-end"
            className="rtl:rotate-180"
            aria-hidden="true"
          />
        </Button>
      </section>

      {/* Buying Guides */}
      <section className="mx-auto flex w-full max-w-7xl flex-col gap-7 px-4 py-14 sm:px-6 lg:px-8 lg:py-18">
        <Reveal>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-[26px] leading-[1.08] font-[450] tracking-[-0.035em] text-foreground sm:text-[32px] lg:text-[36px] rtl:font-medium rtl:tracking-normal rtl:leading-[1.35]">
              {t("blogTitle")}
            </h2>
            <Button
              variant="outline"
              size="default"
              className="hidden sm:inline-flex"
              render={<Link href="/blog" />}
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

        <div className="grid gap-x-6 gap-y-10 md:grid-cols-3">
          {featuredGuides.map((post, idx) => (
            <StaggerItem key={post.slug} index={idx}>
              <article className="group relative flex h-full min-w-0 flex-col gap-3.5">
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted">
                  <ProductImage
                    alt={getLocalized(post.title, typedLocale)}
                    kind="guide"
                    className="size-full"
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
                  <h3 className="text-lg font-[450] leading-snug tracking-[-0.02em] text-foreground rtl:font-medium rtl:tracking-normal rtl:leading-[1.4]">
                    <Link
                      href={`/blog/${post.slug}`}
                      className="underline-offset-4 after:absolute after:inset-0 group-hover:underline"
                    >
                      {getLocalized(post.title, typedLocale)}
                    </Link>
                  </h3>
                  <p className="line-clamp-2 flex-1 text-[15px] leading-relaxed text-muted-foreground">
                    {getLocalized(post.excerpt, typedLocale)}
                  </p>
                  <ActionGroup className="relative z-10 pt-2">
                    <Button
                      variant="outline"
                      size="default"
                      fit="mobileFull"
                      render={<Link href={`/blog/${post.slug}`} />}
                    >
                      {tCommon("readMore")}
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

        <Button
          variant="outline"
          size="lg"
          fit="full"
          className="sm:hidden"
          render={<Link href="/blog" />}
        >
          {tCommon("viewAll")}
          <ArrowRightIcon
            data-icon="inline-end"
            className="rtl:rotate-180"
            aria-hidden="true"
          />
        </Button>
      </section>
    </div>
  )
}
