"use client"

import type { VariantProps } from "class-variance-authority"
import { ArrowUpRightIcon, CheckIcon, PhoneIcon } from "lucide-react"
import { useLocale } from "next-intl"
import * as React from "react"

import { WhatsAppIcon } from "@/components/brand-icons"
import { Button, type buttonVariants } from "@/components/ui/button"
import { useFeedback } from "@/hooks/use-feedback"
import type { AppLocale } from "@/i18n/routing"
import { buildWhatsAppUrl, SITE_CONFIG } from "@/lib/site-config"

export function buildConsultationWhatsAppMessage(
  locale: AppLocale,
  contextLabel?: string
) {
  if (locale === "ur") {
    const intro = contextLabel
      ? `السلام علیکم اسمارٹ سن پاور! مجھے "${contextLabel}" کے بارے میں مفت سولر مشاورت درکار ہے۔`
      : "السلام علیکم اسمارٹ سن پاور! میں مفت سولر مشاورت لینا چاہتا ہوں۔"
    return `${intro}\n\n• شہر: \n• ماہانہ بجلی بل (روپے): \n• جگہ کی قسم (گھر / کمرشل / زرعی): \n• ضرورت (انسٹالیشن / سولر آلات): `
  }

  const intro = contextLabel
    ? `Assalam-o-Alaikum Smart Sun Power! I'd like a free solar consultation regarding ${contextLabel}.`
    : "Assalam-o-Alaikum Smart Sun Power! I'd like to book a free solar consultation."
  return `${intro}\n\n• City: \n• Monthly Electricity Bill (PKR): \n• Property Type (Home / Commercial / Farm): \n• Looking For (Turnkey Installation / Solar Products): `
}

export function CalBookingButton({
  label,
  message,
  context,
  variant = "default",
  size = "default",
  fit = "auto",
  className,
}: {
  label: string
  message?: string
  context?: string
  variant?: VariantProps<typeof buttonVariants>["variant"]
  size?: VariantProps<typeof buttonVariants>["size"]
  fit?: VariantProps<typeof buttonVariants>["fit"]
  className?: string
}) {
  const locale = useLocale() as AppLocale
  const feedback = useFeedback("open")

  const whatsAppHref = buildWhatsAppUrl(
    message ?? buildConsultationWhatsAppMessage(locale, context)
  )

  return (
    <Button
      variant={variant}
      size={size}
      fit={fit}
      className={className}
      onClick={() => feedback("open")}
      render={
        <a href={whatsAppHref} target="_blank" rel="noopener noreferrer" />
      }
    >
      <WhatsAppIcon data-icon="inline-start" aria-hidden="true" />
      {label}
    </Button>
  )
}

export function CalInlineEmbed() {
  const locale = useLocale() as AppLocale
  const [city, setCity] = React.useState(
    locale === "ur" ? "بحریہ ٹاؤن کراچی" : "Bahria Town Karachi"
  )
  const [bill, setBill] = React.useState("PKR 50,000 – 90,000")
  const [need, setNeed] = React.useState(
    locale === "ur" ? "10 کلو واٹ سولر انسٹالیشن" : "5kW–15kW Solar Installation"
  )

  const template = React.useMemo(() => {
    if (locale === "ur") {
      return `السلام علیکم اسمارٹ سن پاور! میں مفت سولر مشاورت لینا چاہتا ہوں۔\n\n• شہر: ${city}\n• ماہانہ بجلی بل: ${bill}\n• ضرورت: ${need}`
    }
    return `Assalam-o-Alaikum Smart Sun Power! I'd like a free solar consultation.\n\n• City: ${city}\n• Monthly Electricity Bill: ${bill}\n• Need: ${need}`
  }, [locale, city, bill, need])

  const [textOverride, setTextOverride] = React.useState<{
    template: string
    value: string
  } | null>(null)
  const text =
    textOverride && textOverride.template === template
      ? textOverride.value
      : template
  const setText = (value: string) => setTextOverride({ template, value })

  return (
    <div className="grid grid-cols-1 overflow-hidden rounded-2xl border border-border bg-card lg:grid-cols-12">
      <div className="flex min-w-0 flex-col justify-between gap-6 border-b border-border bg-muted/40 p-6 sm:p-8 lg:col-span-5 lg:border-e lg:border-b-0">
        <div className="flex flex-col gap-3">
          <h2 className="text-2xl font-semibold tracking-[-0.025em] text-foreground">
            {locale === "ur"
              ? "واٹس ایپ پر براہِ راست مشاورت"
              : "Direct WhatsApp Engineering Desk"}
          </h2>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {locale === "ur"
              ? "اپنی تفصیلات منتخب کریں، پیغام میں تبدیلی کریں اور براہِ راست ہمارے انجینئر کو بھیجیں۔"
              : "Pick your city and approximate bill, tweak the pre-filled message, and message our Karachi & Islamabad engineers directly."}
          </p>
        </div>

        <ul className="flex flex-col gap-2.5 text-sm text-foreground/85">
          {[
            locale === "ur" ? "اسی دن kW سائزنگ" : "Same-day kW sizing from your bill",
            locale === "ur" ? "نیٹ میٹرنگ فائلنگ" : "KE, IESCO & LESCO net metering",
            locale === "ur" ? "اصلی ٹیر-1 ریٹس" : "Live PKR hardware quotes",
          ].map((item) => (
            <li key={item} className="flex items-center gap-2">
              <CheckIcon
                className="size-4 shrink-0 text-[var(--solar-orange)]"
                aria-hidden="true"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap items-center gap-4 border-t border-border pt-4 text-xs text-muted-foreground">
          <a
            href={`tel:${SITE_CONFIG.phoneKarachi.replace(/\s+/g, "")}`}
            dir="ltr"
            className="inline-flex items-center gap-1.5 font-medium text-foreground hover:text-[var(--solar-orange-ink)]"
          >
            <PhoneIcon className="size-3.5" aria-hidden="true" />
            Khi: {SITE_CONFIG.phoneKarachi}
          </a>
          <a
            href={`tel:${SITE_CONFIG.phoneSales.replace(/\s+/g, "")}`}
            dir="ltr"
            className="inline-flex items-center gap-1.5 font-medium text-foreground hover:text-[var(--solar-orange-ink)]"
          >
            <PhoneIcon className="size-3.5" aria-hidden="true" />
            Isl: {SITE_CONFIG.phoneSales}
          </a>
        </div>
      </div>

      <div className="flex min-w-0 flex-col gap-5 p-6 sm:p-8 lg:col-span-7">
        <div className="flex flex-wrap gap-2">
          {["Bahria Town Karachi", "Islamabad / Rawalpindi", "Lahore"].map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCity(c)}
              className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                city === c
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-background text-foreground hover:border-foreground/40"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap gap-2">
          {[
            "5kW–15kW Solar Installation",
            "Commercial / Industrial Plant",
            "Buy Inverters / Panels / Batteries",
          ].map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => setNeed(n)}
              className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                need === n
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-background text-foreground hover:border-foreground/40"
              }`}
            >
              {n}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap gap-2">
          {["PKR 25,000 – 45,000", "PKR 50,000 – 90,000", "PKR 100,000+"].map(
            (b) => (
              <button
                key={b}
                type="button"
                onClick={() => setBill(b)}
                className={`rounded-full border px-3.5 py-1.5 text-xs font-medium tabular-nums transition-colors ${
                  bill === b
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-background text-foreground hover:border-foreground/40"
                }`}
              >
                {b}
              </button>
            )
          )}
        </div>

        <textarea
          rows={5}
          aria-label="Editable WhatsApp inquiry message"
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm leading-relaxed text-foreground outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30"
        />

        <Button
          size="xl"
          fit="mobileFull"
          className="sm:w-fit"
          render={
            <a
              href={buildWhatsAppUrl(text)}
              target="_blank"
              rel="noopener noreferrer"
            />
          }
        >
          <WhatsAppIcon data-icon="inline-start" aria-hidden="true" />
          {locale === "ur" ? "واٹس ایپ پر بھیجیں" : "Send on WhatsApp"}
          <ArrowUpRightIcon data-icon="inline-end" aria-hidden="true" />
        </Button>
      </div>
    </div>
  )
}
