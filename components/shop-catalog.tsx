"use client"

import { SearchIcon, SlidersHorizontalIcon, XIcon } from "lucide-react"
import { useLocale, useTranslations } from "next-intl"
import * as React from "react"

import { ProductCard } from "@/components/product-card"
import { SimplePagination } from "@/components/simple-pagination"
import { Button } from "@/components/ui/button"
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
import { useRouter } from "@/i18n/navigation"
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
  const [page, setPage] = React.useState(1)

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

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const safePage = Math.min(page, totalPages)
  const startIdx = (safePage - 1) * PAGE_SIZE
  const paginated = React.useMemo(
    () => filtered.slice(startIdx, startIdx + PAGE_SIZE),
    [filtered, startIdx]
  )

  const handlePageChange = (next: number) => {
    setPage(next)
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const resetFilters = () => {
    feedback("toggle")
    setQuery("")
    setBrand("all")
    setSort("featured")
    setMaxPrice([MAX_CATALOG_PRICE])
    setPage(1)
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
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-3 border-b border-border py-4 lg:flex-row lg:items-center">
        <div className="w-full lg:max-w-xs">
          <InputGroup>
            <InputGroupInput
              aria-label={t("searchLabel")}
              value={query}
              onChange={(e) => {
                setQuery(e.target.value)
                setPage(1)
              }}
              placeholder={
                locale === "ur"
                  ? "پینل، انورٹر، 10kW تلاش کریں…"
                  : "Search equipment…"
              }
            />
            <InputGroupAddon>
              <SearchIcon aria-hidden="true" />
            </InputGroupAddon>
          </InputGroup>
        </div>

        <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-center lg:flex-1">
          <Select
            items={categoryItems}
            value={initialCategory ?? "all"}
            onValueChange={(val) => {
              feedback("tick")
              setPage(1)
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
              setPage(1)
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
              <div className="flex flex-1 flex-col gap-6 px-6">
                <Field>
                  <FieldLabel>{t("brandLabel")}</FieldLabel>
                  <Select
                    items={brands}
                    value={brand}
                    onValueChange={(val) => {
                      feedback("tick")
                      setBrand(val ?? "all")
                      setPage(1)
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
                      setPage(1)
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

      {paginated.length === 0 ? (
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
            {paginated.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="flex flex-col items-center gap-3 border-t border-border pt-6">
            <SimplePagination
              page={safePage}
              totalPages={totalPages}
              onPageChange={handlePageChange}
            />
            <p className="text-xs tabular-nums text-muted-foreground">
              {locale === "ur"
                ? `${filtered.length} میں سے ${startIdx + 1}–${Math.min(startIdx + PAGE_SIZE, filtered.length)} پروڈکٹس`
                : `Showing ${startIdx + 1}–${Math.min(startIdx + PAGE_SIZE, filtered.length)} of ${filtered.length} products`}
            </p>
          </div>
        </div>
      )}
    </div>
  )
}
