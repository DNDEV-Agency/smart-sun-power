"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { SendIcon } from "lucide-react"
import { useTranslations } from "next-intl"
import * as React from "react"
import { Controller, useForm } from "react-hook-form"
import { z } from "zod"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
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

const TOPICS = [
  { value: "installation", label: "New Solar Installation / Net Metering" },
  { value: "shop", label: "Panels, Inverter, or Battery Quote" },
  { value: "maintenance", label: "Maintenance / Fault Check" },
  { value: "upgrading", label: "System Upgrade / Lithium Retrofit" },
  { value: "dismantling", label: "Dismantling / Relocation" },
]

const contactSchema = z.object({
  name: z.string().min(2, "Enter your name"),
  phone: z.string().min(10, "Enter a valid phone or WhatsApp number"),
  city: z.string().min(2, "Enter your city"),
  topic: z.string().min(2, "Select a topic"),
  message: z.string().min(10, "Please add a few details"),
})

type ContactValues = z.infer<typeof contactSchema>

export function ContactForm() {
  const t = useTranslations("contact")
  const feedback = useFeedback("pop")
  const [sending, setSending] = React.useState(false)

  const form = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      phone: "+92 3",
      city: "Islamabad",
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

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t("formTitle")}</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <FieldGroup>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field data-invalid={!!form.formState.errors.name}>
                <FieldLabel htmlFor="contact-name">{t("name")}</FieldLabel>
                <Input
                  id="contact-name"
                  aria-invalid={!!form.formState.errors.name}
                  placeholder="Ahmed Siddiqui"
                  {...form.register("name")}
                />
                <FieldError errors={[form.formState.errors.name]} />
              </Field>
              <Field data-invalid={!!form.formState.errors.phone}>
                <FieldLabel htmlFor="contact-phone">{t("phone")}</FieldLabel>
                <Input
                  id="contact-phone"
                  type="tel"
                  autoComplete="tel"
                  dir="ltr"
                  aria-invalid={!!form.formState.errors.phone}
                  placeholder="+92 331 1118325"
                  {...form.register("phone")}
                />
                <FieldError errors={[form.formState.errors.phone]} />
              </Field>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <Field data-invalid={!!form.formState.errors.city}>
                <FieldLabel htmlFor="contact-city">{t("city")}</FieldLabel>
                <Input
                  id="contact-city"
                  aria-invalid={!!form.formState.errors.city}
                  placeholder="Islamabad / Karachi / Lahore"
                  {...form.register("city")}
                />
                <FieldError errors={[form.formState.errors.city]} />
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
                      <SelectTrigger aria-label={t("topic")}>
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

            <Field data-invalid={!!form.formState.errors.message}>
              <FieldLabel htmlFor="contact-message">{t("message")}</FieldLabel>
              <Textarea
                id="contact-message"
                rows={4}
                aria-invalid={!!form.formState.errors.message}
                placeholder="Monthly bill around PKR 60,000, 10 Marla house in Bahria Town…"
                {...form.register("message")}
              />
              <FieldError errors={[form.formState.errors.message]} />
            </Field>

            <Button type="submit" size="lg" disabled={sending} className="w-fit">
              {sending ? (
                <Spinner data-icon="inline-start" />
              ) : (
                <SendIcon data-icon="inline-start" />
              )}
              {t("send")}
            </Button>
          </FieldGroup>
        </form>
      </CardContent>
    </Card>
  )
}
