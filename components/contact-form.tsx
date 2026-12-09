"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { ArrowRightIcon } from "lucide-react"
import { useLocale, useTranslations } from "next-intl"
import * as React from "react"
import { Controller, useForm } from "react-hook-form"
import { z } from "zod"

import { ActionGroup, Button } from "@/components/ui/button"
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Spinner } from "@/components/ui/spinner"
import { Textarea } from "@/components/ui/textarea"
import { toast } from "@/components/ui/toast"
import { useFeedback } from "@/hooks/use-feedback"
import type { AppLocale } from "@/i18n/routing"

const TOPICS = [
  { value: "installation", label: "New Solar Installation / Net Metering" },
  { value: "shop", label: "Panels, Inverter, or Battery Quote" },
  { value: "maintenance", label: "Maintenance / Fault Check" },
  { value: "upgrading", label: "System Upgrade / Lithium Retrofit" },
  { value: "dismantling", label: "Dismantling / Relocation" },
]

function createContactSchema(locale: AppLocale) {
  return z.object({
    name: z
      .string()
      .trim()
      .min(2, locale === "ur" ? "اپنا پورا نام درج کریں" : "Enter your name"),
    phone: z
      .string()
      .trim()
      .min(
        10,
        locale === "ur"
          ? "درست موبائل یا واٹس ایپ نمبر درج کریں"
          : "Enter a valid phone or WhatsApp number"
      ),
    city: z
      .string()
      .trim()
      .min(2, locale === "ur" ? "اپنا شہر درج کریں" : "Enter your city"),
    topic: z
      .string()
      .trim()
      .min(2, locale === "ur" ? "موضوع منتخب کریں" : "Select a topic"),
    message: z
      .string()
      .trim()
      .min(
        10,
        locale === "ur"
          ? "براہِ کرم مزید تفصیل درج کریں"
          : "Please add a few details"
      ),
  })
}

type ContactValues = z.infer<ReturnType<typeof createContactSchema>>

export function ContactForm() {
  const t = useTranslations("contact")
  const locale = useLocale() as AppLocale
  const feedback = useFeedback("pop")
  const [sending, setSending] = React.useState(false)

  const contactSchema = React.useMemo(
    () => createContactSchema(locale),
    [locale]
  )

  const form = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    mode: "all",
    defaultValues: {
      name: "",
      phone: "",
      city: "",
      topic: "installation",
      message: "",
    },
  })

  const onSubmit = async () => {
    setSending(true)
    feedback("pop")
    await new Promise((r) => setTimeout(r, 450))
    setSending(false)
    form.reset()
    toast.success(t("sentSuccess"))
  }

  const { errors, isValid } = form.formState

  return (
    <section className="flex flex-col gap-5">
      <h2 className="text-xl font-[450] tracking-[-0.025em] text-foreground sm:text-2xl rtl:font-medium rtl:tracking-normal rtl:leading-[1.35]">
        {t("formTitle")}
      </h2>
      <form onSubmit={form.handleSubmit(onSubmit)} noValidate>
        <FieldGroup>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field data-invalid={!!errors.name}>
              <FieldLabel htmlFor="contact-name">{t("name")}</FieldLabel>
              <Input
                id="contact-name"
                autoComplete="name"
                aria-invalid={!!errors.name}
                placeholder="Ahmed Siddiqui…"
                {...form.register("name")}
              />
              <FieldError errors={[errors.name]} />
            </Field>
            <Field data-invalid={!!errors.phone}>
              <FieldLabel htmlFor="contact-phone">{t("phone")}</FieldLabel>
              <Input
                id="contact-phone"
                type="tel"
                autoComplete="tel"
                inputMode="tel"
                dir="ltr"
                aria-invalid={!!errors.phone}
                placeholder="+92 331 1118325…"
                {...form.register("phone")}
              />
              <FieldError errors={[errors.phone]} />
            </Field>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <Field data-invalid={!!errors.city}>
              <FieldLabel htmlFor="contact-city">{t("city")}</FieldLabel>
              <Input
                id="contact-city"
                autoComplete="address-level2"
                aria-invalid={!!errors.city}
                placeholder="Islamabad / Karachi / Lahore…"
                {...form.register("city")}
              />
              <FieldError errors={[errors.city]} />
            </Field>

            <Controller
              control={form.control}
              name="topic"
              render={({ field, fieldState }) => (
                <Field data-invalid={!!fieldState.error}>
                  <FieldLabel>{t("topic")}</FieldLabel>
                  <Select
                    items={TOPICS}
                    value={field.value}
                    onValueChange={(val) =>
                      field.onChange(val ?? "installation")
                    }
                    placeholder={t("topic")}
                  >
                    <SelectTrigger aria-label={t("topic")} className="w-full">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        {TOPICS.map((item) => (
                          <SelectItem key={item.value} value={item.value}>
                            {item.label}
                          </SelectItem>
                        ))}
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                  <FieldError errors={[fieldState.error]} />
                </Field>
              )}
            />
          </div>

          <Field data-invalid={!!errors.message}>
            <FieldLabel htmlFor="contact-message">{t("message")}</FieldLabel>
            <Textarea
              id="contact-message"
              rows={4}
              aria-invalid={!!errors.message}
              placeholder="Monthly bill around PKR 60,000, 10 Marla house in Bahria Town…"
              {...form.register("message")}
            />
            <FieldError errors={[errors.message]} />
          </Field>

          <ActionGroup>
            <Button
              type="submit"
              size="xl"
              fit="mobileFull"
              disabled={!isValid || sending}
            >
              {sending && <Spinner data-icon="inline-start" />}
              <span>{t("send")}</span>
              {!sending && (
                <ArrowRightIcon
                  data-icon="inline-end"
                  className="rtl:rotate-180"
                  aria-hidden="true"
                />
              )}
            </Button>
          </ActionGroup>
        </FieldGroup>
      </form>
    </section>
  )
}
