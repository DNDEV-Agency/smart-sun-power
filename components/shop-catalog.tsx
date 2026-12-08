"use client"

import { SearchIcon, SlidersHorizontalIcon } from "lucide-react"
import { useLocale, useTranslations } from "next-intl"
import * as React from "react"

import { ProductCard } from "@/components/product-card"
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
import { Separator } from "@/components/ui/separator"
import { Slider } from "@/components/ui/slider"
import {
  CATEGORIES,
  getLocalized,
  PRODUCTS,
  type ProductCategorySlug,
} from "@/data/catalog"
import { useFeedback } from "@/hooks/use-feedback"
import { Link } from "@/i18n/navigation"
import type { AppLocale } from "@/i18n/routing"
import { formatPkr } from "@/lib/site-config"

const MAX_CATALOG_PRICE = 2500000

export function ShopCatalog({
  initialCategory,
}: {
  initialCategory?: ProductCategorySlug
}) {
  const t = useTranslations("shop")
  const tCommon = useTranslations("common")
  const locale = useLocale() as AppLocale
  const feedback = useFeedback("tick")

  const [query, setQuery] = React.useState("")
  const [brand, setBrand] = React.useState("all")
  const [sort, setSort] = React.useState("featured")
  const [maxPrice, setMaxPrice] = React.useState<number[]>([MAX_CATALOG_PRICE])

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

  const resetFilters = () => {
    feedback("toggle")
    setQuery("")
    setBrand("all")
    setSort("featured")
    setMaxPrice([MAX_CATALOG_PRICE])
  }

  const hasFilters =
    Boolean(query) ||
    brand !== "all" ||
    (maxPrice[0] ?? MAX_CATALOG_PRICE) < MAX_CATALOG_PRICE

  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        <Button
          size="sm"
          variant={!initialCategory ? "default" : "ghost"}
          render={<Link href="/shop" />}
          className="shrink-0"
        >
          {t("allCategories")}
        </Button>
        {CATEGORIES.map((cat) => (
          <Button
            key={cat.slug}
            size="sm"
            variant={initialCategory === cat.slug ? "default" : "ghost"}
            render={<Link href={`/shop/${cat.slug}`} />}
            className="shrink-0"
          >
            {getLocalized(cat.name, locale)}
          </Button>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-12 md:items-end">
        <div className="md:col-span-4">
          <Field>
            <FieldLabel htmlFor="shop-search">{t("searchLabel")}</FieldLabel>
            <InputGroup>
              <InputGroupInput
                id="shop-search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  locale === "ur"
                    ? "مثلاً 10 کلو واٹ، لونگی، گڈوی..."
                    : "e.g. 10kW, LONGi, GoodWe, lithium..."
                }
              />
              <InputGroupAddon>
                <SearchIcon />
              </InputGroupAddon>
            </InputGroup>
          </Field>
        </div>

        <div className="md:col-span-2">
          <Field>
            <FieldLabel>{t("brandLabel")}</FieldLabel>
            <Select
              items={brands}
              value={brand}
              onValueChange={(val) => {
                feedback("tick")
                setBrand(val ?? "all")
              }}
              placeholder={t("allBrands")}
            >
              <SelectTrigger aria-label={t("brandLabel")}>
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
        </div>

        <div className="md:col-span-3">
          <Field>
            <div className="flex items-center justify-between gap-2">
              <FieldLabel>{t("maxPrice")}</FieldLabel>
              <span className="font-mono text-xs tabular-nums text-muted-foreground">
                {formatPkr(maxPrice[0] ?? MAX_CATALOG_PRICE, locale)}
              </span>
            </div>
            <Slider
              aria-label={t("maxPrice")}
              min={25000}
              max={MAX_CATALOG_PRICE}
              step={25000}
              value={maxPrice}
              onValueChange={(val) =>
                setMaxPrice(Array.isArray(val) ? val : [val])
              }
              className="py-2"
            />
          </Field>
        </div>

        <div className="md:col-span-3">
          <Field>
            <FieldLabel>{t("sortLabel")}</FieldLabel>
            <Select
              items={sortOptions}
              value={sort}
              onValueChange={(val) => {
                feedback("tick")
                setSort(val ?? "featured")
              }}
              placeholder={t("sortFeatured")}
            >
              <SelectTrigger aria-label={t("sortLabel")}>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  {sortOptions.map((item) => (
                    <SelectItem key={item.value} value={item.value}>
                      {item.label}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
          </Field>
        </div>
      </div>

      <div className="flex flex-col gap-4">
        <Separator />
        <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
          <span className="font-mono tabular-nums">
            {t("resultsCount", { count: filtered.length })}
          </span>
          {hasFilters && (
            <Button
              type="button"
              variant="ghost"
              size="xs"
              onClick={resetFilters}
            >
              {tCommon("clearFilters")}
            </Button>
          )}
        </div>
      </div>

      {filtered.length === 0 ? (
        <Empty>
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <SlidersHorizontalIcon />
            </EmptyMedia>
            <EmptyTitle>{t("emptyTitle")}</EmptyTitle>
            <EmptyDescription>{t("emptyDescription")}</EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <Button type="button" onClick={resetFilters}>
              {tCommon("clearFilters")}
            </Button>
          </EmptyContent>
        </Empty>
      ) : (
        <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((product, index) => (
            <ProductCard
              key={product.id}
              product={product}
              priority={index < 3}
            />
          ))}
        </div>
      )}
    </div>
  )
}
