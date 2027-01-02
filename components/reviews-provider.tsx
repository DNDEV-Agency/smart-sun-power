"use client"

import * as React from "react"

import { useStorefront } from "@/components/storefront-provider"
import {
  SEED_PRODUCT_REVIEWS,
  type ProductReview,
} from "@/data/product-reviews"

export interface ProductRatingStats {
  average: number
  count: number
  distribution: Record<1 | 2 | 3 | 4 | 5, number>
}

export interface NewProductReviewInput {
  productId: string
  authorName: string
  avatar?: string
  authorPhone?: string
  userId?: string
  city: string
  rating: 1 | 2 | 3 | 4 | 5
  title: string
  comment: string
  verifiedPurchase: boolean
}

interface ReviewsContextValue {
  allReviews: ProductReview[]
  getProductReviews: (productId: string) => ProductReview[]
  getProductStats: (productId: string) => ProductRatingStats
  getUserReviews: (userId?: string, phone?: string) => ProductReview[]
  addReview: (input: NewProductReviewInput) => ProductReview
  deleteReview: (reviewId: string) => void
  toggleHelpful: (reviewId: string) => void
  hasVotedHelpful: (reviewId: string) => boolean
  getHelpfulCount: (review: ProductReview) => number
}

const USER_REVIEWS_KEY = "smart-sun-power:product-reviews:v1"
const HELPFUL_VOTES_KEY = "smart-sun-power:review-helpful:v1"
const REVIEWS_EVENT = "smart-sun-power:reviews-change"

const EMPTY_REVIEWS: ProductReview[] = []
const EMPTY_VOTES: string[] = []

let cachedReviewsRaw: string | null = null
let cachedReviewsParsed: ProductReview[] = EMPTY_REVIEWS
let cachedVotesRaw: string | null = null
let cachedVotesParsed: string[] = EMPTY_VOTES

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback)
  window.addEventListener(REVIEWS_EVENT, callback)
  return () => {
    window.removeEventListener("storage", callback)
    window.removeEventListener(REVIEWS_EVENT, callback)
  }
}

function getUserReviewsSnapshot(): ProductReview[] {
  try {
    const raw = window.localStorage.getItem(USER_REVIEWS_KEY)
    if (raw === cachedReviewsRaw) return cachedReviewsParsed
    cachedReviewsRaw = raw
    if (!raw) {
      cachedReviewsParsed = EMPTY_REVIEWS
      return cachedReviewsParsed
    }
    const parsed = JSON.parse(raw)
    cachedReviewsParsed = Array.isArray(parsed) ? parsed : EMPTY_REVIEWS
    return cachedReviewsParsed
  } catch {
    return EMPTY_REVIEWS
  }
}

function getHelpfulVotesSnapshot(): string[] {
  try {
    const raw = window.localStorage.getItem(HELPFUL_VOTES_KEY)
    if (raw === cachedVotesRaw) return cachedVotesParsed
    cachedVotesRaw = raw
    if (!raw) {
      cachedVotesParsed = EMPTY_VOTES
      return cachedVotesParsed
    }
    const parsed = JSON.parse(raw)
    cachedVotesParsed = Array.isArray(parsed) ? parsed : EMPTY_VOTES
    return cachedVotesParsed
  } catch {
    return EMPTY_VOTES
  }
}

function writeUserReviews(next: ProductReview[]) {
  try {
    const raw = JSON.stringify(next)
    cachedReviewsRaw = raw
    cachedReviewsParsed = next
    window.localStorage.setItem(USER_REVIEWS_KEY, raw)
    window.dispatchEvent(new Event(REVIEWS_EVENT))
  } catch {
    // Ignore storage errors.
  }
}

function writeHelpfulVotes(next: string[]) {
  try {
    const raw = JSON.stringify(next)
    cachedVotesRaw = raw
    cachedVotesParsed = next
    window.localStorage.setItem(HELPFUL_VOTES_KEY, raw)
    window.dispatchEvent(new Event(REVIEWS_EVENT))
  } catch {
    // Ignore storage errors.
  }
}

function normalizePhone(phone?: string) {
  if (!phone) return ""
  return phone.replace(/\D/g, "").slice(-10)
}

const ReviewsContext = React.createContext<ReviewsContextValue | null>(null)

export function ReviewsProvider({ children }: { children: React.ReactNode }) {
  const { source } = useStorefront()
  const isLive = source === "erpnext"
  const [liveReviews, setLiveReviews] = React.useState<ProductReview[] | null>(
    null
  )
  const userReviews = React.useSyncExternalStore(
    subscribe,
    getUserReviewsSnapshot,
    () => EMPTY_REVIEWS
  )
  const helpfulVotes = React.useSyncExternalStore(
    subscribe,
    getHelpfulVotesSnapshot,
    () => EMPTY_VOTES
  )

  React.useEffect(() => {
    if (!isLive) return
    let active = true
    fetch("/api/storefront/reviews")
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { reviews?: ProductReview[] } | null) => {
        if (active && Array.isArray(data?.reviews)) {
          setLiveReviews(data.reviews)
        }
      })
      .catch(() => {
        if (active) setLiveReviews([])
      })
    return () => {
      active = false
    }
  }, [isLive])

  const allReviews = React.useMemo(
    () =>
      isLive
        ? [...userReviews, ...(liveReviews ?? [])]
        : [...userReviews, ...SEED_PRODUCT_REVIEWS],
    [isLive, liveReviews, userReviews]
  )

  const reviewsByProduct = React.useMemo(() => {
    const map = new Map<string, ProductReview[]>()
    for (const review of allReviews) {
      const existing = map.get(review.productId)
      if (existing) {
        existing.push(review)
      } else {
        map.set(review.productId, [review])
      }
    }
    return map
  }, [allReviews])

  const statsByProduct = React.useMemo(() => {
    const map = new Map<string, ProductRatingStats>()
    for (const [productId, list] of reviewsByProduct.entries()) {
      const distribution: Record<1 | 2 | 3 | 4 | 5, number> = {
        1: 0,
        2: 0,
        3: 0,
        4: 0,
        5: 0,
      }
      let sum = 0
      for (const item of list) {
        distribution[item.rating] += 1
        sum += item.rating
      }
      const count = list.length
      const average = count > 0 ? Math.round((sum / count) * 10) / 10 : 0
      map.set(productId, { average, count, distribution })
    }
    return map
  }, [reviewsByProduct])

  const helpfulSet = React.useMemo(() => new Set(helpfulVotes), [helpfulVotes])

  const getProductReviews = React.useCallback(
    (productId: string) => reviewsByProduct.get(productId) ?? EMPTY_REVIEWS,
    [reviewsByProduct]
  )

  const getProductStats = React.useCallback(
    (productId: string): ProductRatingStats =>
      statsByProduct.get(productId) ?? {
        average: 0,
        count: 0,
        distribution: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 },
      },
    [statsByProduct]
  )

  const getUserReviews = React.useCallback(
    (userId?: string, phone?: string) => {
      const normalizedTarget = normalizePhone(phone)
      return userReviews.filter((r) => {
        if (userId && r.userId === userId) return true
        if (
          normalizedTarget &&
          normalizePhone(r.authorPhone) === normalizedTarget
        ) {
          return true
        }
        return false
      })
    },
    [userReviews]
  )

  const addReview = React.useCallback((input: NewProductReviewInput) => {
    const created: ProductReview = {
      id: `pr-user-${Date.now()}`,
      productId: input.productId,
      authorName: input.authorName.trim(),
      avatar: input.avatar,
      authorPhone: input.authorPhone?.trim(),
      userId: input.userId,
      city: { en: input.city.trim(), ur: input.city.trim() },
      rating: input.rating,
      title: { en: input.title.trim(), ur: input.title.trim() },
      comment: { en: input.comment.trim(), ur: input.comment.trim() },
      date: new Date().toISOString().slice(0, 10),
      verifiedPurchase: input.verifiedPurchase,
      helpfulCount: 0,
      isUserSubmitted: true,
    }
    const prev = getUserReviewsSnapshot()
    writeUserReviews([created, ...prev])
    if (isLive) {
      void fetch("/api/storefront/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          itemCode: input.productId,
          rating: input.rating,
          title: input.title.trim(),
          comment: input.comment.trim(),
        }),
      }).catch(() => {
        // Keep optimistic local review; server error surfaces on refresh.
      })
    }
    return created
  }, [isLive])

  const deleteReview = React.useCallback((reviewId: string) => {
    const prev = getUserReviewsSnapshot()
    writeUserReviews(prev.filter((r) => r.id !== reviewId))
  }, [])

  const toggleHelpful = React.useCallback((reviewId: string) => {
    const prev = getHelpfulVotesSnapshot()
    if (prev.includes(reviewId)) {
      writeHelpfulVotes(prev.filter((id) => id !== reviewId))
    } else {
      writeHelpfulVotes([...prev, reviewId])
    }
  }, [])

  const hasVotedHelpful = React.useCallback(
    (reviewId: string) => helpfulSet.has(reviewId),
    [helpfulSet]
  )

  const getHelpfulCount = React.useCallback(
    (review: ProductReview) =>
      review.helpfulCount + (helpfulSet.has(review.id) ? 1 : 0),
    [helpfulSet]
  )

  const value = React.useMemo(
    () => ({
      allReviews,
      getProductReviews,
      getProductStats,
      getUserReviews,
      addReview,
      deleteReview,
      toggleHelpful,
      hasVotedHelpful,
      getHelpfulCount,
    }),
    [
      allReviews,
      getProductReviews,
      getProductStats,
      getUserReviews,
      addReview,
      deleteReview,
      toggleHelpful,
      hasVotedHelpful,
      getHelpfulCount,
    ]
  )

  return (
    <ReviewsContext.Provider value={value}>{children}</ReviewsContext.Provider>
  )
}

export function useProductReviews() {
  const ctx = React.useContext(ReviewsContext)
  if (!ctx) {
    throw new Error("useProductReviews must be used within ReviewsProvider")
  }
  return ctx
}
