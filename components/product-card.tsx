"use client"

import { RollingNumber } from "@kitlangton/rolling-number/react"
import { HeartIcon, MinusIcon, PlusIcon, StarIcon } from "lucide-react"
import { AnimatePresence, motion } from "motion/react"
import { useLocale, useTranslations } from "next-intl"
import * as React from "react"
import { ViewTransition } from "react"

import { useAuth } from "@/components/auth-provider"
import { useCart } from "@/components/cart-provider"
import { ProductImage } from "@/components/product-image"
import { useProductReviews } from "@/components/reviews-provider"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { toast } from "@/components/ui/toast"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { getLocalized, type Product } from "@/data/catalog"
import { useFeedback } from "@/hooks/use-feedback"
import { Link } from "@/i18n/navigation"
import type { AppLocale } from "@/i18n/routing"
import { formatPkr } from "@/lib/site-config"
import { cn } from "@/lib/utils"

export function ProductCard({
  product,
}: {
  product: Product
  priority?: boolean
}) {
  const tCommon = useTranslations("common")
  const tProduct = useTranslations("product")
  const locale = useLocale() as AppLocale
  const { items, addItem, updateQuantity, setDrawerOpen } = useCart()
  const { isAuthenticated, isWishlisted, toggleWishlist } = useAuth()
  const { getProductStats } = useProductReviews()
  const feedback = useFeedback("pop")

  const title = getLocalized(product.name, locale)
  const saved = isWishlisted(product.id)
  const stats = getProductStats(product.id)
  const hasReviews = stats.count > 0
  const ratingAvg = stats.average
  const ratingCount = stats.count

  const cartQty =
    items.find((item) => item.productId === product.id)?.quantity ?? 0
  const discountPct =
    product.compareAtPkr && product.compareAtPkr > product.pricePkr
      ? Math.round(
          ((product.compareAtPkr - product.pricePkr) / product.compareAtPkr) *
            100
        )
      : 0

  const handleToggleWishlist = (event: React.MouseEvent) => {
    event.preventDefault()
    event.stopPropagation()
    const added = toggleWishlist(product.id)
    feedback(added ? "pop" : "toggle")
    toast(added ? tProduct("addedToSaved") : tProduct("removedFromSaved"), {
      description: title,
    })
  }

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
    <article className="group relative flex h-full min-w-0 flex-col">
      <div className="relative aspect-square w-full overflow-hidden rounded-2xl border border-border/60 bg-white dark:bg-white/95">
        <ViewTransition name={`product-image-${product.slug}`}>
          <ProductImage
            src={product.images[0]}
            alt={title}
            kind={product.category}
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="size-full"
            imageClassName="group-hover:scale-[1.03]"
          />
        </ViewTransition>

        <div className="pointer-events-none absolute inset-x-2.5 top-2.5 z-10 flex items-start justify-between gap-1.5">
          <div className="flex flex-wrap items-center gap-1.5">
            {discountPct > 0 && (
              <Badge variant="default" dir="ltr" className="tabular-nums">
                -{discountPct}%
              </Badge>
            )}
            {product.badge && (
              <Badge variant="secondary">
                {getLocalized(product.badge, locale)}
              </Badge>
            )}
          </div>

          {isAuthenticated && (
            <div
              className="pointer-events-auto relative z-10"
              onClick={(e) => {
                e.preventDefault()
                e.stopPropagation()
              }}
            >
              <Tooltip>
                <TooltipTrigger
                  render={
                    <Button
                      type="button"
                      variant="secondary"
                      size="icon-xs"
                      aria-label={
                        saved
                          ? `${tProduct("savedItem")}: ${title}`
                          : `${tProduct("saveItem")}: ${title}`
                      }
                      aria-pressed={saved}
                      className="rounded-full bg-background/85 backdrop-blur-xs hover:bg-background"
                      onClick={handleToggleWishlist}
                    />
                  }
                >
                  <HeartIcon
                    className={cn(
                      "transition-transform duration-150",
                      saved && "fill-foreground text-foreground scale-105"
                    )}
                    aria-hidden="true"
                  />
                </TooltipTrigger>
                <TooltipContent>
                  {saved ? tProduct("savedItem") : tProduct("saveItem")}
                </TooltipContent>
              </Tooltip>
            </div>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-1.5 pt-3.5 pb-2">
        <div className="flex items-center justify-between gap-2">
          <span
            className="truncate text-xs font-medium text-muted-foreground"
            translate="no"
          >
            {product.brand}
          </span>
          {hasReviews ? (
            <span
              className="inline-flex shrink-0 items-center gap-1 text-xs font-medium tabular-nums text-foreground"
              aria-label={`${ratingAvg.toFixed(1)} out of 5, ${ratingCount} reviews`}
            >
              <StarIcon
                className="size-3 fill-foreground text-foreground"
                aria-hidden="true"
              />
              <span>{ratingAvg.toFixed(1)}</span>
              <span className="text-muted-foreground">({ratingCount})</span>
            </span>
          ) : (
            <span className="shrink-0 text-xs text-muted-foreground">
              {locale === "ur" ? "نیا" : "New"}
            </span>
          )}
        </div>

        <ViewTransition name={`product-title-${product.slug}`}>
          <h3 className="line-clamp-2 text-[15px] font-medium leading-snug text-foreground sm:text-base">
            <Link
              href={`/products/${product.slug}`}
              className="underline-offset-4 after:absolute after:inset-0 group-hover:underline"
            >
              {title}
            </Link>
          </h3>
        </ViewTransition>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-2">
          <div className="flex min-w-[6.75rem] flex-1 flex-wrap items-baseline gap-x-2 gap-y-0.5">
            <span className="whitespace-nowrap text-base font-semibold tracking-[-0.015em] tabular-nums text-foreground sm:text-lg">
              {formatPkr(product.pricePkr, locale)}
            </span>
            {product.compareAtPkr && (
              <span className="whitespace-nowrap text-xs font-normal tabular-nums text-muted-foreground line-through sm:text-sm">
                {formatPkr(product.compareAtPkr, locale)}
              </span>
            )}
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
                  <Tooltip>
                    <TooltipTrigger
                      render={
                        <Button
                          type="button"
                          variant="outline-invert"
                          size="icon-sm"
                          aria-label={`${tCommon("addToCart")} ${title}`}
                          onClick={handleQuickAdd}
                        />
                      }
                    >
                      <PlusIcon aria-hidden="true" />
                    </TooltipTrigger>
                    <TooltipContent>{tCommon("addToCart")}</TooltipContent>
                  </Tooltip>
                </motion.div>
              ) : (
                <motion.div
                  key="qty-stepper"
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  transition={{ type: "spring", duration: 0.24, bounce: 0.12 }}
                  className="inline-flex h-9 items-center gap-0.5 rounded-4xl border border-foreground/25 bg-background px-1 text-foreground"
                >
                  <Tooltip>
                    <TooltipTrigger
                      render={
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon-xs"
                          aria-label={`Decrease quantity for ${title}`}
                          onClick={handleDecrement}
                        />
                      }
                    >
                      <MinusIcon aria-hidden="true" />
                    </TooltipTrigger>
                    <TooltipContent>
                      {locale === "ur" ? "کم کریں" : "Decrease"}
                    </TooltipContent>
                  </Tooltip>
                  <span className="min-w-6 text-center text-sm font-semibold tabular-nums">
                    <RollingNumber value={cartQty} duration={200} />
                  </span>
                  <Tooltip>
                    <TooltipTrigger
                      render={
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon-xs"
                          aria-label={`Increase quantity for ${title}`}
                          onClick={handleIncrement}
                        />
                      }
                    >
                      <PlusIcon aria-hidden="true" />
                    </TooltipTrigger>
                    <TooltipContent>
                      {locale === "ur" ? "بڑھائیں" : "Increase"}
                    </TooltipContent>
                  </Tooltip>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </article>
  )
}
