"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useLocale, useTranslations } from "next-intl"
import * as React from "react"
import { useForm } from "react-hook-form"
import { z } from "zod"

import { ReviewCard } from "@/components/review-card"
import { SimplePagination } from "@/components/simple-pagination"
import { Button } from "@/components/ui/button"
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

const PAGE_SIZE = 6

const reviewSchema = z.object({
  customerName: z.string().min(2, "Enter your name"),
  city: z.string().min(2, "Enter your city"),
  systemInstalled: z.string().min(2, "Enter system or product"),
  quote: z
    .string()
    .min(12, "Write at least a short sentence about your experience"),
})

type ReviewFormValues = z.infer<typeof reviewSchema>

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
  const [page, setPage] = React.useState(1)

  const form = useForm<ReviewFormValues>({
    resolver: zodResolver(reviewSchema),
    defaultValues: {
      customerName: "",
      city: "",
      systemInstalled: "10kW Hybrid Package",
      quote: "",
    },
  })

  const totalPages = Math.max(1, Math.ceil(reviews.length / PAGE_SIZE))
  const safePage = Math.min(page, totalPages)
  const startIdx = (safePage - 1) * PAGE_SIZE
  const visibleReviews = React.useMemo(
    () => reviews.slice(startIdx, startIdx + PAGE_SIZE),
    [reviews, startIdx]
  )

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
    setPage(1)
    form.reset()
    toast.success(t("reviewPublished"))
  }

  return (
    <div className="flex flex-col gap-12">
      <div className="grid gap-x-8 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
        {visibleReviews.map((rev) => (
          <div key={rev.id} className="border-t border-border pt-6">
            <ReviewCard
              review={rev}
              locale={locale}
              beforeLabel={t("beforeBill")}
              afterLabel={t("afterBill")}
              creditLabel={t("creditBalance")}
            />
          </div>
        ))}
      </div>

      <div className="flex flex-col items-center gap-3">
        <SimplePagination
          page={safePage}
          totalPages={totalPages}
          onPageChange={(next) => {
            setPage(next)
            window.scrollTo({ top: 0, behavior: "smooth" })
          }}
        />
        <p className="text-xs tabular-nums text-muted-foreground">
          {locale === "ur"
            ? `${reviews.length} میں سے ${startIdx + 1}–${Math.min(startIdx + PAGE_SIZE, reviews.length)} ریویوز`
            : `Showing ${startIdx + 1}–${Math.min(startIdx + PAGE_SIZE, reviews.length)} of ${reviews.length} reviews`}
        </p>
      </div>

      <Separator />

      <section className="mx-auto flex w-full max-w-2xl flex-col gap-6">
        <div className="flex flex-col gap-1">
          <h2 className="text-xl font-semibold tracking-tight">
            {t("writeReviewTitle")}
          </h2>
          <p className="text-sm text-muted-foreground">
            {t("writeReviewSubtitle")}
          </p>
        </div>

        <form onSubmit={form.handleSubmit(onSubmit)}>
          <FieldGroup>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field data-invalid={!!form.formState.errors.customerName}>
                <FieldLabel htmlFor="review-name">
                  {locale === "ur" ? "آپ کا نام" : "Your Name"}
                </FieldLabel>
                <Input
                  id="review-name"
                  aria-invalid={!!form.formState.errors.customerName}
                  placeholder="Hamza Khan"
                  {...form.register("customerName")}
                />
                <FieldError errors={[form.formState.errors.customerName]} />
              </Field>
              <Field data-invalid={!!form.formState.errors.city}>
                <FieldLabel htmlFor="review-city">
                  {locale === "ur" ? "شہر / سوسائٹی" : "City / Society"}
                </FieldLabel>
                <Input
                  id="review-city"
                  aria-invalid={!!form.formState.errors.city}
                  placeholder="Bahria Town Karachi / DHA Islamabad"
                  {...form.register("city")}
                />
                <FieldError errors={[form.formState.errors.city]} />
              </Field>
            </div>
            <Field data-invalid={!!form.formState.errors.systemInstalled}>
              <FieldLabel htmlFor="review-system">
                {locale === "ur" ? "سسٹم / پروڈکٹ" : "System or Product"}
              </FieldLabel>
              <Input
                id="review-system"
                aria-invalid={!!form.formState.errors.systemInstalled}
                {...form.register("systemInstalled")}
              />
              <FieldError errors={[form.formState.errors.systemInstalled]} />
            </Field>
            <Field data-invalid={!!form.formState.errors.quote}>
              <FieldLabel htmlFor="review-quote">
                {locale === "ur" ? "آپ کا تجربہ" : "Your Review"}
              </FieldLabel>
              <Textarea
                id="review-quote"
                rows={3}
                aria-invalid={!!form.formState.errors.quote}
                placeholder="Share how installation, generation, or support went…"
                {...form.register("quote")}
              />
              <FieldError errors={[form.formState.errors.quote]} />
            </Field>
            <Button type="submit" size="lg" className="w-fit">
              {t("submitReview")}
            </Button>
          </FieldGroup>
        </form>
      </section>
    </div>
  )
}
