"use client"

import {
  ArrowRightIcon,
  MinusIcon,
  PlusIcon,
  ShoppingBagIcon,
  Trash2Icon,
} from "lucide-react"
import { useLocale, useTranslations } from "next-intl"
import * as React from "react"

import { useCart } from "@/components/cart-provider"
import { ProductImage } from "@/components/product-image"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import { useFeedback } from "@/hooks/use-feedback"
import { Link } from "@/i18n/navigation"
import { isRtlLocale, type AppLocale } from "@/i18n/routing"
import { formatPkr } from "@/lib/site-config"

export function CartDrawer() {
  const t = useTranslations("cart")
  const locale = useLocale() as AppLocale
  const isRtl = isRtlLocale(locale)
  const feedback = useFeedback("click")
  const {
    items,
    isDrawerOpen,
    setDrawerOpen,
    itemCount,
    subtotalPkr,
    updateQuantity,
    removeItem,
    clearCart,
  } = useCart()

  return (
    <Sheet open={isDrawerOpen} onOpenChange={setDrawerOpen}>
      <SheetContent
        side={isRtl ? "left" : "right"}
        className="flex w-full max-w-md flex-col gap-0 p-0 sm:max-w-md"
      >
        <SheetHeader className="border-b px-5 py-4">
          <div className="flex items-center gap-2.5 pe-8">
            <SheetTitle>{t("title")}</SheetTitle>
            <Badge variant="secondary">{itemCount}</Badge>
          </div>
          <SheetDescription className="text-xs">
            {t("shippingNote")}
          </SheetDescription>
        </SheetHeader>

        {items.length === 0 ? (
          <div className="flex flex-1 items-center justify-center p-6">
            <Empty>
              <EmptyHeader>
                <EmptyMedia variant="icon">
                  <ShoppingBagIcon />
                </EmptyMedia>
                <EmptyTitle>{t("emptyTitle")}</EmptyTitle>
                <EmptyDescription>{t("emptyDescription")}</EmptyDescription>
              </EmptyHeader>
              <EmptyContent>
                <Button
                  render={<Link href="/shop" />}
                  onClick={() => setDrawerOpen(false)}
                >
                  {t("browseShop")}
                </Button>
              </EmptyContent>
            </Empty>
          </div>
        ) : (
          <>
            <ScrollArea className="flex-1 px-5 py-4">
              <div className="flex flex-col gap-4">
                {items.map((item) => {
                  const title = locale === "ur" ? item.nameUr : item.nameEn
                  return (
                    <div
                      key={item.productId}
                      className="flex gap-3.5 rounded-xl border bg-card p-3"
                    >
                      <Link
                        href={`/products/${item.slug}`}
                        onClick={() => setDrawerOpen(false)}
                        className="size-20 shrink-0 overflow-hidden rounded-lg"
                      >
                        <ProductImage
                          src={item.image}
                          alt={title}
                          sizes="80px"
                          className="size-20 rounded-lg"
                        />
                      </Link>
                      <div className="flex min-w-0 flex-1 flex-col gap-1.5">
                        <div className="flex items-start justify-between gap-2">
                          <Link
                            href={`/products/${item.slug}`}
                            onClick={() => setDrawerOpen(false)}
                            className="line-clamp-2 text-sm font-medium leading-snug hover:underline"
                          >
                            {title}
                          </Link>
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon-xs"
                            aria-label={`${t("remove")} ${title}`}
                            onClick={() => {
                              feedback("toggle")
                              removeItem(item.productId)
                            }}
                          >
                            <Trash2Icon />
                          </Button>
                        </div>

                        <p className="font-mono text-sm font-semibold">
                          {formatPkr(item.pricePkr * item.quantity, locale)}
                        </p>

                        <div className="mt-auto flex items-center gap-2">
                          <div className="inline-flex items-center rounded-lg border bg-background">
                            <Button
                              type="button"
                              variant="ghost"
                              size="icon-xs"
                              aria-label={`Decrease quantity for ${title}`}
                              onClick={() => {
                                feedback("tick")
                                updateQuantity(
                                  item.productId,
                                  item.quantity - 1
                                )
                              }}
                            >
                              <MinusIcon />
                            </Button>
                            <span className="min-w-7 text-center font-mono text-xs font-medium">
                              {item.quantity}
                            </span>
                            <Button
                              type="button"
                              variant="ghost"
                              size="icon-xs"
                              aria-label={`Increase quantity for ${title}`}
                              onClick={() => {
                                feedback("tick")
                                updateQuantity(
                                  item.productId,
                                  item.quantity + 1
                                )
                              }}
                            >
                              <PlusIcon />
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </ScrollArea>

            <SheetFooter className="flex flex-col gap-3 border-t bg-card px-5 py-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">{t("subtotal")}</span>
                <span className="font-mono text-base font-semibold">
                  {formatPkr(subtotalPkr, locale)}
                </span>
              </div>
              <Separator />
              <div className="flex flex-col gap-2">
                <Button
                  size="lg"
                  className="w-full"
                  render={<Link href="/checkout" />}
                  onClick={() => {
                    feedback("pop")
                    setDrawerOpen(false)
                  }}
                >
                  {t("checkout")}
                  <ArrowRightIcon
                    data-icon="inline-end"
                    className="rtl:rotate-180"
                  />
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="w-full text-muted-foreground"
                  onClick={() => {
                    feedback("toggle")
                    clearCart()
                  }}
                >
                  {t("clear")}
                </Button>
              </div>
            </SheetFooter>
          </>
        )}
      </SheetContent>
    </Sheet>
  )
}
