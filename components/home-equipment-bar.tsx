"use client"

import { SearchIcon } from "lucide-react"
import { useLocale, useTranslations } from "next-intl"

import { Button } from "@/components/ui/button"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel"
import { CATEGORIES, getLocalized } from "@/data/catalog"
import { useFeedback } from "@/hooks/use-feedback"
import { Link } from "@/i18n/navigation"
import type { AppLocale } from "@/i18n/routing"

export function HomeEquipmentBar() {
  const tHome = useTranslations("home")
  const tShop = useTranslations("shop")
  const locale = useLocale() as AppLocale
  const feedback = useFeedback("open")

  const openSearch = () => {
    feedback("open")
    window.dispatchEvent(new Event("smart-sun-power:open-search"))
  }

  return (
    <div className="flex flex-col gap-3.5 lg:flex-row lg:items-center lg:gap-4">
      <Button
        type="button"
        variant="outline"
        size="default"
        onClick={openSearch}
        className="w-full justify-start text-start font-normal text-muted-foreground hover:text-foreground lg:w-80 lg:shrink-0"
      >
        <SearchIcon
          data-icon="inline-start"
          className="text-foreground"
          aria-hidden="true"
        />
        <span className="min-w-0 flex-1 truncate">{tHome("searchPrompt")}</span>
        <kbd className="pointer-events-none hidden rounded-md border border-border bg-muted px-1.5 py-0.5 font-mono text-[11px] font-medium text-muted-foreground sm:inline-block">
          ⌘K
        </kbd>
      </Button>

      <Carousel
        aria-label={tShop("allCategories")}
        dragFree
        slidesPerPage="auto"
        className="min-w-0 flex-1"
      >
        <CarouselContent className="-me-2">
          <CarouselItem className="basis-auto pe-2">
            <Button
              size="default"
              variant="secondary"
              render={<Link href="/shop" />}
            >
              {tShop("allCategories")}
            </Button>
          </CarouselItem>
          {CATEGORIES.map((cat) => (
            <CarouselItem key={cat.slug} className="basis-auto pe-2">
              <Button
                size="default"
                variant="outline"
                render={<Link href={`/shop/${cat.slug}`} />}
              >
                {getLocalized(cat.name, locale)}
              </Button>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    </div>
  )
}
