"use client"

import {
  CheckCircle2Icon,
  MessageCircleIcon,
  MinusIcon,
  PlusIcon,
  ShieldCheckIcon,
  ShoppingBagIcon,
  StarIcon,
  TruckIcon,
} from "lucide-react"
import { useLocale, useTranslations } from "next-intl"
import * as React from "react"
import { ViewTransition } from "react"

import { CalBookingButton } from "@/components/cal-booking-trigger"
import { useCart } from "@/components/cart-provider"
import { ProductCard } from "@/components/product-card"
import { ProductImage } from "@/components/product-image"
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
import { Card, CardContent } from "@/components/ui/card"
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
  const savings = product.compareAtPkr
    ? product.compareAtPkr - product.pricePkr
    : 0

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
      description: `${quantity} × ${title}`,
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
      ? `السلام علیکم اسمارٹ سن پاور، مجھے یہ پروڈکٹ آرڈر کرنی ہے: ${title} (تعداد: ${quantity}) — قیمت: ${formatPkr(product.pricePkr * quantity, "ur")}`
      : `Assalam-o-Alaikum SmartSunPower, I would like to order: ${title} (Qty: ${quantity}) — Est. Total: ${formatPkr(product.pricePkr * quantity, "en")}`
  )

  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 py-6 sm:px-6 sm:py-10">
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
                <BreadcrumbLink render={<Link href={`/shop/${category.slug}`} />}>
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

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Image gallery with React ViewTransition */}
        <div className="flex flex-col gap-3 lg:col-span-6">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border bg-muted">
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
            <div className="flex gap-2.5 overflow-x-auto pb-1">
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
                    "relative size-20 shrink-0 overflow-hidden rounded-xl border transition-all",
                    selectedImage === idx
                      ? "ring-2 ring-foreground"
                      : "opacity-70 hover:opacity-100"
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

        {/* Purchase panel */}
        <div className="flex flex-col gap-5 lg:col-span-6">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="secondary">{product.brand}</Badge>
            <Badge variant="outline">{product.capacityLabel}</Badge>
            {product.inStock && (
              <Badge variant="secondary">{tCommon("inStock")}</Badge>
            )}
            <span className="ms-auto inline-flex items-center gap-1 text-sm font-medium">
              <StarIcon className="size-4 fill-foreground text-foreground" />
              {product.rating.toFixed(1)}
              <span className="text-muted-foreground">
                ({product.reviewCount})
              </span>
            </span>
          </div>

          <ViewTransition name={`product-title-${product.slug}`}>
            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
              {title}
            </h1>
          </ViewTransition>

          <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
            {description}
          </p>

          <div className="flex flex-wrap items-baseline gap-3">
            <span className="font-mono text-2xl font-bold sm:text-3xl">
              {formatPkr(product.pricePkr, locale)}
            </span>
            {product.compareAtPkr && (
              <span className="font-mono text-base text-muted-foreground line-through">
                {formatPkr(product.compareAtPkr, locale)}
              </span>
            )}
            {savings > 0 && (
              <Badge variant="secondary">
                {t("saveAmount", { amount: formatPkr(savings, locale) })}
              </Badge>
            )}
          </div>

          <Separator />

          {/* Quantity & primary actions */}
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <span className="text-sm font-medium">{t("quantity")}</span>
              <div className="inline-flex items-center rounded-xl border bg-card">
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-sm"
                  aria-label="Decrease product quantity"
                  onClick={() => {
                    feedback("tick")
                    setQuantity((q) => Math.max(1, q - 1))
                  }}
                >
                  <MinusIcon />
                </Button>
                <span className="min-w-10 text-center font-mono text-sm font-semibold">
                  {quantity}
                </span>
                <Button
                  type="button"
                  variant="ghost"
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
              <span className="ms-auto font-mono text-sm text-muted-foreground">
                {formatPkr(product.pricePkr * quantity, locale)}
              </span>
            </div>

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <Button size="lg" onClick={handleAddToCart}>
                <ShoppingBagIcon data-icon="inline-start" />
                {tCommon("addToCart")}
              </Button>
              <Button size="lg" variant="secondary" onClick={handleBuyNow}>
                {tCommon("buyNow")}
              </Button>
            </div>

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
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
                {tCommon("orderViaWhatsApp")}
              </Button>
              <CalBookingButton
                label={tCommon("bookConsultation")}
                variant="outline"
                size="lg"
              />
            </div>
          </div>

          {/* Trust cards */}
          <div className="grid gap-3 sm:grid-cols-2">
            <Card className="p-0">
              <CardContent className="flex items-start gap-3 p-4">
                <ShieldCheckIcon className="mt-0.5 size-5 shrink-0 text-muted-foreground" />
                <div className="flex flex-col gap-1">
                  <span className="text-xs font-semibold">{t("warranty")}</span>
                  <span className="text-xs text-muted-foreground">
                    {getLocalized(product.warranty, locale)}
                  </span>
                </div>
              </CardContent>
            </Card>
            <Card className="p-0">
              <CardContent className="flex items-start gap-3 p-4">
                <TruckIcon className="mt-0.5 size-5 shrink-0 text-muted-foreground" />
                <div className="flex flex-col gap-1">
                  <span className="text-xs font-semibold">{t("delivery")}</span>
                  <span className="text-xs text-muted-foreground">
                    {t("deliveryNote")}
                  </span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Specs & highlights tabs */}
      <Tabs defaultValue="specs" className="w-full">
        <TabsList>
          <TabsTrigger value="specs">{t("specifications")}</TabsTrigger>
          <TabsTrigger value="highlights">{t("highlights")}</TabsTrigger>
        </TabsList>
        <TabsContent value="specs" className="mt-4">
          <Card className="p-0">
            <CardContent className="p-0">
              <Table>
                <TableBody>
                  {product.specs.map((spec) => (
                    <TableRow key={spec.label.en}>
                      <TableCell className="w-2/5 font-medium text-muted-foreground">
                        {getLocalized(spec.label, locale)}
                      </TableCell>
                      <TableCell className="font-medium">
                        {getLocalized(spec.value, locale)}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="highlights" className="mt-4">
          <Card className="p-0">
            <CardContent className="flex flex-col gap-3 p-5">
              {product.highlights.map((item) => (
                <div key={item.en} className="flex items-start gap-2.5 text-sm">
                  <CheckCircle2Icon className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                  <span>{getLocalized(item, locale)}</span>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Related products */}
      {related.length > 0 && (
        <section className="flex flex-col gap-5">
          <h2 className="text-xl font-bold tracking-tight">
            {t("relatedTitle")}
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
