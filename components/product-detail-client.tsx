"use client"

import {
  CheckCircle2Icon,
  MessageCircleIcon,
  MinusIcon,
  PlusIcon,
  ShieldCheckIcon,
  ShoppingBagIcon,
  TruckIcon,
} from "lucide-react"
import { useLocale, useTranslations } from "next-intl"
import * as React from "react"
import { ViewTransition } from "react"

import { CalBookingButton } from "@/components/cal-booking-trigger"
import { useCart } from "@/components/cart-provider"
import { ProductCard } from "@/components/product-card"
import { ProductImage } from "@/components/product-image"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import {
  Table,
  TableBody,
  TableCell,
  TableRow,
} from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { toast } from "@/components/ui/toast"
import {
  getCategoryBySlug,
  getLocalized,
  type Product,
} from "@/data/catalog"
import { useFeedback } from "@/hooks/use-feedback"
import { Link, useRouter } from "@/i18n/navigation"
import type { AppLocale } from "@/i18n/routing"
import { buildWhatsAppUrl, formatPkr } from "@/lib/site-config"
import { cn } from "@/lib/utils"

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
  const { addItem, setDrawerOpen } = useCart()
  const feedback = useFeedback("pop")

  const [selectedImage, setSelectedImage] = React.useState(0)
  const [quantity, setQuantity] = React.useState(1)

  const title = getLocalized(product.name, locale)
  const description = getLocalized(product.description, locale)
  const category = getCategoryBySlug(product.category)
  const topSpecs = product.specs.slice(0, 3)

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
    addItem(addPayload, quantity)
    toast.success(tCommon("addedToCart"), {
      description: `${quantity} x ${title}`,
      action: {
        label: locale === "ur" ? "کارٹ دیکھیں" : "View Cart",
        onAction: () => setDrawerOpen(true),
      },
    })
  }

  const handleBuyNow = () => {
    feedback("pop")
    addItem(addPayload, quantity)
    router.push("/checkout")
  }

  const whatsAppHref = buildWhatsAppUrl(
    locale === "ur"
      ? `السلام علیکم اسمارٹ سن پاور، مجھے یہ پروڈکٹ آرڈر کرنی ہے: ${title} (تعداد: ${quantity})، قیمت: ${formatPkr(product.pricePkr * quantity, "ur")}`
      : `Assalam-o-Alaikum SmartSunPower, I would like to order: ${title} (Qty: ${quantity}), Est. Total: ${formatPkr(product.pricePkr * quantity, "en")}`
  )

  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-14 px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      <div className="flex flex-col gap-8">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink render={<Link href="/" />}>
                {tNav("home")}
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink render={<Link href="/shop" />}>
                {tNav("shop")}
              </BreadcrumbLink>
            </BreadcrumbItem>
            {category && (
              <>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbLink
                    render={<Link href={`/shop/${category.slug}`} />}
                  >
                    {getLocalized(category.name, locale)}
                  </BreadcrumbLink>
                </BreadcrumbItem>
              </>
            )}
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>{title}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <div className="flex flex-col gap-10 lg:grid lg:grid-cols-12 lg:items-start lg:gap-14">
          <div className="flex flex-col gap-4 lg:sticky lg:top-24 lg:col-span-6">
            <div className="relative aspect-square w-full overflow-hidden rounded-3xl bg-secondary">
              <ViewTransition name={`product-image-${product.slug}`}>
                <ProductImage
                  src={product.images[selectedImage] ?? product.images[0]}
                  alt={title}
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="size-full"
                />
              </ViewTransition>
            </div>
            {product.images.length > 1 && (
              <div className="flex gap-3 overflow-x-auto pb-1">
                {product.images.map((img, idx) => (
                  <button
                    key={img + idx}
                    type="button"
                    aria-label={`View image ${idx + 1} for ${title}`}
                    onClick={() => {
                      feedback("tick")
                      setSelectedImage(idx)
                    }}
                    className={cn(
                      "relative size-20 shrink-0 overflow-hidden rounded-xl bg-secondary transition-opacity",
                      selectedImage === idx
                        ? "ring-2 ring-foreground"
                        : "opacity-65 hover:opacity-100"
                    )}
                  >
                    <ProductImage
                      src={img}
                      alt={`${title} ${idx + 1}`}
                      sizes="80px"
                      className="size-full"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="flex flex-col gap-6 lg:col-span-6">
            <div className="flex flex-col gap-2">
              <p className="text-xs font-medium tracking-widest text-muted-foreground uppercase">
                {product.brand} · {product.capacityLabel}
              </p>
              <ViewTransition name={`product-title-${product.slug}`}>
                <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                  {title}
                </h1>
              </ViewTransition>
            </div>

            <div className="flex flex-wrap items-baseline gap-3">
              <span className="font-mono text-2xl font-semibold tabular-nums sm:text-3xl">
                {formatPkr(product.pricePkr, locale)}
              </span>
              {product.compareAtPkr && (
                <span className="font-mono text-base tabular-nums text-muted-foreground line-through">
                  {formatPkr(product.compareAtPkr, locale)}
                </span>
              )}
              <span className="text-xs font-medium text-muted-foreground">
                {product.inStock ? tCommon("inStock") : tCommon("outOfStock")}
              </span>
            </div>

            <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
              {description}
            </p>

            {topSpecs.length > 0 && (
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {topSpecs.map((spec) => (
                  <div
                    key={spec.label.en}
                    className="flex flex-col gap-1 rounded-2xl bg-muted/60 p-3.5"
                  >
                    <span className="text-xs text-muted-foreground">
                      {getLocalized(spec.label, locale)}
                    </span>
                    <span className="text-sm font-medium text-foreground">
                      {getLocalized(spec.value, locale)}
                    </span>
                  </div>
                ))}
              </div>
            )}

            <Separator />

            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between gap-4">
                <span className="text-sm font-medium text-foreground">
                  {t("quantity")}
                </span>
                <div className="inline-flex items-center gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    size="icon-sm"
                    aria-label="Decrease product quantity"
                    onClick={() => {
                      feedback("tick")
                      setQuantity((q) => Math.max(1, q - 1))
                    }}
                  >
                    <MinusIcon />
                  </Button>
                  <span className="min-w-8 text-center font-mono text-sm font-medium tabular-nums">
                    {quantity}
                  </span>
                  <Button
                    type="button"
                    variant="outline"
                    size="icon-sm"
                    aria-label="Increase product quantity"
                    onClick={() => {
                      feedback("tick")
                      setQuantity((q) => Math.min(50, q + 1))
                    }}
                  >
                    <PlusIcon />
                  </Button>
                </div>
              </div>

              <div className="flex flex-col gap-2.5">
                <Button
                  size="lg"
                  onClick={handleAddToCart}
                  className="w-full"
                >
                  <ShoppingBagIcon data-icon="inline-start" />
                  {tCommon("addToCart")} ·{" "}
                  {formatPkr(product.pricePkr * quantity, locale)}
                </Button>
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  <Button
                    size="lg"
                    variant="secondary"
                    onClick={handleBuyNow}
                    className="w-full"
                  >
                    {tCommon("buyNow")}
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    className="w-full"
                    render={
                      <a
                        href={whatsAppHref}
                        target="_blank"
                        rel="noopener noreferrer"
                      />
                    }
                  >
                    <MessageCircleIcon data-icon="inline-start" />
                    {tCommon("orderViaWhatsApp")}
                  </Button>
                </div>
                <CalBookingButton
                  label={tCommon("bookConsultation")}
                  variant="ghost"
                  size="sm"
                  className="w-fit"
                />
              </div>
            </div>

            <Separator />

            <div className="grid gap-6 sm:grid-cols-2">
              <div className="flex items-start gap-3">
                <ShieldCheckIcon className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                <div className="flex flex-col gap-1">
                  <span className="text-xs font-medium text-foreground">
                    {t("warranty")}
                  </span>
                  <span className="text-xs leading-relaxed text-muted-foreground">
                    {getLocalized(product.warranty, locale)}
                  </span>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <TruckIcon className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                <div className="flex flex-col gap-1">
                  <span className="text-xs font-medium text-foreground">
                    {t("delivery")}
                  </span>
                  <span className="text-xs leading-relaxed text-muted-foreground">
                    {t("deliveryNote")}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Separator />

      <Tabs defaultValue="specs" className="w-full">
        <TabsList>
          <TabsTrigger value="specs">{t("specifications")}</TabsTrigger>
          <TabsTrigger value="highlights">{t("highlights")}</TabsTrigger>
        </TabsList>

        <TabsContent value="specs" className="mt-8">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="min-w-0 rounded-3xl bg-muted/40 p-5 sm:p-8 lg:col-span-7">
              <h2 className="mb-4 text-lg font-semibold tracking-tight text-foreground">
                {title}
              </h2>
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
            <div className="relative aspect-square w-full min-w-0 overflow-hidden rounded-3xl bg-secondary lg:col-span-5">
              <ProductImage
                src={product.images[0]}
                alt={title}
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="size-full"
              />
            </div>
          </div>
        </TabsContent>

        <TabsContent value="highlights" className="mt-8">
          <div className="flex max-w-2xl flex-col gap-4">
            {product.highlights.map((item) => (
              <div key={item.en} className="flex items-start gap-3 text-sm sm:text-base">
                <CheckCircle2Icon className="mt-1 size-4 shrink-0 text-muted-foreground" />
                <span className="leading-relaxed text-foreground">
                  {getLocalized(item, locale)}
                </span>
              </div>
            ))}
          </div>
        </TabsContent>
      </Tabs>

      {related.length > 0 && (
        <>
          <Separator />
          <section className="flex flex-col gap-8">
            <h2 className="text-2xl font-semibold tracking-tight">
              {t("relatedTitle")}
            </h2>
            <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </section>
        </>
      )}
    </div>
  )
}
