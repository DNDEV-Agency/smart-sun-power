"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { BadgeCheckIcon, StarIcon } from "lucide-react"
import { useLocale, useTranslations } from "next-intl"
import * as React from "react"
import { useForm } from "react-hook-form"
import { z } from "zod"

import { ProductImage } from "@/components/product-image"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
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
  quote: z.string().min(12, "Write at least a short sentence about your experience"),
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
  const tCommon = useTranslations("common")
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
      systemInstalled: { en: values.systemInstalled, ur: values.systemInstalled },
      rating: 5,
      date,
      beforeBillPkr: 55000,
      afterBillPkr: 1500,
      quote: { en: values.quote, ur: values.quote },
      verified: true,
      image:
        "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=800&q=75",
    }
    setReviews((prev) => [created, ...prev])
    form.reset()
    toast.success(t("reviewPublished"))
  }

  return (
    <div className="flex flex-col gap-10">
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {reviews.map((rev) => (
          <Card key={rev.id} className="flex flex-col overflow-hidden p-0">
            <div className="relative aspect-[16/9] w-full overflow-hidden">
              <ProductImage
                src={rev.image}
                alt={rev.customerName}
                sizes="(max-width: 768px) 100vw, 33vw"
                className="size-full"
              />
            </div>
            <CardContent className="flex flex-1 flex-col gap-4 p-5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <Avatar className="size-9">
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
                    <span className="flex items-center gap-1 text-sm font-semibold">
                      {rev.customerName}
                      {rev.verified && (
                        <BadgeCheckIcon
                          className="size-3.5 text-muted-foreground"
                          aria-label={tCommon("verified")}
                        />
                      )}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {getLocalized(rev.city, locale)}
                    </span>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-semibold">
                  <StarIcon className="size-3.5 fill-foreground text-foreground" />
                  {rev.rating.toFixed(1)}
                </span>
              </div>

              <Badge variant="secondary" className="w-fit">
                {getLocalized(rev.systemInstalled, locale)}
              </Badge>

              <p className="flex-1 text-sm leading-relaxed text-muted-foreground">
                “{getLocalized(rev.quote, locale)}”
              </p>

              <div className="grid grid-cols-2 gap-2 rounded-xl bg-muted/60 p-3 text-xs">
                <div>
                  <span className="text-muted-foreground">{t("beforeBill")}</span>
                  <p className="mt-0.5 font-mono font-semibold">
                    {formatPkr(rev.beforeBillPkr, locale)}
                  </p>
                </div>
                <div>
                  <span className="text-muted-foreground">{t("afterBill")}</span>
                  <p className="mt-0.5 font-mono font-semibold">
                    {rev.afterBillPkr < 0
                      ? `${formatPkr(Math.abs(rev.afterBillPkr), locale)} ${t("creditBalance")}`
                      : formatPkr(rev.afterBillPkr, locale)}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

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
                    placeholder="DHA Islamabad"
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
        </CardContent>
      </Card>
    </div>
  )
}
