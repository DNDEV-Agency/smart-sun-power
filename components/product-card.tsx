"use client"

import { PlusIcon } from "lucide-react"
import { useLocale, useTranslations } from "next-intl"
import * as React from "react"
import { ViewTransition } from "react"

import { useCart } from "@/components/cart-provider"
import { ProductImage } from "@/components/product-image"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { toast } from "@/components/ui/toast"
import { getLocalized, type Product } from "@/data/catalog"
import { useFeedback } from "@/hooks/use-feedback"
import { Link } from "@/i18n/navigation"
import type { AppLocale } from "@/i18n/routing"
import { formatPkr } from "@/lib/site-config"

export function ProductCard({
  product,
}: {
  product: Product
  priority?: boolean
}) {
  const tCommon = useTranslations("common")
  const locale = useLocale() as AppLocale
  const { addItem, setDrawerOpen } = useCart()
  const feedback = useFeedback("pop")

  const title = getLocalized(product.name, locale)
  const discountPct =
    product.compareAtPkr && product.compareAtPkr > product.pricePkr
      ? Math.round(
          ((product.compareAtPkr - product.pricePkr) / product.compareAtPkr) *
            100
        )
      : 0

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
    <article className="group relative flex h-full flex-col">
      <div className="relative aspect-square w-full overflow-hidden bg-muted">
        <ViewTransition name={`product-image-${product.slug}`}>
          <ProductImage
            src={product.images[0]}
            alt={title}
            kind={product.category}
            className="size-full group-hover:bg-accent"
          />
        </ViewTransition>
        {(discountPct > 0 || product.badge) && (
          <div className="pointer-events-none absolute inset-x-2.5 top-2.5 z-10 flex flex-wrap items-center justify-between gap-1.5">
            {discountPct > 0 ? (
              <Badge variant="default" className="tabular-nums">
                -{discountPct}%
              </Badge>
            ) : (
              <span />
            )}
            {product.badge && (
              <Badge variant="secondary">
                {getLocalized(product.badge, locale)}
              </Badge>
            )}
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-1.5 py-3">
        <ViewTransition name={`product-title-${product.slug}`}>
          <h3 className="line-clamp-1 text-sm font-medium text-foreground">
            <Link
              href={`/products/${product.slug}`}
              className="underline-offset-4 after:absolute after:inset-0 group-hover:underline"
            >
              {title}
            </Link>
          </h3>
        </ViewTransition>

        <div className="flex items-end justify-between gap-2">
          <div className="flex min-w-0 flex-col gap-0.5">
            <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 text-sm">
              <span className="whitespace-nowrap font-medium tabular-nums text-foreground">
                {formatPkr(product.pricePkr, locale)}
              </span>
              {product.compareAtPkr && (
                <span className="whitespace-nowrap text-xs tabular-nums text-muted-foreground line-through">
                  {formatPkr(product.compareAtPkr, locale)}
                </span>
              )}
            </div>
            <span
              className="truncate text-xs text-muted-foreground"
              translate="no"
            >
              {product.brand}
            </span>
          </div>

          <Button
            type="button"
            variant="outline"
            size="icon-sm"
            aria-label={`${tCommon("addToCart")} ${title}`}
            onClick={handleQuickAdd}
            className="relative z-10 shrink-0"
          >
            <PlusIcon aria-hidden="true" />
          </Button>
        </div>
      </div>
    </article>
  )
}
