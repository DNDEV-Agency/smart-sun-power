"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { motion } from "motion/react"
import { useLocale, useTranslations } from "next-intl"
import * as React from "react"
import { useForm } from "react-hook-form"
import { z } from "zod"

import { ReviewCard } from "@/components/review-card"
import { ShowMore } from "@/components/show-more"
import { ActionGroup, Button } from "@/components/ui/button"
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { Textarea } from "@/components/ui/textarea"
import { toast } from "@/components/ui/toast"
import { REVIEWS, type CustomerReview } from "@/data/content"
import { useFeedback } from "@/hooks/use-feedback"
import type { AppLocale } from "@/i18n/routing"
import { cn } from "@/lib/utils"

const PAGE_SIZE = 6

function createReviewSchema(locale: AppLocale) {
  return z.object({
    customerName: z
      .string()
      .trim()
      .min(2, locale === "ur" ? "اپنا نام درج کریں" : "Enter your name"),
    city: z
      .string()
      .trim()
      .min(2, locale === "ur" ? "اپنا شہر درج کریں" : "Enter your city"),
    systemInstalled: z
      .string()
      .trim()
      .min(
        2,
        locale === "ur"
          ? "سسٹم یا پروڈکٹ درج کریں"
          : "Enter system or product"
      ),
    quote: z
      .string()
      .trim()
      .min(
        12,
        locale === "ur"
          ? "اپنے تجربے کے بارے میں کم از کم ایک مختصر جملہ لکھیں"
          : "Write at least a short sentence about your experience"
      ),
  })
}

type ReviewFormValues = z.infer<ReturnType<typeof createReviewSchema>>

function createReviewMeta() {
  const now = new Date()
  return {
    id: `rev-user-${now.getTime()}`,
    date: now.toISOString().slice(0, 10),
  }
}

export function ReviewsClient() {
  const t = useTranslations("reviews")
  const locale = useLocale() as AppLocale
  const feedback = useFeedback("pop")

  const [reviews, setReviews] = React.useState<CustomerReview[]>(REVIEWS)
  const [visibleCount, setVisibleCount] = React.useState(PAGE_SIZE)
  const [batchStart, setBatchStart] = React.useState(0)

  const reviewSchema = React.useMemo(
    () => createReviewSchema(locale),
    [locale]
  )

  const form = useForm<ReviewFormValues>({
    resolver: zodResolver(reviewSchema),
    mode: "all",
    defaultValues: {
      customerName: "",
      city: "",
      systemInstalled: "10kW Hybrid Package",
      quote: "",
    },
  })

  const shownCount = Math.min(visibleCount, reviews.length)
  const visibleReviews = React.useMemo(
    () => reviews.slice(0, shownCount),
    [reviews, shownCount]
  )

  const handleShowMore = () => {
    setBatchStart(shownCount)
    setVisibleCount((prev) => Math.min(reviews.length, prev + PAGE_SIZE))
  }

  const onSubmit = (values: ReviewFormValues) => {
    feedback("pop")
    const { id, date } = createReviewMeta()
    const created: CustomerReview = {
      id,
      customerName: values.customerName,
      avatar:
        "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=160&q=80",
      city: { en: values.city, ur: values.city },
      systemInstalled: {
        en: values.systemInstalled,
        ur: values.systemInstalled,
      },
      rating: 5,
      date,
      beforeBillPkr: 55000,
      afterBillPkr: 1500,
      quote: { en: values.quote, ur: values.quote },
      verified: true,
      image: "/images/hero-residential-solar.jpg",
    }
    setReviews((prev) => [created, ...prev])
    setBatchStart(0)
    form.reset()
    toast.success(t("reviewPublished"))
  }

  const { errors, isValid, isSubmitting } = form.formState

  return (
    <div className="flex flex-col gap-14">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {visibleReviews.map((rev, idx) => {
          const isNewBatch = batchStart > 0 && idx >= batchStart
          const isUserSubmitted = rev.id.startsWith("rev-user-")
          return (
            <motion.div
              key={rev.id}
              initial={
                isNewBatch || isUserSubmitted ? { opacity: 0, y: 12 } : false
              }
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.22,
                ease: [0.23, 1, 0.32, 1],
                delay: isNewBatch
                  ? Math.min(idx - batchStart, 5) * 0.04
                  : 0,
              }}
              className={cn(
                "min-w-0 border-border",
                idx > 0 ? "border-t pt-7" : "pt-0",
                "pb-7 last:pb-0",
                idx === 1 && "md:border-t-0 md:pt-0",
                idx < 2 ? "md:pb-9" : "md:pt-9",
                idx % 2 === 1 ? "md:border-s md:ps-8" : "md:pe-8",
                idx < 3
                  ? "lg:border-t-0 lg:pt-0 lg:pb-10"
                  : "lg:border-t lg:pt-10 lg:pb-10",
                idx % 3 !== 0
                  ? "lg:border-s lg:ps-8"
                  : "lg:border-s-0 lg:ps-0",
                idx % 3 !== 2 ? "lg:pe-8" : "lg:pe-0"
              )}
            >
              <ReviewCard review={rev} locale={locale} />
            </motion.div>
          )
        })}
      </div>

      <ShowMore
        shown={shownCount}
        total={reviews.length}
        onShowMore={handleShowMore}
      />

      <Separator />

      <section className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="min-w-0 lg:col-span-5">
          <h2 className="text-[28px] leading-[1.08] font-[450] tracking-[-0.035em] text-foreground sm:text-[34px] rtl:font-medium rtl:tracking-normal rtl:leading-[1.35]">
            {t("writeReviewTitle")}
          </h2>
        </div>

        <form
          onSubmit={form.handleSubmit(onSubmit)}
          noValidate
          className="min-w-0 lg:col-span-7"
        >
          <FieldGroup>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field data-invalid={!!errors.customerName}>
                <FieldLabel htmlFor="review-name">
                  {locale === "ur" ? "آپ کا نام" : "Your Name"}
                </FieldLabel>
                <Input
                  id="review-name"
                  autoComplete="name"
                  aria-invalid={!!errors.customerName}
                  placeholder="Hamza Khan…"
                  {...form.register("customerName")}
                />
                <FieldError errors={[errors.customerName]} />
              </Field>
              <Field data-invalid={!!errors.city}>
                <FieldLabel htmlFor="review-city">
                  {locale === "ur" ? "شہر / سوسائٹی" : "City / Society"}
                </FieldLabel>
                <Input
                  id="review-city"
                  aria-invalid={!!errors.city}
                  placeholder="Bahria Town Karachi / DHA Islamabad…"
                  {...form.register("city")}
                />
                <FieldError errors={[errors.city]} />
              </Field>
            </div>
            <Field data-invalid={!!errors.systemInstalled}>
              <FieldLabel htmlFor="review-system">
                {locale === "ur" ? "سسٹم / پروڈکٹ" : "System or Product"}
              </FieldLabel>
              <Input
                id="review-system"
                aria-invalid={!!errors.systemInstalled}
                {...form.register("systemInstalled")}
              />
              <FieldError errors={[errors.systemInstalled]} />
            </Field>
            <Field data-invalid={!!errors.quote}>
              <FieldLabel htmlFor="review-quote">
                {locale === "ur" ? "آپ کا تجربہ" : "Your Review"}
              </FieldLabel>
              <Textarea
                id="review-quote"
                rows={3}
                aria-invalid={!!errors.quote}
                placeholder="Share how installation, generation, or support went…"
                {...form.register("quote")}
              />
              <FieldError errors={[errors.quote]} />
            </Field>
            <ActionGroup>
              <Button
                type="submit"
                size="xl"
                fit="mobileFull"
                disabled={!isValid || isSubmitting}
              >
                {t("submitReview")}
              </Button>
            </ActionGroup>
          </FieldGroup>
        </form>
      </section>
    </div>
  )
}
