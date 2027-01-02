"use client"

import { useLocale } from "next-intl"
import * as React from "react"

import type { CartItem } from "@/components/cart-provider"
import { ProductImage, type MediaKind } from "@/components/product-image"
import { useStorefront } from "@/components/storefront-provider"
import { Link } from "@/i18n/navigation"
import type { AppLocale } from "@/i18n/routing"
import { formatPkr } from "@/lib/site-config"
import { cn } from "@/lib/utils"

export function OrderItemRow({
  item,
  action,
  className,
}: {
  item: CartItem
  action?: React.ReactNode
  className?: string
}) {
  const locale = useLocale() as AppLocale
  const { getProductBySlug } = useStorefront()
  const title = locale === "ur" ? item.nameUr : item.nameEn
  const resolvedImage = getProductBySlug(item.slug)?.images[0] ?? item.image

  return (
    <div
      className={cn(
        "flex items-center gap-3.5 py-2.5",
        className
      )}
    >
      <Link
        href={`/products/${item.slug}`}
        className="size-14 shrink-0 overflow-hidden bg-muted"
      >
        <ProductImage
          src={resolvedImage}
          alt={title}
          kind={item.category as MediaKind}
          sizes="56px"
          className="size-14"
          imageClassName="p-1"
        />
      </Link>

      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <Link
          href={`/products/${item.slug}`}
          className="line-clamp-2 text-sm font-medium leading-snug text-foreground underline-offset-4 hover:underline"
        >
          {title}
        </Link>
        <span className="text-xs tabular-nums text-muted-foreground">
          {item.quantity} × {formatPkr(item.pricePkr, locale)}
        </span>
      </div>

      <div className="flex shrink-0 flex-col items-end gap-1.5 sm:flex-row sm:items-center sm:gap-3">
        <span className="whitespace-nowrap text-sm font-semibold tabular-nums text-foreground">
          {formatPkr(item.pricePkr * item.quantity, locale)}
        </span>
        {action}
      </div>
    </div>
  )
}
