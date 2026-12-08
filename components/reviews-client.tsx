"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useLocale, useTranslations } from "next-intl"
import * as React from "react"
import { useForm } from "react-hook-form"
import { z } from "zod"

import { ProductImage } from "@/components/product-image"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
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
import { getLocalized } from "@/data/catalog"
import { REVIEWS, type CustomerReview } from "@/data/content"
import { useFeedback } from "@/hooks/use-feedback"
import type { AppLocale } from "@/i18n/routing"
import { formatPkr } from "@/lib/site-config"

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

  const form = useForm<ReviewFormValues>({
    resolver: zodResolver(reviewSchema),
    defaultValues: {
      customerName: "",
      city: "",
      systemInstalled: "10kW Hybrid Package",
      quote: "",
    },
  })

  const onSubmit = (values: ReviewFormValues) => {
    feedback("pop")
    const { id, date } = createReviewMeta()
    const created: CustomerReview = {
      id,
      customerName: values.customerName,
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
    form.reset()
    toast.success(t("reviewPublished"))
  }

  return (
    <div className="flex flex-col gap-16">
      <div className="grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
        {reviews.map((rev) => (
          <article key={rev.id} className="flex flex-col gap-4">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-secondary">
              <ProductImage
                src={rev.image}
                alt={rev.customerName}
                sizes="(max-width: 768px) 100vw, 33vw"
                className="size-full"
              />
            </div>

            <div className="flex flex-1 flex-col gap-3">
              <p className="text-xs font-medium text-muted-foreground">
                {getLocalized(rev.systemInstalled, locale)}
              </p>

              <p className="flex-1 text-sm leading-relaxed text-foreground">
                “{getLocalized(rev.quote, locale)}”
              </p>

              <div className="grid grid-cols-2 gap-3 border-y py-3 text-xs">
                <div className="flex flex-col gap-0.5">
                  <span className="text-muted-foreground">
                    {t("beforeBill")}
                  </span>
                  <span className="font-mono font-medium tabular-nums text-muted-foreground line-through">
                    {formatPkr(rev.beforeBillPkr, locale)}
                  </span>
                </div>
                <div className="flex flex-col gap-0.5">
                  <span className="text-muted-foreground">
                    {t("afterBill")}
                  </span>
                  <span className="font-mono font-semibold tabular-nums text-foreground">
                    {rev.afterBillPkr < 0
                      ? `${formatPkr(Math.abs(rev.afterBillPkr), locale)} ${t("creditBalance")}`
                      : formatPkr(rev.afterBillPkr, locale)}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Avatar className="size-8">
                  <AvatarFallback>
                    {rev.customerName
                      .split(" ")
                      .map((n) => n[0])
                      .join("")
                      .slice(0, 2)
                      .toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <div className="flex flex-col">
                  <span className="text-sm font-medium text-foreground">
                    {rev.customerName}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {getLocalized(rev.city, locale)}
                  </span>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      <Separator />

      <Card className="mx-auto w-full max-w-2xl">
        <CardHeader>
          <CardTitle>{t("writeReviewTitle")}</CardTitle>
          <CardDescription>{t("writeReviewSubtitle")}</CardDescription>
        </CardHeader>
        <CardContent>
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
                  placeholder="Share how installation, generation, or support went..."
                  {...form.register("quote")}
                />
                <FieldError errors={[form.formState.errors.quote]} />
              </Field>
              <Button type="submit" size="lg" className="w-fit">
                {t("submitReview")}
              </Button>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
