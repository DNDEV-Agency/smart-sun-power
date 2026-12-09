"use client"

import { SearchIcon, SlidersHorizontalIcon, XIcon } from "lucide-react"
import { motion } from "motion/react"
import { useLocale, useTranslations } from "next-intl"
import * as React from "react"

import { ProductCard } from "@/components/product-card"
import { ShowMore } from "@/components/show-more"
import { Button } from "@/components/ui/button"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"
import { Field, FieldLabel } from "@/components/ui/field"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Sheet,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { Slider } from "@/components/ui/slider"
import {
  CATEGORIES,
  getLocalized,
  PRODUCTS,
  type ProductCategorySlug,
} from "@/data/catalog"
import { useFeedback } from "@/hooks/use-feedback"
import { Link, useRouter } from "@/i18n/navigation"
import { isRtlLocale, type AppLocale } from "@/i18n/routing"
import { formatPkr } from "@/lib/site-config"

const MAX_CATALOG_PRICE = 2500000
const PAGE_SIZE = 8

export function ShopCatalog({
  initialCategory,
}: {
  initialCategory?: ProductCategorySlug
}) {
  const t = useTranslations("shop")
  const tCommon = useTranslations("common")
  const locale = useLocale() as AppLocale
  const isRtl = isRtlLocale(locale)
  const router = useRouter()
  const feedback = useFeedback("tick")

  const [query, setQuery] = React.useState("")
  const [brand, setBrand] = React.useState("all")
  const [sort, setSort] = React.useState("featured")
  const [maxPrice, setMaxPrice] = React.useState<number[]>([MAX_CATALOG_PRICE])
  const [filtersOpen, setFiltersOpen] = React.useState(false)
  const [visibleCount, setVisibleCount] = React.useState(PAGE_SIZE)
  const [batchStart, setBatchStart] = React.useState(0)

  const categoryItems = React.useMemo(
    () => [
      { value: "all", label: t("allCategories") },
      ...CATEGORIES.map((cat) => ({
        value: cat.slug,
        label: getLocalized(cat.name, locale),
      })),
    ],
    [t, locale]
  )

  const brands = React.useMemo(() => {
    const list = Array.from(new Set(PRODUCTS.map((p) => p.brand)))
    return [
      { value: "all", label: t("allBrands") },
      ...list.map((b) => ({ value: b, label: b })),
    ]
  }, [t])

  const sortOptions = React.useMemo(
    () => [
      { value: "featured", label: t("sortFeatured") },
      { value: "price-asc", label: t("sortPriceAsc") },
      { value: "price-desc", label: t("sortPriceDesc") },
      { value: "rating", label: t("sortRating") },
    ],
    [t]
  )

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase()
    const priceCeiling = maxPrice[0] ?? MAX_CATALOG_PRICE

    const list = PRODUCTS.filter((p) => {
      if (initialCategory && p.category !== initialCategory) {
        return false
      }
      if (brand !== "all" && p.brand !== brand) {
        return false
      }
      if (p.pricePkr > priceCeiling) {
        return false
      }
      if (q) {
        const hay =
          `${p.name.en} ${p.name.ur} ${p.brand} ${p.capacityLabel} ${p.shortDescription.en} ${p.shortDescription.ur}`.toLowerCase()
        if (!hay.includes(q)) {
          return false
        }
      }
      return true
    })

    if (sort === "price-asc") {
      return [...list].sort((a, b) => a.pricePkr - b.pricePkr)
    }
    if (sort === "price-desc") {
      return [...list].sort((a, b) => b.pricePkr - a.pricePkr)
    }
    if (sort === "rating") {
      return [...list].sort((a, b) => b.rating - a.rating)
    }
    return [...list].sort(
      (a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured))
    )
  }, [initialCategory, brand, query, maxPrice, sort])

  const shownCount = Math.min(visibleCount, filtered.length)
  const visibleProducts = React.useMemo(
    () => filtered.slice(0, shownCount),
    [filtered, shownCount]
  )

  const handleShowMore = () => {
    setBatchStart(shownCount)
    setVisibleCount((prev) => Math.min(filtered.length, prev + PAGE_SIZE))
  }

  const resetPagination = () => {
    setBatchStart(0)
    setVisibleCount(PAGE_SIZE)
  }

  const resetFilters = () => {
    feedback("toggle")
    setQuery("")
    setBrand("all")
    setSort("featured")
    setMaxPrice([MAX_CATALOG_PRICE])
    resetPagination()
    if (initialCategory) {
      router.push("/shop")
    }
  }

  const activeFilterCount =
    (brand !== "all" ? 1 : 0) +
    ((maxPrice[0] ?? MAX_CATALOG_PRICE) < MAX_CATALOG_PRICE ? 1 : 0)
  const hasFilters =
    Boolean(query) || activeFilterCount > 0 || Boolean(initialCategory)

  return (
    <div className="flex flex-col gap-6 pt-4">
      <Carousel
        aria-label={t("allCategories")}
        dragFree
        slidesPerPage="auto"
        className="w-full"
      >
        <CarouselContent className="-me-2">
          {categoryItems.map((item) => {
            const isSelected = (initialCategory ?? "all") === item.value
            const href = item.value === "all" ? "/shop" : `/shop/${item.value}`
            return (
              <CarouselItem key={item.value} className="basis-auto pe-2">
                <Button
                  size="sm"
                  variant={isSelected ? "default" : "outline"}
                  render={<Link href={href} />}
                >
                  {item.label}
                </Button>
              </CarouselItem>
            )
          })}
        </CarouselContent>
      </Carousel>

      <div className="flex flex-col gap-3 py-2 lg:flex-row lg:items-center">
        <div className="w-full lg:max-w-xs">
          <InputGroup>
            <InputGroupInput
              aria-label={t("searchLabel")}
              value={query}
              onChange={(e) => {
                setQuery(e.target.value)
                resetPagination()
              }}
              placeholder={
                locale === "ur"
                  ? "پینل، انورٹر، 10kW تلاش کریں…"
                  : "Search equipment…"
              }
            />
            <InputGroupAddon>
              <SearchIcon className="text-foreground" aria-hidden="true" />
            </InputGroupAddon>
          </InputGroup>
        </div>

        <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-center lg:flex-1">
          <Select
            items={categoryItems}
            value={initialCategory ?? "all"}
            onValueChange={(val) => {
              feedback("tick")
              resetPagination()
              if (!val || val === "all") {
                router.push("/shop")
              } else {
                router.push(`/shop/${val}`)
              }
            }}
            placeholder={t("allCategories")}
          >
            <SelectTrigger
              aria-label={t("allCategories")}
              className="w-full sm:w-fit"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent align="start">
              <SelectGroup>
                {categoryItems.map((item) => (
                  <SelectItem key={item.value} value={item.value}>
                    {item.label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>

          <Select
            items={sortOptions}
            value={sort}
            onValueChange={(val) => {
              feedback("tick")
              setSort(val ?? "featured")
              resetPagination()
            }}
            placeholder={t("sortFeatured")}
          >
            <SelectTrigger
              aria-label={t("sortLabel")}
              className="w-full sm:w-fit"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent align="end">
              <SelectGroup>
                {sortOptions.map((item) => (
                  <SelectItem key={item.value} value={item.value}>
                    {item.label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>

          <Sheet open={filtersOpen} onOpenChange={setFiltersOpen}>
            <SheetTrigger
              render={
                <Button
                  type="button"
                  variant="outline"
                  size="default"
                  className="col-span-2 sm:col-span-1"
                />
              }
            >
              <SlidersHorizontalIcon
                data-icon="inline-start"
                aria-hidden="true"
              />
              {locale === "ur" ? "فلٹرز" : "Filters"}
              {activeFilterCount > 0 && (
                <span className="tabular-nums">({activeFilterCount})</span>
              )}
            </SheetTrigger>
            <SheetContent side={isRtl ? "left" : "right"}>
              <SheetHeader>
                <SheetTitle>{locale === "ur" ? "فلٹرز" : "Filters"}</SheetTitle>
              </SheetHeader>
              <div className="flex min-h-0 flex-1 flex-col gap-6 overflow-y-auto px-6">
                <Field>
                  <FieldLabel>{t("brandLabel")}</FieldLabel>
                  <Select
                    items={brands}
                    value={brand}
                    onValueChange={(val) => {
                      feedback("tick")
                      setBrand(val ?? "all")
                      resetPagination()
                    }}
                    placeholder={t("allBrands")}
                  >
                    <SelectTrigger
                      aria-label={t("brandLabel")}
                      className="w-full"
                    >
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        {brands.map((item) => (
                          <SelectItem key={item.value} value={item.value}>
                            {item.label}
                          </SelectItem>
                        ))}
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                </Field>

                <Field>
                  <div className="flex items-center justify-between gap-2">
                    <FieldLabel>{t("maxPrice")}</FieldLabel>
                    <span className="text-sm font-medium tabular-nums text-foreground">
                      {formatPkr(maxPrice[0] ?? MAX_CATALOG_PRICE, locale)}
                    </span>
                  </div>
                  <Slider
                    aria-label={t("maxPrice")}
                    min={25000}
                    max={MAX_CATALOG_PRICE}
                    step={25000}
                    value={maxPrice}
                    onValueChange={(val) => {
                      setMaxPrice(Array.isArray(val) ? val : [val])
                      resetPagination()
                    }}
                    className="py-2"
                  />
                </Field>
              </div>
              <SheetFooter>
                <Button
                  type="button"
                  onClick={() => setFiltersOpen(false)}
                  className="w-full"
                >
                  {t("resultsCount", { count: filtered.length })}
                </Button>
                {hasFilters && (
                  <Button
                    type="button"
                    variant="outline"
                    onClick={resetFilters}
                    className="w-full"
                  >
                    {tCommon("clearFilters")}
                  </Button>
                )}
              </SheetFooter>
            </SheetContent>
          </Sheet>

          {hasFilters && (
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={resetFilters}
              className="col-span-2 sm:col-span-1"
            >
              <XIcon data-icon="inline-start" aria-hidden="true" />
              {tCommon("clearFilters")}
            </Button>
          )}

          <span className="ms-auto hidden text-sm tabular-nums text-muted-foreground lg:inline">
            {t("resultsCount", { count: filtered.length })}
          </span>
        </div>
      </div>

      {visibleProducts.length === 0 ? (
        <Empty>
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <SlidersHorizontalIcon aria-hidden="true" />
            </EmptyMedia>
            <EmptyTitle>{t("emptyTitle")}</EmptyTitle>
            <EmptyDescription>{t("emptyDescription")}</EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <Button type="button" variant="outline" onClick={resetFilters}>
              {tCommon("clearFilters")}
            </Button>
          </EmptyContent>
        </Empty>
      ) : (
        <div className="flex flex-col gap-10">
          <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 lg:grid-cols-4">
            {visibleProducts.map((product, idx) => {
              const isNewBatch = batchStart > 0 && idx >= batchStart
              return (
                <motion.div
                  key={product.id}
                  initial={isNewBatch ? { opacity: 0, y: 12 } : false}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.22,
                    ease: [0.23, 1, 0.32, 1],
                    delay: isNewBatch
                      ? Math.min(idx - batchStart, 7) * 0.035
                      : 0,
                  }}
                >
                  <ProductCard product={product} />
                </motion.div>
              )
            })}
          </div>

          <ShowMore
            shown={shownCount}
            total={filtered.length}
            onShowMore={handleShowMore}
          />
        </div>
      )}
    </div>
  )
}
