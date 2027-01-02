"use client"

import {
  HeartIcon,
  SearchIcon,
  SlidersHorizontalIcon,
  StarIcon,
  XIcon,
} from "lucide-react"
import { motion } from "motion/react"
import { useLocale, useTranslations } from "next-intl"
import * as React from "react"

import { useAuth } from "@/components/auth-provider"
import { ProductCard } from "@/components/product-card"
import { useProductReviews } from "@/components/reviews-provider"
import { ShowMore } from "@/components/show-more"
import { StarRating } from "@/components/star-rating"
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
import {
  Field,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import {
  Sheet,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import { useStorefront } from "@/components/storefront-provider"
import {
  getLocalized,
  type ProductCategorySlug,
} from "@/data/catalog"
import { useFeedback } from "@/hooks/use-feedback"
import { Link, useRouter } from "@/i18n/navigation"
import { isRtlLocale, type AppLocale } from "@/i18n/routing"
import { formatPkr } from "@/lib/site-config"
import type { StorefrontProduct } from "@/lib/storefront/types"

const DEFAULT_MAX_CATALOG_PRICE = 2500000
const PAGE_SIZE = 8

export function ShopCatalog({
  initialCategory,
  products: productsProp,
}: {
  initialCategory?: ProductCategorySlug
  products?: StorefrontProduct[]
}) {
  const storefront = useStorefront()
  const catalogProducts = productsProp ?? storefront.products
  const catalogCategories = storefront.categories
  const maxCatalogPrice = React.useMemo(() => {
    if (catalogProducts.length === 0) return DEFAULT_MAX_CATALOG_PRICE
    const highest = Math.max(...catalogProducts.map((p) => p.pricePkr))
    return Math.max(250000, Math.ceil(highest / 25000) * 25000)
  }, [catalogProducts])
  const t = useTranslations("shop")
  const tCommon = useTranslations("common")
  const locale = useLocale() as AppLocale
  const isRtl = isRtlLocale(locale)
  const router = useRouter()
  const feedback = useFeedback("tick")
  const { getProductStats } = useProductReviews()
  const { isAuthenticated, isWishlisted, wishlist } = useAuth()

  const [query, setQuery] = React.useState("")
  const [brand, setBrand] = React.useState("all")
  const [minRating, setMinRating] = React.useState("0")
  const [inStockOnly, setInStockOnly] = React.useState(false)
  const [savedOnly, setSavedOnly] = React.useState(false)
  const [sort, setSort] = React.useState("featured")
  const [maxPrice, setMaxPrice] = React.useState<number[]>([maxCatalogPrice])
  const [filtersOpen, setFiltersOpen] = React.useState(false)
  const [visibleCount, setVisibleCount] = React.useState(PAGE_SIZE)
  const [batchStart, setBatchStart] = React.useState(0)

  const categoryItems = React.useMemo(
    () => [
      { value: "all", label: t("allCategories") },
      ...catalogCategories.map((cat) => ({
        value: cat.slug,
        label: getLocalized(cat.name, locale),
      })),
    ],
    [t, locale, catalogCategories]
  )

  const brands = React.useMemo(() => {
    const list = Array.from(new Set(catalogProducts.map((p) => p.brand)))
    return [
      { value: "all", label: t("allBrands") },
      ...list.map((b) => ({ value: b, label: b })),
    ]
  }, [t, catalogProducts])

  const sortOptions = React.useMemo(
    () => [
      { value: "featured", label: t("sortFeatured") },
      { value: "rating", label: t("sortRating") },
      { value: "most-reviewed", label: t("sortMostReviewed") },
      { value: "price-asc", label: t("sortPriceAsc") },
      { value: "price-desc", label: t("sortPriceDesc") },
    ],
    [t]
  )

  const ratingFilterOptions = React.useMemo(
    () => [
      { value: "0", label: t("allRatings"), stars: 0 },
      { value: "4", label: t("ratingAndUp", { rating: "4" }), stars: 4 },
      { value: "3", label: t("ratingAndUp", { rating: "3" }), stars: 3 },
    ],
    [t]
  )

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase()
    const priceCeiling = maxPrice[0] ?? maxCatalogPrice
    const ratingFloor = Number(minRating) || 0

    const list = catalogProducts.filter((p) => {
      if (initialCategory && p.category !== initialCategory) {
        return false
      }
      if (brand !== "all" && p.brand !== brand) {
        return false
      }
      if (p.pricePkr > priceCeiling) {
        return false
      }
      if (inStockOnly && !p.inStock) {
        return false
      }
      if (isAuthenticated && savedOnly && !isWishlisted(p.id)) {
        return false
      }
      if (ratingFloor > 0) {
        const stats = getProductStats(p.id)
        if (stats.count === 0 || stats.average < ratingFloor) {
          return false
        }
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
      return [...list].sort((a, b) => {
        const sa = getProductStats(a.id)
        const sb = getProductStats(b.id)
        if (sb.average !== sa.average) return sb.average - sa.average
        return sb.count - sa.count
      })
    }
    if (sort === "most-reviewed") {
      return [...list].sort((a, b) => {
        const sa = getProductStats(a.id)
        const sb = getProductStats(b.id)
        if (sb.count !== sa.count) return sb.count - sa.count
        return sb.average - sa.average
      })
    }
    return [...list].sort(
      (a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured))
    )
  }, [
    catalogProducts,
    maxCatalogPrice,
    initialCategory,
    brand,
    query,
    maxPrice,
    minRating,
    inStockOnly,
    isAuthenticated,
    savedOnly,
    sort,
    getProductStats,
    isWishlisted,
  ])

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
    setMinRating("0")
    setInStockOnly(false)
    setSavedOnly(false)
    setSort("featured")
    setMaxPrice([maxCatalogPrice])
    resetPagination()
    if (initialCategory) {
      router.push("/shop")
    }
  }

  const effectiveSavedOnly = isAuthenticated && savedOnly

  const activeFilterCount =
    (brand !== "all" ? 1 : 0) +
    (minRating !== "0" ? 1 : 0) +
    (inStockOnly ? 1 : 0) +
    (effectiveSavedOnly ? 1 : 0) +
    ((maxPrice[0] ?? maxCatalogPrice) < maxCatalogPrice ? 1 : 0)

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

      <div className="flex flex-col gap-3 py-1 lg:flex-row lg:items-center">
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
            <SelectContent align="start">
              <SelectGroup>
                {sortOptions.map((item) => (
                  <SelectItem key={item.value} value={item.value}>
                    {item.label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>

          <Select
            items={ratingFilterOptions}
            value={minRating}
            onValueChange={(val) => {
              feedback("tick")
              setMinRating(val ?? "0")
              resetPagination()
            }}
            placeholder={t("allRatings")}
          >
            <SelectTrigger
              aria-label={t("ratingLabel")}
              className="w-full sm:w-fit"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent align="start">
              <SelectGroup>
                {ratingFilterOptions.map((item) => (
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
                  className="col-span-2 w-full sm:col-span-1 sm:w-auto"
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
              <div className="flex min-h-0 flex-1 flex-col gap-6 overflow-y-auto px-6 py-2">
                <FieldGroup>
                  <FieldSet>
                    <FieldLegend variant="label">{t("brandLabel")}</FieldLegend>
                    <div className="flex flex-wrap gap-2">
                      {brands.map((item) => {
                        const isSelected = brand === item.value
                        return (
                          <Button
                            key={item.value}
                            type="button"
                            size="sm"
                            variant={isSelected ? "default" : "outline"}
                            aria-pressed={isSelected}
                            onClick={() => {
                              feedback("tick")
                              setBrand(item.value)
                              resetPagination()
                            }}
                          >
                            {item.label}
                          </Button>
                        )
                      })}
                    </div>
                  </FieldSet>

                  <FieldSet>
                    <FieldLegend variant="label">{t("ratingLabel")}</FieldLegend>
                    <RadioGroup
                      value={minRating}
                      onValueChange={(val) => {
                        feedback("tick")
                        setMinRating(val ?? "0")
                        resetPagination()
                      }}
                      className="flex flex-col gap-2"
                    >
                      {ratingFilterOptions.map((opt) => (
                        <FieldLabel
                          key={opt.value}
                          htmlFor={`shop-rating-${opt.value}`}
                        >
                          <Field orientation="horizontal" className="items-center">
                            <div className="flex flex-1 items-center gap-2.5">
                              {opt.stars > 0 ? (
                                <StarRating value={opt.stars} size="sm" />
                              ) : (
                                <StarIcon
                                  className="size-4 text-muted-foreground"
                                  aria-hidden="true"
                                />
                              )}
                              <span className="text-sm font-medium text-foreground">
                                {opt.label}
                              </span>
                            </div>
                            <RadioGroupItem
                              id={`shop-rating-${opt.value}`}
                              value={opt.value}
                            />
                          </Field>
                        </FieldLabel>
                      ))}
                    </RadioGroup>
                  </FieldSet>

                  <Field>
                    <div className="flex items-center justify-between gap-2">
                      <FieldLabel>{t("maxPrice")}</FieldLabel>
                      <span className="text-sm font-medium tabular-nums text-foreground">
                        {formatPkr(maxPrice[0] ?? maxCatalogPrice, locale)}
                      </span>
                    </div>
                    <Slider
                      aria-label={t("maxPrice")}
                      min={25000}
                      max={maxCatalogPrice}
                      step={25000}
                      value={maxPrice}
                      onValueChange={(val) => {
                        setMaxPrice(Array.isArray(val) ? val : [val])
                        resetPagination()
                      }}
                      className="py-2"
                    />
                  </Field>

                  <Separator />

                  <div className="flex items-center justify-between gap-3">
                    <FieldLabel
                      htmlFor="filter-instock"
                      className="cursor-pointer font-normal"
                    >
                      {t("inStockOnly")}
                    </FieldLabel>
                    <Switch
                      id="filter-instock"
                      checked={inStockOnly}
                      onCheckedChange={(checked) => {
                        feedback("toggle")
                        setInStockOnly(Boolean(checked))
                        resetPagination()
                      }}
                    />
                  </div>

                  {isAuthenticated && (
                    <div className="flex items-center justify-between gap-3">
                      <FieldLabel
                        htmlFor="filter-saved"
                        className="cursor-pointer font-normal"
                      >
                        <span className="inline-flex items-center gap-1.5">
                          <HeartIcon className="size-4" aria-hidden="true" />
                          <span>{t("savedOnly")}</span>
                          {wishlist.length > 0 && (
                            <span className="text-xs tabular-nums text-muted-foreground">
                              ({wishlist.length})
                            </span>
                          )}
                        </span>
                      </FieldLabel>
                      <Switch
                        id="filter-saved"
                        checked={savedOnly}
                        onCheckedChange={(checked) => {
                          feedback("toggle")
                          setSavedOnly(Boolean(checked))
                          resetPagination()
                        }}
                      />
                    </div>
                  )}
                </FieldGroup>
              </div>
              <SheetFooter>
                <Button
                  type="button"
                  size="lg"
                  onClick={() => setFiltersOpen(false)}
                  className="w-full"
                >
                  {t("resultsCount", { count: filtered.length })}
                </Button>
                {hasFilters && (
                  <Button
                    type="button"
                    variant="outline"
                    size="lg"
                    onClick={resetFilters}
                    className="w-full"
                  >
                    {tCommon("clearFilters")}
                  </Button>
                )}
              </SheetFooter>
            </SheetContent>
          </Sheet>

          <span className="col-span-2 text-xs tabular-nums text-muted-foreground sm:ms-auto sm:text-sm">
            {t("resultsCount", { count: filtered.length })}
          </span>
        </div>
      </div>

      {hasFilters && (
        <div className="flex flex-wrap items-center gap-2">
          {minRating !== "0" && (
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={() => {
                feedback("toggle")
                setMinRating("0")
                resetPagination()
              }}
            >
              {t("ratingAndUp", { rating: minRating })}
              <XIcon data-icon="inline-end" aria-hidden="true" />
            </Button>
          )}
          {brand !== "all" && (
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={() => {
                feedback("toggle")
                setBrand("all")
                resetPagination()
              }}
            >
              {brand}
              <XIcon data-icon="inline-end" aria-hidden="true" />
            </Button>
          )}
          {(maxPrice[0] ?? maxCatalogPrice) < maxCatalogPrice && (
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={() => {
                feedback("toggle")
                setMaxPrice([maxCatalogPrice])
                resetPagination()
              }}
            >
              ≤ {formatPkr(maxPrice[0] ?? maxCatalogPrice, locale)}
              <XIcon data-icon="inline-end" aria-hidden="true" />
            </Button>
          )}
          {inStockOnly && (
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={() => {
                feedback("toggle")
                setInStockOnly(false)
                resetPagination()
              }}
            >
              {t("inStockOnly")}
              <XIcon data-icon="inline-end" aria-hidden="true" />
            </Button>
          )}
          {effectiveSavedOnly && (
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={() => {
                feedback("toggle")
                setSavedOnly(false)
                resetPagination()
              }}
            >
              {t("savedOnly")}
              <XIcon data-icon="inline-end" aria-hidden="true" />
            </Button>
          )}
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={resetFilters}
          >
            {tCommon("clearFilters")}
          </Button>
        </div>
      )}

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
