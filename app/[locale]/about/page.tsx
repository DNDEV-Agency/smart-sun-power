import { CheckCircle2Icon } from "lucide-react"
import { getTranslations, setRequestLocale } from "next-intl/server"

import { CalBookingButton } from "@/components/cal-booking-trigger"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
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
    title: typedLocale === "ur" ? "اسمارٹ سن پاور کے بارے میں" : "About SmartSunPower",
    description:
      typedLocale === "ur"
        ? "اسلام آباد سے پاکستان بھر میں تصدیق شدہ ٹیر-1 سولر انجینئرنگ۔"
        : "Learn about SmartSunPower Pakistan: barcode-verified Tier-1 solar hardware, PEC/AEDB engineering standards, and nationwide support.",
    path: "/about",
    locale: typedLocale,
  })
}

const PARTNER_BRANDS = [
  "LONGi Solar",
  "JinkoSolar",
  "Canadian Solar",
  "Inverex",
  "GoodWe",
  "Solis",
  "Pylontech",
  "Narada",
]

const STANDARDS = [
  {
    en: "100% barcode-verified A-Grade Tier-1 solar panels with factory documentation",
    ur: "100% بارکوڈ تصدیق شدہ اے-گریڈ ٹیر-1 سولر پینلز",
  },
  {
    en: "14-gauge hot-dip galvanized wind-rated structures with SS-304 hardware",
    ur: "14 گیج ہاٹ ڈپ گیلوانائزڈ فریم اور SS-304 نٹ بولٹ",
  },
  {
    en: "Dedicated AC/DC surge protection, voltage guards, and twin copper earthing",
    ur: "مکمل اے سی/ڈی سی سرج پروٹیکشن اور ڈبل کاپر ارتھنگ",
  },
  {
    en: "End-to-end IESCO, LESCO, MEPCO & K-Electric green meter documentation",
    ur: "آئیسکو، لیسکو، میپکو اور کے الیکٹرک نیٹ میٹرنگ کی مکمل سہولت",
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
    <div className="mx-auto flex max-w-5xl flex-col gap-10 px-4 py-8 sm:px-6 sm:py-12">
      <div className="flex flex-col gap-3">
        <Badge variant="secondary" className="w-fit">
          Islamabad · Rawalpindi · Lahore · Nationwide PK
        </Badge>
        <h1 className="text-2xl font-bold tracking-tight sm:text-4xl">
          {t("title")}
        </h1>
        <p className="max-w-2xl text-base leading-relaxed text-muted-foreground">
          {t("subtitle")}
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>{t("missionTitle")}</CardTitle>
        </CardHeader>
        <CardContent className="text-sm leading-relaxed text-muted-foreground sm:text-base">
          {t("missionBody")}
        </CardContent>
      </Card>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>{t("standardsTitle")}</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            {STANDARDS.map((item) => (
              <div key={item.en} className="flex items-start gap-2.5 text-sm">
                <CheckCircle2Icon className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                <span>{typedLocale === "ur" ? item.ur : item.en}</span>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>{t("brandsTitle")}</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-2">
            {PARTNER_BRANDS.map((brand) => (
              <Badge
                key={brand}
                variant="outline"
                className="px-3 py-1.5 text-sm font-medium"
              >
                {brand}
              </Badge>
            ))}
          </CardContent>
        </Card>
      </div>

      <div className="flex flex-wrap gap-3">
        <Button size="lg" render={<Link href="/shop" />}>
          {typedLocale === "ur" ? "سولر شاپ دیکھیں" : "Explore Solar Shop"}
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
