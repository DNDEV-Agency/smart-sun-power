import { CheckCircle2Icon } from "lucide-react"
import { getTranslations, setRequestLocale } from "next-intl/server"

import { CalBookingButton } from "@/components/cal-booking-trigger"
import { ProductImage } from "@/components/product-image"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Link } from "@/i18n/navigation"
import type { AppLocale } from "@/i18n/routing"
import { buildPageMetadata } from "@/lib/seo"

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  const typedLocale = locale as AppLocale
  return buildPageMetadata({
    title:
      typedLocale === "ur"
        ? "اسمارٹ سن پاور کے بارے میں"
        : "About SmartSunPower",
    description:
      typedLocale === "ur"
        ? "اسلام آباد اور بحریہ ٹاؤن کراچی دفاتر سے پاکستان بھر میں تصدیق شدہ ٹیر-1 سولر انجینئرنگ۔"
        : "Learn about SmartSunPower Pakistan: barcode-verified Tier-1 solar hardware, rooftop engineering standards, and offices in Islamabad and Bahria Town Karachi.",
    path: "/about",
    locale: typedLocale,
  })
}

const PARTNER_BRANDS = [
  "LONGi Solar",
  "JinkoSolar",
  "Canadian Solar",
  "GoodWe",
  "Inverex",
  "Solis",
  "Pylontech",
  "Narada",
]

const STANDARDS = [
  {
    en: "Factory barcode verification for every Tier-1 panel before roof mounting",
    ur: "چھت پر چڑھانے سے پہلے ہر ٹیر-1 پینل کے فیکٹری بارکوڈ کی تصدیق",
  },
  {
    en: "14-gauge hot-dip galvanized structures with stainless SS-304 hardware",
    ur: "14 گیج ہاٹ ڈپ گیلوانائزڈ فریم اور SS-304 اسٹین لیس نٹ بولٹ",
  },
  {
    en: "Dedicated AC/DC surge protection boxes, voltage guards, and dual copper earthing",
    ur: "مکمل اے سی/ڈی سی سرج پروٹیکشن، وولٹیج گارڈ اور ڈبل کاپر ارتھنگ",
  },
  {
    en: "Complete KE, IESCO, LESCO, and MEPCO green-meter filing and follow-up",
    ur: "کے الیکٹرک، آئیسکو، لیسکو اور میپکو نیٹ میٹرنگ کی مکمل سہولت",
  },
]

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  setRequestLocale(locale)
  const typedLocale = locale as AppLocale
  const t = await getTranslations("about")
  const tCommon = await getTranslations("common")

  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-14 px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
      <div className="flex flex-col gap-4">
        <p className="text-xs font-medium tracking-widest text-muted-foreground uppercase">
          Islamabad · Bahria Town Karachi · Lahore
        </p>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          {t("title")}
        </h1>
        <p className="max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          {t("subtitle")}
        </p>
      </div>

      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-3xl bg-secondary">
        <ProductImage
          src="/images/scene-solar-engineer.jpg"
          alt={t("title")}
          priority
          sizes="(max-width: 1024px) 100vw, 960px"
          className="size-full"
        />
      </div>

      <section className="grid gap-8 md:grid-cols-12">
        <h2 className="text-xl font-semibold tracking-tight md:col-span-4">
          {t("missionTitle")}
        </h2>
        <p className="text-sm leading-relaxed text-muted-foreground sm:text-base md:col-span-8">
          {t("missionBody")}
        </p>
      </section>

      <Separator />

      <div className="grid gap-12 md:grid-cols-2">
        <section className="flex flex-col gap-5">
          <h2 className="text-xl font-semibold tracking-tight">
            {t("standardsTitle")}
          </h2>
          <div className="flex flex-col gap-3.5">
            {STANDARDS.map((item) => (
              <div key={item.en} className="flex items-start gap-3 text-sm">
                <CheckCircle2Icon className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                <span className="leading-relaxed text-foreground">
                  {typedLocale === "ur" ? item.ur : item.en}
                </span>
              </div>
            ))}
          </div>
        </section>

        <section className="flex flex-col gap-5">
          <h2 className="text-xl font-semibold tracking-tight">
            {t("brandsTitle")}
          </h2>
          <div className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm font-medium text-foreground">
            {PARTNER_BRANDS.map((brand) => (
              <div key={brand} className="border-b py-2.5">
                {brand}
              </div>
            ))}
          </div>
        </section>
      </div>

      <Separator />

      <div className="flex flex-wrap gap-3">
        <Button size="lg" render={<Link href="/shop" />}>
          {typedLocale === "ur" ? "سولر شاپ دیکھیں" : "Browse Equipment"}
        </Button>
        <CalBookingButton
          label={tCommon("bookConsultation")}
          variant="outline"
          size="lg"
        />
      </div>
    </div>
  )
}
