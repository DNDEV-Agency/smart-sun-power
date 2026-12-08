import { ArrowRightIcon, MessageCircleIcon } from "lucide-react"
import { getTranslations, setRequestLocale } from "next-intl/server"

import { CalBookingButton } from "@/components/cal-booking-trigger"
import { ProductCard } from "@/components/product-card"
import { ProductImage } from "@/components/product-image"
import { SolarCalculator } from "@/components/solar-calculator"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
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
        ? "اسمارٹ سن پاور | پاکستان میں سولر آلات اور انجینئرنگ"
        : "SmartSunPower | Solar Equipment & Engineering in Pakistan",
    description:
      typedLocale === "ur"
        ? "پاکستان میں اصلی این-ٹائپ سولر پینلز، ہائبرڈ انورٹرز، لیتھیم بیٹریاں اور 5 تا 15 کلو واٹ سولر پیکجز۔"
        : "Original Tier-1 N-Type solar panels, IP65 hybrid inverters, lithium batteries, and installed 5kW to 15kW solar packages across Pakistan.",
    path: "/",
    locale: typedLocale,
    image: "/images/hero-residential-solar.jpg",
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

  const featuredProducts = PRODUCTS.filter((p) => p.featured).slice(0, 6)
  const topReviews = REVIEWS.slice(0, 3)
  const latestPosts = BLOG_POSTS.slice(0, 3)

  const whatsAppHref = buildWhatsAppUrl(
    typedLocale === "ur"
      ? "السلام علیکم اسمارٹ سن پاور، مجھے اپنے گھر کے لیے سولر کوٹیشن درکار ہے۔"
      : "Assalam-o-Alaikum SmartSunPower, I would like a solar quotation for my home."
  )

  return (
    <div className="flex flex-col pb-20">
      <section className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className="flex flex-col gap-6 lg:col-span-6">
            <p className="text-xs font-medium tracking-widest text-muted-foreground uppercase">
              {t("eyebrow")}
            </p>
            <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-[3.35rem] lg:leading-[1.06]">
              {t("heroTitle")}
            </h1>
            <p className="max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg">
              {t("heroSubtitle")}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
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
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl bg-secondary">
              <ProductImage
                src="/images/hero-residential-solar.jpg"
                alt={t("heroTitle")}
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="size-full"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div className="flex flex-col gap-1.5">
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              {t("categoriesTitle")}
            </h2>
            <p className="text-sm text-muted-foreground sm:text-base">
              {t("categoriesSubtitle")}
            </p>
          </div>
          <Button
            variant="ghost"
            size="sm"
            render={<Link href="/shop" />}
            className="w-fit"
          >
            {tCommon("viewAll")}
            <ArrowRightIcon
              data-icon="inline-end"
              className="rtl:rotate-180"
            />
          </Button>
        </div>

        <div className="grid grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-3 lg:grid-cols-5">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.slug}
              href={`/shop/${cat.slug}`}
              className="group flex flex-col gap-3"
            >
              <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-secondary">
                <ProductImage
                  src={cat.image}
                  alt={getLocalized(cat.name, typedLocale)}
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                  className="size-full"
                  imageClassName="transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex flex-col gap-0.5">
                <h3 className="text-sm font-medium text-foreground underline-offset-4 group-hover:underline">
                  {getLocalized(cat.name, typedLocale)}
                </h3>
                <p className="line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                  {getLocalized(cat.description, typedLocale)}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 py-12 sm:px-6 lg:px-8 lg:py-20">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div className="flex flex-col gap-1.5">
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              {t("featuredTitle")}
            </h2>
            <p className="text-sm text-muted-foreground sm:text-base">
              {t("featuredSubtitle")}
            </p>
          </div>
          <Button
            variant="outline"
            size="sm"
            render={<Link href="/shop" />}
            className="w-fit"
          >
            {tCommon("viewAll")}
            <ArrowRightIcon
              data-icon="inline-end"
              className="rtl:rotate-180"
            />
          </Button>
        </div>

        <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {featuredProducts.map((product, index) => (
            <ProductCard
              key={product.id}
              product={product}
              priority={index < 3}
            />
          ))}
        </div>
      </section>

      <Separator />

      <section className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="flex flex-col gap-6 lg:col-span-5">
            <div className="flex flex-col gap-2">
              <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                {t("servicesTitle")}
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                {t("servicesSubtitle")}
              </p>
            </div>
            <div className="relative aspect-[16/11] w-full overflow-hidden rounded-2xl bg-secondary">
              <ProductImage
                src="/images/scene-solar-engineer.jpg"
                alt={t("servicesTitle")}
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="size-full"
              />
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

          <div className="flex flex-col lg:col-span-7">
            {SERVICES.map((service, index) => (
              <div key={service.slug}>
                {index > 0 && <Separator />}
                <Link
                  href={`/services/${service.slug}`}
                  className="group flex flex-col justify-between gap-2 py-6 transition-colors sm:flex-row sm:items-center sm:gap-6"
                >
                  <div className="flex flex-col gap-1">
                    <h3 className="text-base font-medium text-foreground underline-offset-4 group-hover:underline sm:text-lg">
                      {getLocalized(service.title, typedLocale)}
                    </h3>
                    <p className="max-w-xl text-sm leading-relaxed text-muted-foreground">
                      {getLocalized(service.summary, typedLocale)}
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-3">
                    <span className="font-mono text-xs font-medium tabular-nums text-muted-foreground">
                      {service.startingPricePkr === 0
                        ? tCommon("free")
                        : `${tCommon("startingFrom")} ${formatPkr(service.startingPricePkr, typedLocale)}`}
                    </span>
                    <ArrowRightIcon className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 rtl:rotate-180" />
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Separator />

      <section className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 py-14 sm:px-6 lg:px-8 lg:py-24">
        <div className="flex flex-col gap-1.5">
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            {t("calculatorTitle")}
          </h2>
          <p className="max-w-2xl text-sm text-muted-foreground sm:text-base">
            {t("calculatorSubtitle")}
          </p>
        </div>
        <SolarCalculator compact />
      </section>

      <Separator />

      <section className="mx-auto flex w-full max-w-7xl flex-col gap-10 px-4 py-14 sm:px-6 lg:px-8 lg:py-24">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div className="flex flex-col gap-1.5">
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              {t("reviewsTitle")}
            </h2>
            <p className="text-sm text-muted-foreground sm:text-base">
              {t("reviewsSubtitle")}
            </p>
          </div>
          <Button
            variant="ghost"
            size="sm"
            render={<Link href="/reviews" />}
            className="w-fit"
          >
            {tCommon("viewAll")}
            <ArrowRightIcon
              data-icon="inline-end"
              className="rtl:rotate-180"
            />
          </Button>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {topReviews.map((rev) => (
            <article
              key={rev.id}
              className="flex flex-col justify-between gap-6 border-t pt-6"
            >
              <div className="flex flex-col gap-3">
                <p className="text-xs font-medium text-muted-foreground">
                  {getLocalized(rev.systemInstalled, typedLocale)}
                </p>
                <p className="text-sm leading-relaxed text-foreground sm:text-base">
                  “{getLocalized(rev.quote, typedLocale)}”
                </p>
              </div>
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between border-t pt-3 font-mono text-xs tabular-nums">
                  <span className="text-muted-foreground line-through">
                    {formatPkr(rev.beforeBillPkr, typedLocale)}
                  </span>
                  <span className="font-semibold text-foreground">
                    {rev.afterBillPkr < 0
                      ? `${formatPkr(Math.abs(rev.afterBillPkr), typedLocale)} CR`
                      : formatPkr(rev.afterBillPkr, typedLocale)}
                  </span>
                </div>
                <div className="flex flex-col">
                  <span className="text-sm font-medium text-foreground">
                    {rev.customerName}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {getLocalized(rev.city, typedLocale)}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <Separator />

      <section className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 py-14 sm:px-6 lg:px-8 lg:py-24">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div className="flex flex-col gap-1.5">
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              {t("blogTitle")}
            </h2>
            <p className="text-sm text-muted-foreground sm:text-base">
              {t("blogSubtitle")}
            </p>
          </div>
          <Button
            variant="ghost"
            size="sm"
            render={<Link href="/blog" />}
            className="w-fit"
          >
            {tCommon("viewAll")}
            <ArrowRightIcon
              data-icon="inline-end"
              className="rtl:rotate-180"
            />
          </Button>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {latestPosts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group flex flex-col gap-3.5"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-secondary">
                <ProductImage
                  src={post.image}
                  alt={getLocalized(post.title, typedLocale)}
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="size-full"
                  imageClassName="transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <p className="text-xs text-muted-foreground">
                  {getLocalized(post.category, typedLocale)} ·{" "}
                  {post.readTimeMin} {tCommon("minRead")}
                </p>
                <h3 className="text-base font-medium leading-snug text-foreground underline-offset-4 group-hover:underline">
                  {getLocalized(post.title, typedLocale)}
                </h3>
                <p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                  {getLocalized(post.excerpt, typedLocale)}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-8 rounded-3xl bg-primary px-6 py-10 text-primary-foreground sm:px-10 sm:py-14 lg:flex-row lg:items-center">
          <div className="flex max-w-xl flex-col gap-2">
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              {t("ctaBannerTitle")}
            </h2>
            <p className="text-sm leading-relaxed text-primary-foreground/80 sm:text-base">
              {t("ctaBannerSubtitle")}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <CalBookingButton
              label={tCommon("bookConsultation")}
              variant="secondary"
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
        </div>
      </section>
    </div>
  )
}
