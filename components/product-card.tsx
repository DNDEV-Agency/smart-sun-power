"use client"

import { PlusIcon } from "lucide-react"
import { useLocale, useTranslations } from "next-intl"
import { ViewTransition } from "react"

import { useCart } from "@/components/cart-provider"
import { ProductImage } from "@/components/product-image"
import { Button } from "@/components/ui/button"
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
    <article className="group flex h-full flex-col gap-3">
      <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-secondary">
        <Link
          href={`/products/${product.slug}`}
          className="block size-full"
          aria-label={title}
        >
          <ViewTransition name={`product-image-${product.slug}`}>
            <ProductImage
              src={product.images[0]}
              alt={title}
              priority={priority}
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="size-full"
              imageClassName="transition-transform duration-500 group-hover:scale-[1.03]"
            />
          </ViewTransition>
        </Link>

        <div className="absolute end-3 bottom-3">
          <Button
            type="button"
            variant="secondary"
            size="icon-sm"
            aria-label={`${tCommon("addToCart")} ${title}`}
            onClick={handleQuickAdd}
          >
            <PlusIcon />
          </Button>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-1">
        <p className="text-xs text-muted-foreground">
          {product.brand} · {product.capacityLabel}
        </p>

        <Link href={`/products/${product.slug}`} className="block">
          <ViewTransition name={`product-title-${product.slug}`}>
            <h3 className="line-clamp-2 text-sm font-medium leading-snug text-foreground underline-offset-4 group-hover:underline sm:text-base">
              {title}
            </h3>
          </ViewTransition>
        </Link>

        <div className="mt-0.5 flex flex-wrap items-baseline gap-2">
          <span className="font-mono text-sm font-semibold tabular-nums text-foreground">
            {formatPkr(product.pricePkr, locale)}
          </span>
          {product.compareAtPkr && (
            <span className="font-mono text-xs tabular-nums text-muted-foreground line-through">
              {formatPkr(product.compareAtPkr, locale)}
            </span>
          )}
        </div>
      </div>
    </article>
  )
}
