import { ArrowRightIcon } from "lucide-react"
import { getTranslations, setRequestLocale } from "next-intl/server"

import { CalBookingButton } from "@/components/cal-booking-trigger"
import { HomeEquipmentBar } from "@/components/home-equipment-bar"
import { Reveal, StaggerItem } from "@/components/motion-primitives"
import { ProductCard } from "@/components/product-card"
import { ProductImage } from "@/components/product-image"
import { ReviewCard } from "@/components/review-card"
import { ServicesCarousel } from "@/components/services-carousel"
import { SolarCalculator } from "@/components/solar-calculator"
import { ActionGroup, Button } from "@/components/ui/button"
import { getLocalized, PRODUCTS } from "@/data/catalog"
import { BLOG_POSTS, COMPLETED_PROJECTS, REVIEWS } from "@/data/content"
import { SOLUTION_SERVICES } from "@/data/services"
import { Link } from "@/i18n/navigation"
import type { AppLocale } from "@/i18n/routing"
import { buildHomeSolutionsJsonLd, buildPageMetadata } from "@/lib/seo"
import { formatPkr } from "@/lib/site-config"
import { cn } from "@/lib/utils"

const PARTNER_BRANDS = [
  "Fox ESS",
  "Sungrow",
  "LONGi",
  "JinkoSolar",
  "Canadian Solar",
  "GoodWe",
  "Inverex",
  "Solis",
  "Pylontech",
]

const CURATED_SHOP_SLUGS = [
  "10kw-ongrid-net-metering-package",
  "fox-10kw-on-grid-solar-inverter",
  "sungrow-sh10rt-20-10kw-3phase-hybrid",
  "fox-ep11-10-36kwh-hv-lithium-battery",
]

const ENGINEERING_STANDARDS = [
  {
    title: {
      en: "Factory Barcode Verified",
      ur: "فیکٹری بارکوڈ تصدیق",
    },
    detail: {
      en: "Every Tier-1 panel serial number is verified on site before roof mounting.",
      ur: "ہر ٹیر-1 پینل کا سیریل نمبر چھت پر چڑھانے سے پہلے موقع پر تصدیق کیا جاتا ہے۔",
    },
  },
  {
    title: {
      en: "End-to-End Net Metering",
      ur: "مکمل نیٹ میٹرنگ سہولت",
    },
    detail: {
      en: "Complete SLD drawings, earthing reports, and green-meter filing with KE, IESCO, and LESCO.",
      ur: "سنگل لائن ڈایاگرام، ارتھنگ رپورٹ اور کے الیکٹرک، آئیسکو یا لیسکو گرین میٹر پراسیس۔",
    },
  },
  {
    title: {
      en: "14-Gauge Galvanized Framing",
      ur: "14 گیج گیلوانائزڈ فریم",
    },
    detail: {
      en: "Hot-dip galvanized steel with SS-304 hardware and waterproof roof anchor sealing.",
      ur: "کراچی کی نمی اور بارشوں کے لیے SS-304 نٹ بولٹ اور واٹر پروف سیلنگ والا مضبوط فریم۔",
    },
  },
  {
    title: {
      en: "Local Karachi & Islamabad Offices",
      ur: "کراچی اور اسلام آباد میں مقامی دفاتر",
    },
    detail: {
      en: "Walk-in engineering teams in Bahria Town Karachi (Precinct 4) and Islamabad (PWD).",
      ur: "فوری سروس اور وارنٹی کے لیے بحریہ ٹاؤن کراچی اور اسلام آباد میں مستقل دفاتر۔",
    },
  },
] as const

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
        ? "اسمارٹ سن پاور | پاکستان میں سولر انرجی سولوشنز اور انجینئرنگ"
        : "Smart Sun Power | Solar Energy Solutions & Engineering in Pakistan",
    description:
      typedLocale === "ur"
        ? "اسلام آباد اور بحریہ ٹاؤن کراچی میں گھریلو، کمرشل اور زرعی سولر سولوشنز، نیٹ میٹرنگ اور مستند ٹیر-1 سولر آلات۔"
        : "Turnkey residential, commercial, and agricultural solar solutions, KE/IESCO/LESCO net metering, and verified Fox ESS, Sungrow, and Tier-1 solar hardware across Pakistan.",
    path: "/",
    locale: typedLocale,
    image: "/images/live/live-scene-3.jpg",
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

  const curatedProducts = CURATED_SHOP_SLUGS.map((slug) =>
    PRODUCTS.find((p) => p.slug === slug)
  ).filter((p): p is (typeof PRODUCTS)[number] => Boolean(p))
  const topReviews = REVIEWS.slice(0, 3)
  const featuredGuides = BLOG_POSTS.slice(0, 4)
  const solutionsJsonLd = buildHomeSolutionsJsonLd(
    SOLUTION_SERVICES,
    typedLocale
  )

  return (
    <div className="flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(solutionsJsonLd) }}
      />

      {/* Hero */}
      <section className="relative flex min-h-[60vh] flex-col justify-end overflow-hidden bg-muted lg:min-h-[68vh]">
        <div className="absolute inset-0">
          <ProductImage
            src="/images/live/live-scene-3.jpg"
            alt={
              typedLocale === "ur"
                ? "بحریہ ٹاؤن کراچی میں اسمارٹ سن پاور کی گھریلو سولر تنصیب"
                : "Smart Sun Power residential solar rooftop installation in Bahria Town Karachi"
            }
            kind="hero"
            fit="cover"
            sizes="100vw"
            priority
            className="size-full"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/35 to-background/15"
            aria-hidden="true"
          />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
          <Reveal>
            <div className="flex max-w-2xl flex-col gap-5 border border-border bg-background/95 p-6 backdrop-blur-sm sm:p-10">
              <h1 className="text-[34px] leading-[1.04] font-[450] tracking-[-0.045em] text-foreground sm:text-[46px] lg:text-[52px] rtl:font-medium rtl:tracking-normal rtl:leading-[1.35]">
                {t("heroTitle")}
              </h1>
              <p className="max-w-[50ch] text-base leading-relaxed text-muted-foreground sm:text-lg">
                {t("heroSubtitle")}
              </p>
              <ActionGroup className="pt-1">
                <CalBookingButton
                  label={t("heroCtaPrimary")}
                  variant="default"
                  size="xl"
                  fit="adaptive"
                />
                <Button
                  variant="outline"
                  size="xl"
                  fit="adaptive"
                  render={<Link href="/services" />}
                >
                  {t("heroCtaSecondary")}
                  <ArrowRightIcon
                    data-icon="inline-end"
                    className="rtl:rotate-180"
                    aria-hidden="true"
                  />
                </Button>
              </ActionGroup>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Partner Brands Strip */}
      <section
        aria-label={t("brandsLabel")}
        className="ssp-marquee ssp-marquee-brands-wrap w-full overflow-hidden border-y border-border bg-muted/35 text-foreground"
      >
        <div className="mx-auto flex max-w-7xl flex-col gap-1.5 px-4 pt-5 pb-1.5 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <span className="text-xs font-medium text-muted-foreground">
            {t("brandsLabel")}
          </span>
          <span className="text-xs font-normal text-muted-foreground">
            {typedLocale === "ur"
              ? "فیکٹری بارکوڈ سے تصدیق شدہ اصل آلات"
              : "Tier-1 Factory Barcode Verified"}
          </span>
        </div>

        <div className="ssp-marquee-viewport overflow-hidden pt-2 pb-6">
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
                    className="text-sm text-muted-foreground/40"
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
                    className="text-sm text-muted-foreground/40"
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

      {/* Solar Solutions by Sector: Residential, Commercial, Agricultural */}
      <section className="mx-auto flex w-full max-w-7xl flex-col gap-7 px-4 py-14 sm:px-6 lg:px-8 lg:py-18">
        <Reveal>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-[26px] leading-[1.08] font-[450] tracking-[-0.035em] text-foreground sm:text-[32px] lg:text-[36px] rtl:font-medium rtl:tracking-normal rtl:leading-[1.35]">
              {t("solutionsTitle")}
            </h2>
            <Button
              variant="outline"
              size="default"
              className="hidden sm:inline-flex"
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
        </Reveal>

        <div className="grid gap-x-6 gap-y-10 md:grid-cols-3">
          {SOLUTION_SERVICES.map((solution, idx) => (
            <StaggerItem key={solution.slug} index={idx}>
              <article className="group relative flex h-full min-w-0 flex-col gap-4">
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted">
                  <ProductImage
                    src={solution.image}
                    alt={getLocalized(solution.title, typedLocale)}
                    kind="service"
                    fit="cover"
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="size-full"
                    imageClassName="group-hover:scale-[1.02]"
                  />
                </div>

                <div className="flex flex-1 flex-col gap-2">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium tabular-nums text-muted-foreground">
                    <span className="font-semibold text-foreground">
                      {`${tCommon("startingFrom")} ${formatPkr(solution.startingPricePkr, typedLocale)}`}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{getLocalized(solution.turnaround, typedLocale)}</span>
                  </div>
                  <h3 className="text-xl font-[450] leading-snug tracking-[-0.025em] text-foreground rtl:font-medium rtl:tracking-normal rtl:leading-[1.4]">
                    <Link
                      href={`/services/${solution.slug}`}
                      className="underline-offset-4 after:absolute after:inset-0 group-hover:underline"
                    >
                      {getLocalized(solution.title, typedLocale)}
                    </Link>
                  </h3>
                  <p className="flex-1 text-[15px] leading-relaxed text-muted-foreground">
                    {getLocalized(solution.summary, typedLocale)}
                  </p>
                  <ActionGroup className="relative z-10 pt-2">
                    <Button
                      variant="outline"
                      size="default"
                      fit="mobileFull"
                      render={<Link href={`/services/${solution.slug}`} />}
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

        <Button
          variant="outline"
          size="lg"
          fit="full"
          className="sm:hidden"
          render={<Link href="/services" />}
        >
          {tCommon("viewAll")}
          <ArrowRightIcon
            data-icon="inline-end"
            className="rtl:rotate-180"
            aria-hidden="true"
          />
        </Button>
      </section>

      {/* About Smart Sun Power & Engineering Standards */}
      <section className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 py-14 sm:px-6 lg:px-8 lg:py-18">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-12">
          <Reveal className="lg:col-span-5">
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-muted">
              <ProductImage
                src="/images/scene-solar-engineer.jpg"
                alt={
                  typedLocale === "ur"
                    ? "اسمارٹ سن پاور کے سولر انجینئرز تنصیب کے دوران"
                    : "Smart Sun Power solar engineers installing panels on a Pakistani roof"
                }
                kind="service"
                fit="cover"
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="size-full"
              />
            </div>
          </Reveal>

          <Reveal delay={0.05} className="flex flex-col gap-5 lg:col-span-7">
            <h2 className="text-[26px] leading-[1.08] font-[450] tracking-[-0.035em] text-foreground sm:text-[32px] lg:text-[36px] rtl:font-medium rtl:tracking-normal rtl:leading-[1.35]">
              {t("aboutTitle")}
            </h2>
            <p className="text-[15px] leading-relaxed text-muted-foreground sm:text-base">
              {t("aboutBody")}
            </p>

            <div className="grid gap-x-8 gap-y-5 pt-2 sm:grid-cols-2">
              {ENGINEERING_STANDARDS.map((item) => (
                <div
                  key={item.title.en}
                  className="flex flex-col gap-1 border-t border-border pt-4"
                >
                  <h3 className="text-sm font-medium text-foreground sm:text-[15px]">
                    {getLocalized(item.title, typedLocale)}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {getLocalized(item.detail, typedLocale)}
                  </p>
                </div>
              ))}
            </div>

            <ActionGroup className="pt-2">
              <CalBookingButton
                label={tCommon("bookConsultation")}
                size="lg"
                fit="adaptive"
              />
              <Button
                variant="outline"
                size="lg"
                fit="adaptive"
                render={<Link href="/about" />}
              >
                {t("aboutCta")}
                <ArrowRightIcon
                  data-icon="inline-end"
                  className="rtl:rotate-180"
                  aria-hidden="true"
                />
              </Button>
            </ActionGroup>
          </Reveal>
        </div>
      </section>

      {/* Engineering Services Carousel */}
      <ServicesCarousel heading={t("servicesTitle")} />

      {/* Completed Installations: Bahria Town Karachi & Islamabad */}
      <section className="mx-auto flex w-full max-w-7xl flex-col gap-7 px-4 py-14 sm:px-6 lg:px-8 lg:py-18">
        <Reveal>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-[26px] leading-[1.08] font-[450] tracking-[-0.035em] text-foreground sm:text-[32px] lg:text-[36px] rtl:font-medium rtl:tracking-normal rtl:leading-[1.35]">
              {t("projectsTitle")}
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

        <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {COMPLETED_PROJECTS.map((project, idx) => (
            <StaggerItem key={project.id} index={idx}>
              <article className="flex h-full flex-col gap-3.5">
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-muted">
                  <ProductImage
                    src={project.image}
                    alt={getLocalized(project.title, typedLocale)}
                    kind="service"
                    fit="cover"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="size-full"
                  />
                </div>
                <div className="flex flex-1 flex-col gap-1.5">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-medium text-muted-foreground">
                    <span className="font-semibold tabular-nums text-foreground">
                      {project.capacityLabel}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="truncate">
                      {getLocalized(project.location, typedLocale)}
                    </span>
                  </div>
                  <h3 className="text-base font-[450] leading-snug tracking-[-0.015em] text-foreground rtl:font-medium rtl:tracking-normal">
                    {getLocalized(project.title, typedLocale)}
                  </h3>
                  <p className="flex-1 text-sm leading-relaxed text-muted-foreground">
                    {getLocalized(project.hardwareSummary, typedLocale)}
                  </p>
                  <span className="pt-1 text-xs font-medium tabular-nums text-foreground">
                    {getLocalized(project.monthlyOutput, typedLocale)}
                  </span>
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

      {/* Curated Equipment & Solar Packages Storefront */}
      <section className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-14 sm:px-6 lg:px-8 lg:py-18">
        <Reveal>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-[26px] leading-[1.08] font-[450] tracking-[-0.035em] text-foreground sm:text-[32px] lg:text-[36px] rtl:font-medium rtl:tracking-normal rtl:leading-[1.35]">
              {t("featuredTitle")}
            </h2>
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

        <HomeEquipmentBar />

        <div className="grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4">
          {curatedProducts.map((product, idx) => (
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

      {/* Verified Customer Results */}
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

      {/* Solar Guides */}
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

        <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {featuredGuides.map((post, idx) => (
            <StaggerItem key={post.slug} index={idx}>
              <article className="group relative flex h-full min-w-0 flex-col gap-3.5">
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted">
                  <ProductImage
                    src={post.image}
                    alt={getLocalized(post.title, typedLocale)}
                    kind="guide"
                    fit="cover"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="size-full"
                    imageClassName="group-hover:scale-[1.02]"
                  />
                </div>
                <div className="flex flex-1 flex-col gap-2">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-muted-foreground">
                    <span className="font-medium text-foreground">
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
