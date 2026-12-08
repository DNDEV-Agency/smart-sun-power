"use client"

import { PlusIcon, StarIcon } from "lucide-react"
import { useLocale, useTranslations } from "next-intl"
import { ViewTransition } from "react"

import { useCart } from "@/components/cart-provider"
import { ProductImage } from "@/components/product-image"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { toast } from "@/components/ui/toast"
import { getLocalized, type Product } from "@/data/catalog"
import { useFeedback } from "@/hooks/use-feedback"
import { Link } from "@/i18n/navigation"
import type { AppLocale } from "@/i18n/routing"
import { formatPkr } from "@/lib/site-config"

export function ProductCard({
  product,
  priority = false,
}: {
  product: Product
  priority?: boolean
}) {
  const tCommon = useTranslations("common")
  const locale = useLocale() as AppLocale
  const { addItem, setDrawerOpen } = useCart()
  const feedback = useFeedback("pop")

  const title = getLocalized(product.name, locale)
  const shortDesc = getLocalized(product.shortDescription, locale)

  const handleQuickAdd = (event: React.MouseEvent) => {
    event.preventDefault()
    event.stopPropagation()
    feedback("pop")
    addItem({
      productId: product.id,
      slug: product.slug,
      nameEn: product.name.en,
      nameUr: product.name.ur,
      category: product.category,
      pricePkr: product.pricePkr,
      image: product.images[0],
    })
    toast.success(tCommon("addedToCart"), {
      description: title,
      action: {
        label: locale === "ur" ? "کارٹ دیکھیں" : "View Cart",
        onAction: () => setDrawerOpen(true),
      },
    })
  }

  return (
    <Card className="group flex h-full flex-col overflow-hidden p-0 transition-shadow hover:shadow-md">
      <Link
        href={`/products/${product.slug}`}
        className="relative block aspect-[4/3] w-full overflow-hidden bg-muted"
      >
        <ViewTransition name={`product-image-${product.slug}`}>
          <ProductImage
            src={product.images[0]}
            alt={title}
            priority={priority}
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="size-full"
            imageClassName="transition-transform duration-500 group-hover:scale-105"
          />
        </ViewTransition>
        <div className="pointer-events-none absolute inset-x-3 top-3 flex items-center justify-between gap-2">
          {product.badge ? (
            <Badge variant="default" className="shadow-xs">
              {getLocalized(product.badge, locale)}
            </Badge>
          ) : (
            <span />
          )}
          <Badge
            variant="secondary"
            className="bg-background/85 backdrop-blur-xs"
          >
            {product.capacityLabel}
          </Badge>
        </div>
      </Link>

      <CardContent className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
          <span className="font-medium">{product.brand}</span>
          <span className="inline-flex items-center gap-1">
            <StarIcon className="size-3.5 fill-foreground text-foreground" />
            <span>{product.rating.toFixed(1)}</span>
            <span>({product.reviewCount})</span>
          </span>
        </div>

        <Link href={`/products/${product.slug}`} className="block">
          <ViewTransition name={`product-title-${product.slug}`}>
            <h3 className="line-clamp-2 text-base font-semibold leading-snug tracking-tight group-hover:underline">
              {title}
            </h3>
          </ViewTransition>
        </Link>

        <p className="line-clamp-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">
          {shortDesc}
        </p>
      </CardContent>

      <CardFooter className="mt-auto flex items-center justify-between gap-2 border-t px-4 py-3">
        <div className="flex flex-col">
          <span className="font-mono text-sm font-bold sm:text-base">
            {formatPkr(product.pricePkr, locale)}
          </span>
          {product.compareAtPkr && (
            <span className="font-mono text-xs text-muted-foreground line-through">
              {formatPkr(product.compareAtPkr, locale)}
            </span>
          )}
        </div>

        <Button
          type="button"
          size="sm"
          aria-label={`${tCommon("addToCart")} ${title}`}
          onClick={handleQuickAdd}
        >
          <PlusIcon data-icon="inline-start" />
          <span className="hidden sm:inline">{tCommon("addToCart")}</span>
          <span className="sm:hidden">{locale === "ur" ? "شامل" : "Add"}</span>
        </Button>
      </CardFooter>
    </Card>
  )
}
