"use client"

import {
  CheckCircle2Icon,
  MinusIcon,
  PlusIcon,
  ShieldCheckIcon,
  ShoppingBagIcon,
  TruckIcon,
} from "lucide-react"
import { useLocale, useTranslations } from "next-intl"
import * as React from "react"
import { ViewTransition } from "react"

import { WhatsAppIcon } from "@/components/brand-icons"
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
      ? `السلام علیکم اسمارٹ سن پاور، مجھے یہ پروڈکٹ آرڈر کرنی ہے: ${title} (تعداد: ${quantity})، قیمت: ${formatPkr(product.pricePkr * quantity, "ur")}`
      : `Assalam-o-Alaikum Smart Sun Power, I would like to order: ${title} (Qty: ${quantity}), Est. Total: ${formatPkr(product.pricePkr * quantity, "en")}`
  )

  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-12 px-4 py-6 sm:px-6 lg:px-8 lg:py-10">
      <div className="flex flex-col gap-6">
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

        <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          <div className="lg:sticky lg:top-20 lg:col-span-7">
            <div className="relative aspect-square w-full overflow-hidden bg-muted">
              <ViewTransition name={`product-image-${product.slug}`}>
                <ProductImage
                  src={product.images[0]}
                  alt={title}
                  kind={product.category}
                  className="size-full"
                />
              </ViewTransition>
            </div>
          </div>

          <div className="flex flex-col gap-6 lg:col-span-5">
            <div className="flex flex-col gap-2">
              <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                <span translate="no">{product.brand}</span>
                <span aria-hidden="true">·</span>
                <span>{product.capacityLabel}</span>
              </div>
              <ViewTransition name={`product-title-${product.slug}`}>
                <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                  {title}
                </h1>
              </ViewTransition>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <span className="text-2xl font-semibold tabular-nums text-foreground">
                {formatPkr(product.pricePkr, locale)}
              </span>
              {product.compareAtPkr && (
                <span className="text-base tabular-nums text-muted-foreground line-through">
                  {formatPkr(product.compareAtPkr, locale)}
                </span>
              )}
              <Badge variant={product.inStock ? "secondary" : "outline"}>
                {product.inStock ? tCommon("inStock") : tCommon("outOfStock")}
              </Badge>
            </div>

            <p className="text-sm leading-relaxed text-muted-foreground">
              {description}
            </p>

            {topSpecs.length > 0 && (
              <div className="grid grid-cols-3 divide-x divide-border border-y border-border">
                {topSpecs.map((spec, idx) => (
                  <div
                    key={spec.label.en}
                    className={`flex flex-col gap-1 py-3.5 ${
                      idx === 0 ? "pe-3" : idx === 1 ? "px-3" : "ps-3"
                    }`}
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
                    <MinusIcon aria-hidden="true" />
                  </Button>
                  <span className="min-w-8 text-center text-sm font-medium tabular-nums">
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
                    <PlusIcon aria-hidden="true" />
                  </Button>
                </div>
              </div>

              <div className="flex flex-col gap-2.5">
                <Button
                  size="lg"
                  onClick={handleAddToCart}
                  className="w-full"
                >
                  <ShoppingBagIcon data-icon="inline-start" aria-hidden="true" />
                  <span className="tabular-nums">
                    {tCommon("addToCart")} ·{" "}
                    {formatPkr(product.pricePkr * quantity, locale)}
                  </span>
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
                    <WhatsAppIcon
                      data-icon="inline-start"
                    />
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

            <div className="divide-y divide-border border-y border-border">
              <div className="flex items-start gap-3 py-4">
                <ShieldCheckIcon
                  className="mt-0.5 size-4 shrink-0 text-muted-foreground"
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
              <div className="flex items-start gap-3 py-4">
                <TruckIcon
                  className="mt-0.5 size-4 shrink-0 text-muted-foreground"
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

      <Separator />

      <Tabs defaultValue="specs" className="w-full">
        <TabsList variant="line">
          <TabsTrigger value="specs">{t("specifications")}</TabsTrigger>
          <TabsTrigger value="highlights">{t("highlights")}</TabsTrigger>
        </TabsList>

        <TabsContent value="specs" className="mt-6">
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
        </TabsContent>

        <TabsContent value="highlights" className="mt-6">
          <div className="flex max-w-2xl flex-col gap-3.5">
            {product.highlights.map((item) => (
              <div
                key={item.en}
                className="flex items-start gap-3 text-sm sm:text-base"
              >
                <CheckCircle2Icon
                  className="mt-1 size-4 shrink-0 text-muted-foreground"
                  aria-hidden="true"
                />
                <span className="leading-relaxed text-foreground">
                  {getLocalized(item, locale)}
                </span>
              </div>
            ))}
          </div>
        </TabsContent>
      </Tabs>

      {related.length > 0 && (
        <section className="flex flex-col gap-6 border-t border-border pt-10">
          <h2 className="text-lg font-semibold tracking-tight text-foreground">
            {t("relatedTitle")}
          </h2>
          <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 lg:grid-cols-4">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
