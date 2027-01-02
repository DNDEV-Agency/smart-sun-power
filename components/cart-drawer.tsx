"use client"

import { RollingNumber } from "@kitlangton/rolling-number/react"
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
import { useStorefront } from "@/components/storefront-provider"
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
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import { toast } from "@/components/ui/toast"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { useFeedback } from "@/hooks/use-feedback"
import { Link } from "@/i18n/navigation"
import { isRtlLocale, type AppLocale } from "@/i18n/routing"

const PKR_FORMAT: Intl.NumberFormatOptions = { maximumFractionDigits: 0 }

export function CartDrawer() {
  const t = useTranslations("cart")
  const locale = useLocale() as AppLocale
  const isRtl = isRtlLocale(locale)
  const feedback = useFeedback("click")
  const { getProductBySlug } = useStorefront()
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

  React.useEffect(() => {
    if (isDrawerOpen) {
      toast.dismiss()
    }
  }, [isDrawerOpen])

  return (
    <Sheet open={isDrawerOpen} onOpenChange={setDrawerOpen}>
      <SheetContent side={isRtl ? "left" : "right"}>
        <SheetHeader className="border-b border-border/60 pe-14">
          <SheetTitle className="flex items-center gap-1.5">
            <span>{t("title")}</span>
            {itemCount > 0 && (
              <span className="inline-flex items-center tabular-nums">
                (<RollingNumber value={itemCount} duration={260} />)
              </span>
            )}
          </SheetTitle>
          <SheetDescription>{t("shippingNote")}</SheetDescription>
        </SheetHeader>

        {items.length === 0 ? (
          <div className="flex flex-1 items-center justify-center px-4">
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
            <ScrollArea className="min-h-0 flex-1 overflow-hidden px-6">
              <div className="flex flex-col divide-y divide-border/60 py-2">
                {items.map((item) => {
                  const title = locale === "ur" ? item.nameUr : item.nameEn
                  const lineTotalPkr = item.pricePkr * item.quantity
                  return (
                    <div key={item.productId} className="flex gap-3.5 py-4 first:pt-2 last:pb-2">
                      <Link
                        href={`/products/${item.slug}`}
                        onClick={() => setDrawerOpen(false)}
                        className="size-20 shrink-0 overflow-hidden bg-muted"
                      >
                        <ProductImage
                          src={getProductBySlug(item.slug)?.images[0] ?? item.image}
                          alt={title}
                          sizes="80px"
                          className="size-20"
                          imageClassName="p-1.5"
                        />
                      </Link>
                      <div className="flex min-w-0 flex-1 flex-col gap-1.5">
                        <Link
                          href={`/products/${item.slug}`}
                          onClick={() => setDrawerOpen(false)}
                          className="line-clamp-2 text-sm font-medium leading-snug hover:underline"
                        >
                          {title}
                        </Link>

                        <p
                          dir="ltr"
                          className="inline-flex w-fit items-baseline gap-1 text-sm font-semibold tabular-nums"
                        >
                          <span>{locale === "ur" ? "روپے" : "PKR"}</span>
                          <RollingNumber
                            value={lineTotalPkr}
                            locales="en-PK"
                            format={PKR_FORMAT}
                            duration={240}
                          />
                        </p>

                        <div className="mt-auto flex items-center justify-between gap-2 pt-1">
                          <div className="flex items-center gap-1.5">
                            <Tooltip>
                              <TooltipTrigger
                                render={
                                  <Button
                                    type="button"
                                    variant="outline"
                                    size="icon-xs"
                                    aria-label={`Decrease quantity for ${title}`}
                                    onClick={() => {
                                      feedback("tick")
                                      updateQuantity(
                                        item.productId,
                                        item.quantity - 1
                                      )
                                    }}
                                  />
                                }
                              >
                                <MinusIcon />
                              </TooltipTrigger>
                              <TooltipContent>
                                {locale === "ur" ? "کم کریں" : "Decrease"}
                              </TooltipContent>
                            </Tooltip>
                            <span className="min-w-6 text-center text-sm font-medium tabular-nums">
                              <RollingNumber
                                value={item.quantity}
                                duration={220}
                              />
                            </span>
                            <Tooltip>
                              <TooltipTrigger
                                render={
                                  <Button
                                    type="button"
                                    variant="outline"
                                    size="icon-xs"
                                    aria-label={`Increase quantity for ${title}`}
                                    onClick={() => {
                                      feedback("tick")
                                      updateQuantity(
                                        item.productId,
                                        item.quantity + 1
                                      )
                                    }}
                                  />
                                }
                              >
                                <PlusIcon />
                              </TooltipTrigger>
                              <TooltipContent>
                                {locale === "ur" ? "بڑھائیں" : "Increase"}
                              </TooltipContent>
                            </Tooltip>
                          </div>

                          <Tooltip>
                            <TooltipTrigger
                              render={
                                <Button
                                  type="button"
                                  variant="outline"
                                  size="icon-xs"
                                  aria-label={`${t("remove")} ${title}`}
                                  onClick={() => {
                                    feedback("toggle")
                                    removeItem(item.productId)
                                  }}
                                />
                              }
                            >
                              <Trash2Icon />
                            </TooltipTrigger>
                            <TooltipContent>{t("remove")}</TooltipContent>
                          </Tooltip>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </ScrollArea>

            <SheetFooter className="border-t border-border/60 bg-popover">
              <div className="flex w-full flex-col gap-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">{t("subtotal")}</span>
                  <span
                    dir="ltr"
                    className="inline-flex items-baseline gap-1 text-base font-semibold tabular-nums"
                  >
                    <span>{locale === "ur" ? "روپے" : "PKR"}</span>
                    <RollingNumber
                      value={subtotalPkr}
                      locales="en-PK"
                      format={{ maximumFractionDigits: 0 }}
                      duration={300}
                    />
                  </span>
                </div>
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
                  variant="outline"
                  size="sm"
                  className="w-full"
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
