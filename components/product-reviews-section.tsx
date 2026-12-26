"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { RollingNumber } from "@kitlangton/rolling-number/react"
import {
  BadgeCheckIcon,
  LockIcon,
  MessageSquarePlusIcon,
  StarIcon,
  ThumbsUpIcon,
  Trash2Icon,
  XIcon,
} from "lucide-react"
import { useInView, useReducedMotion } from "motion/react"
import { useLocale, useTranslations } from "next-intl"
import * as React from "react"
import { useForm } from "react-hook-form"
import { z } from "zod"

import { getUserInitials, useAuth } from "@/components/auth-provider"
import { useCart } from "@/components/cart-provider"
import { useProductReviews } from "@/components/reviews-provider"
import { ShowMore } from "@/components/show-more"
import { StarRating, StarRatingInput } from "@/components/star-rating"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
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
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Progress } from "@/components/ui/progress"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { Textarea } from "@/components/ui/textarea"
import { toast } from "@/components/ui/toast"
import { getLocalized, type Product } from "@/data/catalog"
import { useFeedback } from "@/hooks/use-feedback"
import type { AppLocale } from "@/i18n/routing"
import { cn } from "@/lib/utils"

const PAGE_SIZE = 4
const RATING_FORMAT: Intl.NumberFormatOptions = {
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
}

function formatReviewDate(isoDate: string, locale: AppLocale) {
  const parsed = new Date(`${isoDate}T00:00:00Z`)
  if (Number.isNaN(parsed.getTime())) return isoDate
  return new Intl.DateTimeFormat(locale === "ur" ? "ur-PK" : "en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(parsed)
}

function createProductReviewSchema(locale: AppLocale) {
  return z.object({
    city: z
      .string()
      .trim()
      .min(2, locale === "ur" ? "اپنا شہر درج کریں" : "Enter your city"),
    title: z
      .string()
      .trim()
      .min(
        4,
        locale === "ur"
          ? "ریویو کا مختصر عنوان درج کریں"
          : "Add a short headline (min 4 characters)"
      ),
    comment: z
      .string()
      .trim()
      .min(
        15,
        locale === "ur"
          ? "اپنے تجربے کے بارے میں کم از کم ایک جملہ لکھیں"
          : "Write at least 15 characters about your experience"
      ),
  })
}

type ReviewFormValues = z.infer<ReturnType<typeof createProductReviewSchema>>

export function ProductReviewsSection({ product }: { product: Product }) {
  const t = useTranslations("product")
  const tCommon = useTranslations("common")
  const locale = useLocale() as AppLocale
  const feedback = useFeedback("tick")

  const { user, isAuthenticated, openAuthModal } = useAuth()
  const { hasPurchasedProduct } = useCart()
  const {
    getProductReviews,
    getProductStats,
    getUserReviews,
    addReview,
    deleteReview,
    toggleHelpful,
    hasVotedHelpful,
    getHelpfulCount,
  } = useProductReviews()

  const reviews = getProductReviews(product.id)
  const stats = getProductStats(product.id)
  const productTitle = getLocalized(product.name, locale)

  const hasPurchased =
    isAuthenticated && hasPurchasedProduct(product.id, user?.phone)
  const userExistingReview = React.useMemo(() => {
    if (!user) return undefined
    return getUserReviews(user.id, user.phone).find(
      (r) => r.productId === product.id
    )
  }, [user, getUserReviews, product.id])

  const [starFilter, setStarFilter] = React.useState<number | null>(null)
  const [verifiedOnly, setVerifiedOnly] = React.useState(false)
  const [sortBy, setSortBy] = React.useState<
    "newest" | "helpful" | "highest" | "lowest"
  >("newest")
  const [visibleCount, setVisibleCount] = React.useState(PAGE_SIZE)
  const [dialogOpen, setDialogOpen] = React.useState(false)
  const [ratingValue, setRatingValue] = React.useState<1 | 2 | 3 | 4 | 5>(5)

  const summaryRef = React.useRef<HTMLElement | null>(null)
  const summaryInView = useInView(summaryRef, { once: true, amount: 0.35 })
  const prefersReducedMotion = useReducedMotion()
  const animateSummary = Boolean(prefersReducedMotion || summaryInView)

  const schema = React.useMemo(
    () => createProductReviewSchema(locale),
    [locale]
  )

  const form = useForm<ReviewFormValues>({
    resolver: zodResolver(schema),
    mode: "all",
    defaultValues: {
      city: user?.city ?? "",
      title: "",
      comment: "",
    },
  })

  const openReviewModal = () => {
    form.reset({
      city: user?.city ?? "",
      title: "",
      comment: "",
    })
    setRatingValue(5)
    feedback("open")
    setDialogOpen(true)
  }

  const filteredReviews = React.useMemo(() => {
    const list = reviews.filter((review) => {
      if (starFilter !== null && review.rating !== starFilter) return false
      if (verifiedOnly && !review.verifiedPurchase) return false
      return true
    })

    if (sortBy === "helpful") {
      return [...list].sort(
        (a, b) => getHelpfulCount(b) - getHelpfulCount(a)
      )
    }
    if (sortBy === "highest") {
      return [...list].sort((a, b) => b.rating - a.rating)
    }
    if (sortBy === "lowest") {
      return [...list].sort((a, b) => a.rating - b.rating)
    }
    return [...list].sort((a, b) => b.date.localeCompare(a.date))
  }, [reviews, starFilter, verifiedOnly, sortBy, getHelpfulCount])

  const shownCount = Math.min(visibleCount, filteredReviews.length)
  const visibleReviews = filteredReviews.slice(0, shownCount)

  const sortOptions = React.useMemo(
    () => [
      { value: "newest", label: t("sortNewest") },
      { value: "helpful", label: t("sortHelpful") },
      { value: "highest", label: t("sortHighest") },
      { value: "lowest", label: t("sortLowest") },
    ],
    [t]
  )

  const handleSubmit = (values: ReviewFormValues) => {
    if (!user || !hasPurchased) return
    addReview({
      productId: product.id,
      authorName: user.fullName,
      avatar: user.avatar,
      authorPhone: user.phone,
      userId: user.id,
      city: values.city,
      rating: ratingValue,
      title: values.title,
      comment: values.comment,
      verifiedPurchase: true,
    })
    feedback("pop")
    toast.success(t("reviewPublished"))
    setStarFilter(null)
    setVerifiedOnly(false)
    setDialogOpen(false)
  }

  const clearReviewFilters = () => {
    feedback("toggle")
    setStarFilter(null)
    setVerifiedOnly(false)
    setVisibleCount(PAGE_SIZE)
  }

  const { errors, isValid } = form.formState

  const renderReviewAction = () => {
    if (!isAuthenticated) {
      return (
        <Button
          type="button"
          variant="outline"
          size="default"
          onClick={() => {
            feedback("open")
            openAuthModal({
              reason: t("verifiedBuyersOnly"),
            })
          }}
        >
          <LockIcon data-icon="inline-start" aria-hidden="true" />
          {t("signInToReview")}
        </Button>
      )
    }

    if (userExistingReview) {
      return (
        <Badge variant="secondary" className="gap-1.5 px-3 py-1.5">
          <BadgeCheckIcon className="size-4" aria-hidden="true" />
          {t("alreadyReviewed")}
        </Badge>
      )
    }

    if (!hasPurchased) {
      return (
        <div className="inline-flex items-center gap-2 text-xs text-muted-foreground sm:text-sm">
          <LockIcon className="size-4 shrink-0" aria-hidden="true" />
          <span>{t("purchaseRequiredToReview")}</span>
        </div>
      )
    }

    return (
      <Button type="button" size="default" onClick={openReviewModal}>
        <MessageSquarePlusIcon data-icon="inline-start" aria-hidden="true" />
        {t("writeReview")}
      </Button>
    )
  }

  return (
    <section
      id="reviews"
      className="flex scroll-mt-24 flex-col gap-8 border-t border-border pt-10"
    >
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-col gap-1.5">
          <h2 className="text-2xl font-[450] tracking-[-0.03em] text-foreground sm:text-[28px] rtl:font-medium rtl:tracking-normal rtl:leading-[1.35]">
            {t("reviews")}
          </h2>
          <p className="text-sm text-muted-foreground">
            {stats.count > 0
              ? t("reviewsCount", { count: stats.count })
              : t("noReviewsYet")}
          </p>
        </div>

        {renderReviewAction()}
      </div>

      {stats.count === 0 ? (
        <Empty className="border-y border-border py-14">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <StarIcon aria-hidden="true" />
            </EmptyMedia>
            <EmptyTitle>{t("noReviewsYet")}</EmptyTitle>
            <EmptyDescription>{t("noReviewsDesc")}</EmptyDescription>
          </EmptyHeader>
          <EmptyContent>{renderReviewAction()}</EmptyContent>
        </Empty>
      ) : (
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Editorial hairline summary column (matching checkout aside language) */}
          <aside
            ref={summaryRef}
            className="flex min-w-0 flex-col gap-5 lg:sticky lg:top-24 lg:col-span-4 lg:border-e lg:border-border lg:pe-10"
          >
            <div className="flex items-center gap-4">
              <span
                dir="ltr"
                className="text-4xl font-semibold tracking-[-0.03em] tabular-nums text-foreground"
              >
                <RollingNumber
                  value={animateSummary ? stats.average : 0}
                  format={RATING_FORMAT}
                  duration={560}
                />
              </span>
              <div className="flex flex-col gap-1">
                <StarRating value={stats.average} size="md" />
                <span className="text-xs text-muted-foreground">
                  {t("reviewsCount", { count: stats.count })}
                </span>
              </div>
            </div>

            <Separator />

            <div className="flex flex-col gap-1.5">
              {([5, 4, 3, 2, 1] as const).map((star, rowIdx) => {
                const count = stats.distribution[star]
                const pct =
                  stats.count > 0 ? Math.round((count / stats.count) * 100) : 0
                const isSelected = starFilter === star
                return (
                  <button
                    key={star}
                    type="button"
                    disabled={count === 0 && !isSelected}
                    onClick={() => {
                      feedback("tick")
                      setStarFilter((prev) => (prev === star ? null : star))
                      setVisibleCount(PAGE_SIZE)
                    }}
                    aria-pressed={isSelected}
                    className={cn(
                      "flex w-full items-center gap-3 rounded-xl px-2 py-2 text-start transition-colors hover:bg-muted/80 disabled:pointer-events-none disabled:opacity-45",
                      isSelected && "bg-secondary"
                    )}
                  >
                    <span className="inline-flex w-10 shrink-0 items-center gap-1 text-xs font-medium tabular-nums text-foreground">
                      <span>{star}</span>
                      <StarIcon
                        className="size-3.5 fill-foreground text-foreground"
                        aria-hidden="true"
                      />
                    </span>
                    <div className="flex-1">
                      <Progress
                        size="sm"
                        value={animateSummary ? pct : 0}
                        delayMs={prefersReducedMotion ? 0 : rowIdx * 45}
                        aria-label={`${star} star reviews: ${pct}%`}
                        className="gap-0"
                      />
                    </div>
                    <span className="w-8 shrink-0 text-end text-xs tabular-nums text-muted-foreground">
                      {count}
                    </span>
                  </button>
                )
              })}
            </div>

            <p className="text-xs leading-relaxed text-muted-foreground">
              {t("verifiedBuyersOnly")}
            </p>
          </aside>

          {/* Reviews filter bar & editorial list */}
          <div className="flex min-w-0 flex-col gap-6 lg:col-span-8">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-wrap items-center gap-2">
                <Button
                  type="button"
                  size="sm"
                  variant={
                    starFilter === null && !verifiedOnly ? "default" : "outline"
                  }
                  onClick={clearReviewFilters}
                >
                  {t("filterAll")} ({stats.count})
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant={verifiedOnly ? "default" : "outline"}
                  onClick={() => {
                    feedback("tick")
                    setVerifiedOnly((prev) => !prev)
                    setVisibleCount(PAGE_SIZE)
                  }}
                >
                  <BadgeCheckIcon data-icon="inline-start" aria-hidden="true" />
                  {t("filterVerified")}
                </Button>
                {starFilter !== null && (
                  <Button
                    type="button"
                    size="sm"
                    variant="secondary"
                    onClick={() => {
                      feedback("toggle")
                      setStarFilter(null)
                    }}
                  >
                    {starFilter}★
                    <XIcon data-icon="inline-end" aria-hidden="true" />
                  </Button>
                )}
              </div>

              <Select
                items={sortOptions}
                value={sortBy}
                onValueChange={(val) => {
                  feedback("tick")
                  setSortBy(
                    (val as "newest" | "helpful" | "highest" | "lowest") ??
                      "newest"
                  )
                }}
                placeholder={t("sortNewest")}
              >
                <SelectTrigger
                  aria-label="Sort reviews"
                  className="w-full sm:w-48"
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent align="end">
                  <SelectGroup>
                    {sortOptions.map((opt) => (
                      <SelectItem key={opt.value} value={opt.value}>
                        {opt.label}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>

            {visibleReviews.length === 0 ? (
              <Empty>
                <EmptyHeader>
                  <EmptyMedia variant="icon">
                    <StarIcon aria-hidden="true" />
                  </EmptyMedia>
                  <EmptyTitle>{t("noMatchingReviews")}</EmptyTitle>
                  <EmptyDescription>
                    {t("noMatchingReviewsDesc")}
                  </EmptyDescription>
                </EmptyHeader>
                <EmptyContent>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={clearReviewFilters}
                  >
                    {tCommon("clearFilters")}
                  </Button>
                </EmptyContent>
              </Empty>
            ) : (
              <div className="flex flex-col divide-y divide-border border-y border-border">
                {visibleReviews.map((review) => {
                  const voted = hasVotedHelpful(review.id)
                  const helpfulTotal = getHelpfulCount(review)
                  const canDelete = Boolean(review.isUserSubmitted)

                  return (
                    <article
                      key={review.id}
                      className="flex flex-col gap-3.5 py-6 first:pt-5 last:pb-5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <StarRating value={review.rating} size="sm" />
                          <span
                            className="text-muted-foreground/50"
                            aria-hidden="true"
                          >
                            ·
                          </span>
                          <time
                            dateTime={review.date}
                            className="text-xs font-medium tabular-nums text-muted-foreground"
                          >
                            {formatReviewDate(review.date, locale)}
                          </time>
                        </div>

                        {review.verifiedPurchase && (
                          <Badge variant="secondary" className="gap-1">
                            <BadgeCheckIcon
                              className="size-3.5"
                              aria-hidden="true"
                            />
                            {t("verifiedPurchase")}
                          </Badge>
                        )}
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <h3 className="text-[15px] font-semibold text-foreground sm:text-base">
                          {getLocalized(review.title, locale)}
                        </h3>
                        <p className="text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
                          {getLocalized(review.comment, locale)}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                        <div className="flex items-center gap-3">
                          <Avatar size="default">
                            {review.avatar && (
                              <AvatarImage
                                src={review.avatar}
                                alt={review.authorName}
                              />
                            )}
                            <AvatarFallback>
                              {getUserInitials(review.authorName)}
                            </AvatarFallback>
                          </Avatar>
                          <div className="flex flex-col gap-0.5 text-xs">
                            <span className="font-medium text-foreground">
                              {review.authorName}
                            </span>
                            <span className="text-muted-foreground">
                              {getLocalized(review.city, locale)}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center gap-1.5">
                          <Button
                            type="button"
                            variant={voted ? "secondary" : "ghost"}
                            size="sm"
                            onClick={() => {
                              feedback("tick")
                              toggleHelpful(review.id)
                            }}
                            aria-pressed={voted}
                          >
                            <ThumbsUpIcon
                              data-icon="inline-start"
                              aria-hidden="true"
                            />
                            <span>{t("helpful")}</span>
                            {helpfulTotal > 0 && (
                              <span className="tabular-nums">
                                ({helpfulTotal})
                              </span>
                            )}
                          </Button>
                          {canDelete && (
                            <Button
                              type="button"
                              variant="ghost"
                              size="icon-sm"
                              aria-label="Delete review"
                              onClick={() => {
                                feedback("toggle")
                                deleteReview(review.id)
                                toast(
                                  locale === "ur"
                                    ? "ریویو حذف کر دیا گیا"
                                    : "Review removed"
                                )
                              }}
                            >
                              <Trash2Icon aria-hidden="true" />
                            </Button>
                          )}
                        </div>
                      </div>
                    </article>
                  )
                })}
              </div>
            )}

            {filteredReviews.length > shownCount && (
              <ShowMore
                shown={shownCount}
                total={filteredReviews.length}
                onShowMore={() =>
                  setVisibleCount((prev) =>
                    Math.min(filteredReviews.length, prev + PAGE_SIZE)
                  )
                }
              />
            )}
          </div>
        </div>
      )}

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-h-[90dvh] overflow-y-auto sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>
              {t("reviewModalTitle", { product: productTitle })}
            </DialogTitle>
            <DialogDescription>{t("reviewModalDesc")}</DialogDescription>
          </DialogHeader>

          <form
            onSubmit={form.handleSubmit(handleSubmit)}
            noValidate
            className="flex flex-col gap-5"
          >
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="review-rating">
                  {t("reviewRatingLabel")}
                </FieldLabel>
                <StarRatingInput
                  id="review-rating"
                  value={ratingValue}
                  onChange={setRatingValue}
                  locale={locale}
                />
              </Field>

              <Field data-invalid={!!errors.title}>
                <FieldLabel htmlFor="review-title">
                  {t("reviewHeadline")}
                </FieldLabel>
                <Input
                  id="review-title"
                  aria-invalid={!!errors.title}
                  placeholder={t("reviewHeadlinePlaceholder")}
                  {...form.register("title")}
                />
                <FieldError errors={[errors.title]} />
              </Field>

              <Field data-invalid={!!errors.comment}>
                <FieldLabel htmlFor="review-comment">
                  {t("reviewBody")}
                </FieldLabel>
                <Textarea
                  id="review-comment"
                  rows={4}
                  aria-invalid={!!errors.comment}
                  placeholder={t("reviewBodyPlaceholder")}
                  {...form.register("comment")}
                />
                <FieldError errors={[errors.comment]} />
              </Field>

              <Field data-invalid={!!errors.city}>
                <FieldLabel htmlFor="review-city">
                  {t("reviewCity")}
                </FieldLabel>
                <Input
                  id="review-city"
                  aria-invalid={!!errors.city}
                  placeholder={t("reviewCityPlaceholder")}
                  {...form.register("city")}
                />
                <FieldError errors={[errors.city]} />
              </Field>
            </FieldGroup>

            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => setDialogOpen(false)}
              >
                {locale === "ur" ? "منسوخ کریں" : "Cancel"}
              </Button>
              <Button type="submit" disabled={!isValid}>
                {t("reviewSubmit")}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </section>
  )
}
