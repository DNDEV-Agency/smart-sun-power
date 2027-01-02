import { ArrowRightIcon } from "lucide-react"
import { getTranslations, setRequestLocale } from "next-intl/server"

import { AboutMetricsSection } from "@/components/home/about-metrics-section"
import { CoverageMapSection } from "@/components/home/coverage-map-section"
import { GuidesSection } from "@/components/home/guides-section"
import { HeroSection } from "@/components/home/hero-section"
import { ReviewsSection } from "@/components/home/reviews-section"
import { SectorsSection } from "@/components/home/sectors-section"
import { ServicesSection } from "@/components/home/services-section"
import {
  HomeVisualModeProvider,
  VisualModeSwitch,
} from "@/components/home/visual-mode-provider"
import { HomeEquipmentBar } from "@/components/home-equipment-bar"
import { ProductCard } from "@/components/product-card"
import { Button } from "@/components/ui/button"
import { SOLUTION_SERVICES } from "@/data/services"
import { Link } from "@/i18n/navigation"
import type { AppLocale } from "@/i18n/routing"
import { buildHomeSolutionsJsonLd, buildPageMetadata } from "@/lib/seo"
import { getCatalogSafe } from "@/lib/storefront"

const CURATED_SHOP_SLUGS = [
  "10kw-ongrid-net-metering-package",
  "fox-10kw-on-grid-solar-inverter",
  "sungrow-sh10rt-20-10kw-3phase-hybrid",
  "fox-ep11-10-36kwh-hv-lithium-battery",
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

  const { products } = await getCatalogSafe()
  const curatedBySlug = CURATED_SHOP_SLUGS.map((slug) =>
    products.find((p) => p.slug === slug)
  ).filter((p): p is (typeof products)[number] => Boolean(p))
  const curatedIds = new Set(curatedBySlug.map((p) => p.id))
  const featuredFill = products.filter(
    (p) => p.featured && !curatedIds.has(p.id)
  )
  const featuredIds = new Set([
    ...curatedIds,
    ...featuredFill.map((p) => p.id),
  ])
  const restFill = products.filter((p) => !featuredIds.has(p.id))
  const curatedProducts = [...curatedBySlug, ...featuredFill, ...restFill].slice(
    0,
    4
  )
  const solutionsJsonLd = buildHomeSolutionsJsonLd(
    SOLUTION_SERVICES,
    typedLocale
  )

  return (
    <HomeVisualModeProvider>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(solutionsJsonLd) }}
      />

      {/* 1. Hero (Vibrant Flame Orange + Animated Microillustration Day/Night Stage) */}
      <HeroSection />

      {/* 2. About Smart Sun Power & Engineering Metrics (No Product Brands) */}
      <AboutMetricsSection />

      {/* 3. Sector Solutions (2-col alternating split rows with animated SVG / Photo Placeholder toggle) */}
      <SectorsSection />

      {/* 4. Engineering Services (5 hover-animated unDraw cards) */}
      <ServicesSection />

      {/* 5. Solar Equipment & Packages (Preserved as requested, no fade-in wrappers) */}
      <section className="ssp-deferred-section mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-14 sm:px-6 lg:px-8 lg:py-18">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-[28px] leading-[1.08] font-semibold tracking-[-0.035em] text-foreground sm:text-[34px] lg:text-[38px] rtl:font-[family-name:var(--font-urdu)] rtl:leading-[1.35] rtl:tracking-normal">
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

        <HomeEquipmentBar />

        <div className="grid grid-cols-2 gap-x-3.5 gap-y-10 sm:gap-x-5 lg:grid-cols-4">
          {curatedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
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

      {/* 6. 5.0 Star Reviews on Google */}
      <ReviewsSection locale={typedLocale} />

      {/* 7. Solar Guides & Local Insights */}
      <GuidesSection />

      {/* 8. Interactive Pakistan Office Coverage Map (links directly to Google Maps) */}
      <CoverageMapSection />

      {/* Temp Visual Mode Switch (SVG vs Photo Placeholders) */}
      <VisualModeSwitch />
    </HomeVisualModeProvider>
  )
}
