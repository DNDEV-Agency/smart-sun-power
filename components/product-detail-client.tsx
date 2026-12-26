"use client"

import { RollingNumber } from "@kitlangton/rolling-number/react"
import {
  HeartIcon,
  MinusIcon,
  PlusIcon,
  ShieldCheckIcon,
  ShoppingBagIcon,
  TruckIcon,
} from "lucide-react"
import { motion } from "motion/react"
import { useLocale, useTranslations } from "next-intl"
import * as React from "react"
import { ViewTransition } from "react"

import { useAuth } from "@/components/auth-provider"
import { WhatsAppIcon } from "@/components/brand-icons"
import { CalBookingButton } from "@/components/cal-booking-trigger"
import { useCart } from "@/components/cart-provider"
import { MarkdownProse } from "@/components/markdown-prose"
import { ProductCard } from "@/components/product-card"
import { ProductImage } from "@/components/product-image"
import { ProductReviewsSection } from "@/components/product-reviews-section"
import { ResponsiveBreadcrumb } from "@/components/responsive-breadcrumb"
import { useProductReviews } from "@/components/reviews-provider"
import { ShareButton } from "@/components/share-button"
import { StarRating } from "@/components/star-rating"
import { Badge } from "@/components/ui/badge"
import { ActionGroup, Button } from "@/components/ui/button"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  createCarouselController,
} from "@/components/ui/carousel"
import {
  Table,
  TableBody,
  TableCell,
  TableRow,
} from "@/components/ui/table"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { UnderlineTabsCarousel } from "@/components/underline-tabs-carousel"
import { toast } from "@/components/ui/toast"
import {
  getCategoryBySlug,
  getLocalized,
  getProductDescriptionMarkdown,
  type Product,
} from "@/data/catalog"
import { useFeedback } from "@/hooks/use-feedback"
import { useRouter } from "@/i18n/navigation"
import type { AppLocale } from "@/i18n/routing"
import { buildWhatsAppUrl, formatPkr } from "@/lib/site-config"
import { cn } from "@/lib/utils"

const PKR_FORMAT: Intl.NumberFormatOptions = { maximumFractionDigits: 0 }

const GALLERY_VIEWS = [
  { en: "Front View", ur: "سامنے کا منظر" },
  { en: "Side & Profile", ur: "سائیڈ ویو" },
  { en: "Ports & Spec Label", ur: "پورٹس اور تفصیل" },
  { en: "Installed Setup", ur: "انسٹالیشن ویو" },
] as const

export function ProductDetailClient({
  product,
  related,
}: {
  product: Product
  related: Product[]
}) {
  const t = useTranslations("product")
  const tCommon = useTranslations("common")
  const tNav = useTranslations("nav")
  const locale = useLocale() as AppLocale
  const router = useRouter()
  const { items, addItem, updateQuantity, setDrawerOpen } = useCart()
  const { isAuthenticated, isWishlisted, toggleWishlist } = useAuth()
  const { getProductStats } = useProductReviews()
  const feedback = useFeedback("pop")

  const [galleryPage, setGalleryPage] = React.useState(1)
  const [relatedController] = React.useState(createCarouselController)
  const selectedImage = galleryPage - 1

  const title = getLocalized(product.name, locale)
  const description = getLocalized(product.description, locale)
  const markdownDescription = React.useMemo(
    () => getProductDescriptionMarkdown(product, locale),
    [product, locale]
  )
  const category = getCategoryBySlug(product.category)
  const topSpecs = product.specs.slice(0, 3)
  const saved = isWishlisted(product.id)
  const reviewStats = getProductStats(product.id)
  const hasReviews = reviewStats.count > 0
  const ratingAvg = reviewStats.average
  const ratingCount = reviewStats.count
  const currencyPrefix = locale === "ur" ? "روپے" : "PKR"
  const cartQty =
    items.find((item) => item.productId === product.id)?.quantity ?? 0
  const displayQty = Math.max(1, cartQty)
  const totalPkr = product.pricePkr * displayQty

  const gallerySlides = React.useMemo(
    () =>
      product.images.map((src, idx) => {
        const view = GALLERY_VIEWS[idx] ?? GALLERY_VIEWS[0]
        return {
          src,
          label: locale === "ur" ? view.ur : view.en,
          toneIndex: idx,
        }
      }),
    [product.images, locale]
  )

  const addPayload = {
    productId: product.id,
    slug: product.slug,
    nameEn: product.name.en,
    nameUr: product.name.ur,
    category: product.category,
    pricePkr: product.pricePkr,
    image: product.images[0],
  }

  const handleAddToCart = () => {
    feedback("pop")
    if (cartQty > 0) {
      setDrawerOpen(true)
      return
    }
    addItem(addPayload, 1)
    toast.success(tCommon("addedToCart"), {
      description: title,
      action: {
        label: locale === "ur" ? "کارٹ دیکھیں" : "View Cart",
        onAction: () => setDrawerOpen(true),
      },
    })
  }

  const handleIncreaseQty = () => {
    feedback("tick")
    if (cartQty === 0) {
      addItem(addPayload, 1)
    } else {
      updateQuantity(product.id, Math.min(99, cartQty + 1))
    }
  }

  const handleDecreaseQty = () => {
    if (cartQty <= 0) return
    feedback(cartQty === 1 ? "toggle" : "tick")
    updateQuantity(product.id, cartQty - 1)
  }

  const handleBuyNow = () => {
    feedback("pop")
    if (cartQty === 0) {
      addItem(addPayload, 1)
    }
    router.push("/checkout")
  }

  const whatsAppHref = buildWhatsAppUrl(
    locale === "ur"
      ? `السلام علیکم اسمارٹ سن پاور، مجھے یہ پروڈکٹ آرڈر کرنی ہے: ${title} (تعداد: ${displayQty})، قیمت: ${formatPkr(totalPkr, "ur")}`
      : `Assalam-o-Alaikum Smart Sun Power, I would like to order: ${title} (Qty: ${displayQty}), Est. Total: ${formatPkr(totalPkr, "en")}`
  )

  const discountPct =
    product.compareAtPkr && product.compareAtPkr > product.pricePkr
      ? Math.round(
          ((product.compareAtPkr - product.pricePkr) / product.compareAtPkr) *
            100
        )
      : 0

  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-12 px-4 py-6 sm:px-6 lg:px-8 lg:py-10">
      <div className="flex flex-col gap-6">
        <ResponsiveBreadcrumb
          items={[
            { label: tNav("home"), href: "/" },
            { label: tNav("shop"), href: "/shop" },
            ...(category
              ? [
                  {
                    label: getLocalized(category.name, locale),
                    href: `/shop/${category.slug}`,
                  },
                ]
              : []),
            { label: title },
          ]}
        />

        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-start lg:gap-12">
          {/* Interactive multi-image gallery powered by shadcn Carousel */}
          <div className="flex min-w-0 flex-col gap-3 md:sticky md:top-20 md:col-span-6 lg:col-span-7">
            <ViewTransition name={`product-image-${product.slug}`}>
              <Carousel
                aria-label={`${title} gallery`}
                page={galleryPage}
                onPageChange={(next, details) => {
                  if (details.reason !== "content-resize") {
                    feedback("tick")
                  }
                  setGalleryPage(next)
                }}
                loop
                className="w-full"
              >
                <CarouselContent>
                  {gallerySlides.map((slide, idx) => (
                    <CarouselItem key={`${slide.src}-${idx}`}>
                      <div className="relative aspect-[4/3] w-full overflow-hidden border border-border/60 bg-white dark:bg-white/95 lg:aspect-square lg:max-h-[540px]">
                        <ProductImage
                          src={slide.src}
                          alt={`${title}: ${slide.label}`}
                          kind={product.category}
                          toneIndex={slide.toneIndex}
                          priority={idx === 0}
                          sizes="(max-width: 768px) 100vw, 50vw"
                          caption={
                            gallerySlides.length > 1
                              ? `${idx + 1} / ${gallerySlides.length}`
                              : undefined
                          }
                          className="size-full"
                        />
                      </div>
                    </CarouselItem>
                  ))}
                </CarouselContent>
                {gallerySlides.length > 1 && (
                  <>
                    <CarouselPrevious
                      placement="inside"
                      aria-label="Previous product image"
                    />
                    <CarouselNext
                      placement="inside"
                      aria-label="Next product image"
                    />
                  </>
                )}
              </Carousel>
            </ViewTransition>

            {gallerySlides.length > 1 && (
              <div className="grid grid-cols-4 gap-2.5">
                {gallerySlides.map((slide, idx) => {
                  const isSelected = idx === selectedImage
                  return (
                    <button
                      key={`${slide.src}-thumb-${idx}`}
                      type="button"
                      aria-label={`${title} ${slide.label}`}
                      aria-pressed={isSelected}
                      onClick={() => {
                        feedback("tick")
                        setGalleryPage(idx + 1)
                      }}
                      className={cn(
                        "relative aspect-square w-full overflow-hidden border transition-[opacity,border-color,transform] duration-150 ease-[var(--ease-out)] active:scale-[0.97]",
                        isSelected
                          ? "border-primary"
                          : "border-border opacity-75 hover:opacity-100"
                      )}
                    >
                      <ProductImage
                        src={slide.src}
                        alt={slide.label}
                        kind={product.category}
                        toneIndex={slide.toneIndex}
                        sizes="120px"
                        className="size-full"
                        imageClassName="p-1.5"
                      />
                      {isSelected && (
                        <motion.span
                          layoutId="pdp-active-thumb"
                          transition={{
                            type: "spring",
                            duration: 0.28,
                            bounce: 0.15,
                          }}
                          className="pointer-events-none absolute inset-0 ring-2 ring-inset ring-primary"
                        />
                      )}
                    </button>
                  )
                })}
              </div>
            )}
          </div>

          <div className="flex min-w-0 flex-col gap-6 md:col-span-6 lg:col-span-5">
            <div className="flex flex-col gap-2.5">
              <div className="flex items-center justify-between gap-3">
                <div className="flex min-w-0 flex-wrap items-center gap-2 text-xs font-medium text-muted-foreground">
                  <span translate="no">{product.brand}</span>
                  <span aria-hidden="true">·</span>
                  <span>{product.capacityLabel}</span>
                </div>

                <div className="flex shrink-0 items-center gap-1.5">
                  {isAuthenticated && (
                    <Tooltip>
                      <TooltipTrigger
                        render={
                          <Button
                            type="button"
                            variant={saved ? "secondary" : "outline"}
                            size="icon-sm"
                            aria-label={saved ? t("savedItem") : t("saveItem")}
                            aria-pressed={saved}
                            onClick={() => {
                              const added = toggleWishlist(product.id)
                              feedback(added ? "pop" : "toggle")
                              toast(
                                added
                                  ? t("addedToSaved")
                                  : t("removedFromSaved"),
                                { description: title }
                              )
                            }}
                          />
                        }
                      >
                        <HeartIcon
                          className={cn(
                            saved && "fill-foreground text-foreground"
                          )}
                          aria-hidden="true"
                        />
                      </TooltipTrigger>
                      <TooltipContent>
                        {saved ? t("savedItem") : t("saveItem")}
                      </TooltipContent>
                    </Tooltip>
                  )}

                  <ShareButton
                    title={title}
                    text={getLocalized(product.shortDescription, locale)}
                    size="icon-sm"
                    variant="outline"
                  />
                </div>
              </div>

              <ViewTransition name={`product-title-${product.slug}`}>
                <h1 className="text-[28px] leading-[1.08] font-[450] tracking-[-0.035em] text-foreground sm:text-[34px] lg:text-[38px] rtl:font-medium rtl:tracking-normal rtl:leading-[1.35]">
                  {title}
                </h1>
              </ViewTransition>

              <a
                href="#reviews"
                className="inline-flex w-fit items-center gap-2 pt-0.5 text-sm text-foreground transition-opacity hover:opacity-75"
              >
                {hasReviews ? (
                  <>
                    <StarRating value={ratingAvg} size="sm" />
                    <span className="font-semibold tabular-nums">
                      {ratingAvg.toFixed(1)}
                    </span>
                    <span className="text-muted-foreground underline underline-offset-4">
                      {t("reviewsCount", { count: ratingCount })}
                    </span>
                  </>
                ) : (
                  <span className="text-muted-foreground underline underline-offset-4">
                    {t("noReviewsYet")}
                  </span>
                )}
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <span className="text-2xl font-semibold tracking-[-0.02em] tabular-nums text-foreground sm:text-3xl">
                {formatPkr(product.pricePkr, locale)}
              </span>
              {product.compareAtPkr && (
                <span className="text-base tabular-nums text-muted-foreground line-through">
                  {formatPkr(product.compareAtPkr, locale)}
                </span>
              )}
              {discountPct > 0 && (
                <Badge variant="default" dir="ltr" className="tabular-nums">
                  -{discountPct}%
                </Badge>
              )}
              <Badge variant={product.inStock ? "secondary" : "outline"}>
                {product.inStock ? tCommon("inStock") : tCommon("outOfStock")}
              </Badge>
            </div>

            <p className="text-[15px] leading-relaxed text-muted-foreground">
              {description}
            </p>

            {topSpecs.length > 0 && (
              <div className="grid grid-cols-3 divide-x divide-border py-1">
                {topSpecs.map((spec, idx) => (
                  <div
                    key={spec.label.en}
                    className={`flex flex-col gap-1 py-2 ${
                      idx === 0 ? "pe-3" : idx === 1 ? "px-3" : "ps-3"
                    }`}
                  >
                    <span className="text-xs font-medium text-muted-foreground">
                      {getLocalized(spec.label, locale)}
                    </span>
                    <span className="text-sm font-medium text-foreground sm:text-[15px]">
                      {getLocalized(spec.value, locale)}
                    </span>
                  </div>
                ))}
              </div>
            )}

            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between gap-4">
                <div className="flex flex-col gap-0.5">
                  <span className="text-sm font-medium text-foreground">
                    {t("quantity")}
                  </span>
                  {cartQty > 0 && (
                    <span className="text-xs text-muted-foreground">
                      {locale === "ur"
                        ? "کارٹ کے ساتھ لائیو منسلک"
                        : "Synced live with your cart"}
                    </span>
                  )}
                </div>
                <div className="inline-flex h-10 items-center gap-1 rounded-4xl border border-foreground/25 bg-background px-1">
                  <Tooltip>
                    <TooltipTrigger
                      render={
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon-sm"
                          disabled={cartQty === 0}
                          aria-label="Decrease product quantity"
                          onClick={handleDecreaseQty}
                        />
                      }
                    >
                      <MinusIcon aria-hidden="true" />
                    </TooltipTrigger>
                    <TooltipContent>
                      {locale === "ur" ? "تعداد کم کریں" : "Decrease quantity"}
                    </TooltipContent>
                  </Tooltip>
                  <span className="min-w-9 text-center text-base font-semibold tabular-nums text-foreground">
                    <RollingNumber value={cartQty} duration={220} />
                  </span>
                  <Tooltip>
                    <TooltipTrigger
                      render={
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon-sm"
                          aria-label="Increase product quantity"
                          onClick={handleIncreaseQty}
                        />
                      }
                    >
                      <PlusIcon aria-hidden="true" />
                    </TooltipTrigger>
                    <TooltipContent>
                      {locale === "ur" ? "تعداد بڑھائیں" : "Increase quantity"}
                    </TooltipContent>
                  </Tooltip>
                </div>
              </div>

              <div className="flex flex-col gap-2.5">
                <Button size="xl" fit="full" onClick={handleAddToCart}>
                  <ShoppingBagIcon data-icon="inline-start" aria-hidden="true" />
                  <span className="inline-flex items-baseline gap-1.5 tabular-nums">
                    <span>
                      {cartQty > 0
                        ? locale === "ur"
                          ? `کارٹ دیکھیں (${cartQty}) ·`
                          : `View Cart (${cartQty}) ·`
                        : `${tCommon("addToCart")} ·`}
                    </span>
                    <span dir="ltr" className="inline-flex items-baseline gap-1">
                      <span>{currencyPrefix}</span>
                      <RollingNumber
                        value={totalPkr}
                        locales="en-PK"
                        format={PKR_FORMAT}
                        duration={280}
                      />
                    </span>
                  </span>
                </Button>
                <ActionGroup layout="split">
                  <Button
                    size="lg"
                    variant="secondary"
                    fit="full"
                    onClick={handleBuyNow}
                  >
                    {tCommon("buyNow")}
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    fit="full"
                    render={
                      <a
                        href={whatsAppHref}
                        target="_blank"
                        rel="noopener noreferrer"
                      />
                    }
                  >
                    <WhatsAppIcon data-icon="inline-start" />
                    {tCommon("orderViaWhatsApp")}
                  </Button>
                </ActionGroup>
                <CalBookingButton
                  label={tCommon("bookConsultation")}
                  variant="outline"
                  size="lg"
                  fit="full"
                />
              </div>
            </div>

            <div className="flex flex-col gap-4 pt-2">
              <div className="flex items-start gap-3">
                <ShieldCheckIcon
                  className="mt-0.5 size-5 shrink-0 text-foreground"
                  aria-hidden="true"
                />
                <div className="flex flex-col gap-0.5">
                  <span className="text-sm font-medium text-foreground">
                    {t("warranty")}
                  </span>
                  <span className="text-sm text-muted-foreground">
                    {getLocalized(product.warranty, locale)}
                  </span>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <TruckIcon
                  className="mt-0.5 size-5 shrink-0 text-foreground"
                  aria-hidden="true"
                />
                <div className="flex flex-col gap-0.5">
                  <span className="text-sm font-medium text-foreground">
                    {t("delivery")}
                  </span>
                  <span className="text-sm leading-relaxed text-muted-foreground">
                    {t("deliveryNote")}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <UnderlineTabsCarousel
        ariaLabel={t("description")}
        items={[
          {
            value: "description",
            label: t("description"),
            content: <MarkdownProse content={markdownDescription} />,
          },
          {
            value: "specs",
            label: t("specifications"),
            content: (
              <div className="max-w-3xl border-y border-border">
                <Table>
                  <TableBody>
                    {product.specs.map((spec) => (
                      <TableRow key={spec.label.en}>
                        <TableCell className="whitespace-normal text-muted-foreground">
                          {getLocalized(spec.label, locale)}
                        </TableCell>
                        <TableCell className="whitespace-normal text-end font-medium text-foreground">
                          {getLocalized(spec.value, locale)}
                        </TableCell>
                      </TableRow>
                    ))}
                    <TableRow>
                      <TableCell className="whitespace-normal text-muted-foreground">
                        {t("warranty")}
                      </TableCell>
                      <TableCell className="whitespace-normal text-end font-medium text-foreground">
                        {getLocalized(product.warranty, locale)}
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </div>
            ),
          },
        ]}
      />

      <ProductReviewsSection product={product} />

      {related.length > 0 && (
        <section className="flex flex-col gap-6 pt-4">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-2xl font-[450] tracking-[-0.03em] text-foreground sm:text-[28px] rtl:font-medium rtl:tracking-normal rtl:leading-[1.35]">
              {t("relatedTitle")}
            </h2>
            <div className="flex items-center gap-1.5 lg:hidden">
              <CarouselPrevious
                controller={relatedController}
                placement="inline"
                aria-label="Previous related product"
              />
              <CarouselNext
                controller={relatedController}
                placement="inline"
                aria-label="Next related product"
              />
            </div>
          </div>
          <Carousel
            aria-label={t("relatedTitle")}
            controller={relatedController}
            align="start"
            slidesPerPage={1}
            className="w-full"
          >
            <CarouselContent>
              {related.map((item) => (
                <CarouselItem
                  key={item.id}
                  className="basis-[72%] sm:basis-1/2 md:basis-1/3 lg:basis-1/4"
                >
                  <ProductCard product={item} />
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
        </section>
      )}
    </div>
  )
}
