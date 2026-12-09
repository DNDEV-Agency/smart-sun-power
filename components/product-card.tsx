"use client"

import { RollingNumber } from "@kitlangton/rolling-number/react"
import { MinusIcon, PlusIcon } from "lucide-react"
import { AnimatePresence, motion } from "motion/react"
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
  const { items, addItem, updateQuantity, setDrawerOpen } = useCart()
  const feedback = useFeedback("pop")

  const title = getLocalized(product.name, locale)
  const cartQty =
    items.find((item) => item.productId === product.id)?.quantity ?? 0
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

  const handleIncrement = (event: React.MouseEvent) => {
    event.preventDefault()
    event.stopPropagation()
    feedback("tick")
    updateQuantity(product.id, cartQty + 1)
  }

  const handleDecrement = (event: React.MouseEvent) => {
    event.preventDefault()
    event.stopPropagation()
    feedback(cartQty <= 1 ? "toggle" : "tick")
    updateQuantity(product.id, cartQty - 1)
  }

  return (
    <article className="group relative flex h-full flex-col">
      <div className="relative aspect-square w-full overflow-hidden bg-muted">
        <ViewTransition name={`product-image-${product.slug}`}>
          <ProductImage
            src={product.images[0]}
            alt={title}
            kind={product.category}
            className="ssp-hover-scale size-full group-hover:bg-accent"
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

        <div className="flex flex-wrap items-end justify-between gap-2 pt-0.5">
          <div className="flex min-w-[6.25rem] flex-1 flex-col gap-0.5">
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

          <div
            className="relative z-10 flex shrink-0 items-center"
            onClick={(e) => {
              e.preventDefault()
              e.stopPropagation()
            }}
          >
            <AnimatePresence mode="popLayout" initial={false}>
              {cartQty === 0 ? (
                <motion.div
                  key="quick-add"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.16, ease: [0.23, 1, 0.32, 1] }}
                >
                  <Button
                    type="button"
                    variant="outline"
                    size="icon-sm"
                    aria-label={`${tCommon("addToCart")} ${title}`}
                    onClick={handleQuickAdd}
                  >
                    <PlusIcon aria-hidden="true" />
                  </Button>
                </motion.div>
              ) : (
                <motion.div
                  key="qty-stepper"
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  transition={{ type: "spring", duration: 0.24, bounce: 0.14 }}
                  className="inline-flex h-8 items-center gap-0.5 rounded-4xl bg-primary px-1 text-primary-foreground"
                >
                  <Button
                    type="button"
                    variant="ghost-inverse"
                    size="icon-xs"
                    aria-label={`Decrease quantity for ${title}`}
                    onClick={handleDecrement}
                  >
                    <MinusIcon aria-hidden="true" />
                  </Button>
                  <span className="min-w-5 text-center text-xs font-semibold tabular-nums">
                    <RollingNumber value={cartQty} duration={200} />
                  </span>
                  <Button
                    type="button"
                    variant="ghost-inverse"
                    size="icon-xs"
                    aria-label={`Increase quantity for ${title}`}
                    onClick={handleIncrement}
                  >
                    <PlusIcon aria-hidden="true" />
                  </Button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </article>
  )
}
