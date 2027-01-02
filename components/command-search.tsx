"use client"

import {
  BookOpenIcon,
  CalculatorIcon,
  HeartIcon,
  PackageIcon,
  StarIcon,
  TruckIcon,
  UserIcon,
  WrenchIcon,
} from "lucide-react"
import { useLocale, useTranslations } from "next-intl"
import * as React from "react"

import { useAuth } from "@/components/auth-provider"
import { useProductReviews } from "@/components/reviews-provider"
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"
import { useStorefront } from "@/components/storefront-provider"
import { getLocalized } from "@/data/catalog"
import { BLOG_POSTS } from "@/data/content"
import { SERVICES } from "@/data/services"
import { useFeedback } from "@/hooks/use-feedback"
import { useRouter } from "@/i18n/navigation"
import type { AppLocale } from "@/i18n/routing"
import { formatPkr } from "@/lib/site-config"

export function CommandSearch({
  open,
  onOpenChange,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  const tNav = useTranslations("nav")
  const locale = useLocale() as AppLocale
  const router = useRouter()
  const feedback = useFeedback("click")
  const { isAuthenticated } = useAuth()
  const { getProductStats } = useProductReviews()
  const { products } = useStorefront()

  React.useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault()
        onOpenChange(!open)
      }
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [open, onOpenChange])

  const navigate = (href: string) => {
    feedback("click")
    onOpenChange(false)
    router.push(href)
  }

  return (
    <CommandDialog
      open={open}
      onOpenChange={onOpenChange}
      title={tNav("searchShort")}
      description={tNav("searchPlaceholder")}
    >
      <Command>
        <CommandInput placeholder={tNav("searchPlaceholder")} />
        <CommandList className="max-h-[min(56dvh,22rem)]">
          <CommandEmpty>No matching products, services, or guides.</CommandEmpty>

          <CommandGroup heading={tNav("shop")}>
            {products.map((product) => {
              const stats = getProductStats(product.id)
              return (
                <CommandItem
                  key={product.id}
                  value={`${product.name.en} ${product.name.ur} ${product.brand} ${product.capacityLabel}`}
                  onSelect={() => navigate(`/products/${product.slug}`)}
                >
                  <PackageIcon className="shrink-0 text-foreground" />
                  <div className="flex min-w-0 flex-1 items-center justify-between gap-2">
                    <span className="truncate">
                      {getLocalized(product.name, locale)}
                    </span>
                    <div className="flex shrink-0 items-center gap-2.5 text-xs tabular-nums text-muted-foreground">
                      {stats.count > 0 && (
                        <span className="inline-flex items-center gap-0.5 text-foreground">
                          <StarIcon
                            className="size-3 fill-foreground text-foreground"
                            aria-hidden="true"
                          />
                          {stats.average.toFixed(1)}
                        </span>
                      )}
                      <span>{formatPkr(product.pricePkr, locale)}</span>
                    </div>
                  </div>
                </CommandItem>
              )
            })}
          </CommandGroup>

          <CommandGroup heading={tNav("account")}>
            <CommandItem
              value="Track Order Delivery Status آرڈر ٹریک"
              onSelect={() => navigate("/track-order")}
            >
              <TruckIcon className="shrink-0 text-foreground" />
              <span>{tNav("trackOrder")}</span>
            </CommandItem>
            <CommandItem
              value="My Account Orders Profile اکاؤنٹ"
              onSelect={() => navigate("/account")}
            >
              <UserIcon className="shrink-0 text-foreground" />
              <span>{tNav("account")}</span>
            </CommandItem>
            {isAuthenticated && (
              <CommandItem
                value="Saved Items Wishlist محفوظ آلات"
                onSelect={() => navigate("/account?tab=saved")}
              >
                <HeartIcon className="shrink-0 text-foreground" />
                <span>{tNav("savedItems")}</span>
              </CommandItem>
            )}
          </CommandGroup>

          <CommandGroup heading={tNav("services")}>
            {SERVICES.map((service) => (
              <CommandItem
                key={service.slug}
                value={`${service.title.en} ${service.title.ur}`}
                onSelect={() => navigate(`/services/${service.slug}`)}
              >
                <WrenchIcon className="shrink-0 text-foreground" />
                <span className="truncate">
                  {getLocalized(service.title, locale)}
                </span>
              </CommandItem>
            ))}
            <CommandItem
              value="Solar Calculator Bill Estimator kW کیلکولیٹر"
              onSelect={() => navigate("/calculator")}
            >
              <CalculatorIcon className="shrink-0 text-foreground" />
              <span>{tNav("calculator")}</span>
            </CommandItem>
          </CommandGroup>

          <CommandGroup heading={tNav("blog")}>
            {BLOG_POSTS.map((post) => (
              <CommandItem
                key={post.slug}
                value={`${post.title.en} ${post.title.ur}`}
                onSelect={() => navigate(`/blog/${post.slug}`)}
              >
                <BookOpenIcon className="shrink-0 text-foreground" />
                <span className="truncate">
                  {getLocalized(post.title, locale)}
                </span>
              </CommandItem>
            ))}
          </CommandGroup>
        </CommandList>
      </Command>
    </CommandDialog>
  )
}
