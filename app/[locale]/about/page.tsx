import { ArrowRightIcon, CheckIcon } from "lucide-react"
import { getTranslations, setRequestLocale } from "next-intl/server"

import { CalBookingButton } from "@/components/cal-booking-trigger"
import { Reveal } from "@/components/motion-primitives"
import { ProductImage } from "@/components/product-image"
import { ActionGroup, Button } from "@/components/ui/button"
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
  "Fox ESS",
  "Sungrow",
  "LONGi Solar",
  "JinkoSolar",
  "Canadian Solar",
  "GoodWe",
  "Inverex",
  "Solis",
  "Pylontech",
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
    <div className="mx-auto flex max-w-5xl flex-col gap-14 px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <Reveal>
        <h1 className="text-[34px] leading-[1.04] font-[450] tracking-[-0.045em] text-foreground sm:text-[44px] rtl:font-medium rtl:tracking-normal rtl:leading-[1.35]">
          {t("title")}
        </h1>
      </Reveal>

      <Reveal delay={0.04}>
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-muted">
          <ProductImage
            src="/images/live/project-bahria-4.jpg"
            alt={t("title")}
            kind="service"
            fit="cover"
            sizes="(max-width: 1024px) 100vw, 1024px"
            priority
            className="size-full"
          />
        </div>
      </Reveal>

      <Reveal>
        <section className="grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-8">
          <h2 className="text-xl font-[450] tracking-[-0.025em] text-foreground sm:text-2xl md:col-span-4 rtl:font-medium rtl:tracking-normal">
            {t("missionTitle")}
          </h2>
          <p className="text-base leading-relaxed text-muted-foreground sm:text-lg md:col-span-8">
            {t("missionBody")}
          </p>
        </section>
      </Reveal>

      <Separator />

      <Reveal>
        <section className="grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-8">
          <h2 className="text-xl font-[450] tracking-[-0.025em] text-foreground sm:text-2xl md:col-span-4 rtl:font-medium rtl:tracking-normal">
            {t("standardsTitle")}
          </h2>
          <ul className="flex flex-col gap-4 md:col-span-8">
            {STANDARDS.map((item) => (
              <li
                key={item.en}
                className="flex items-start gap-3 text-base leading-relaxed text-foreground"
              >
                <CheckIcon
                  className="mt-1 size-4 shrink-0 text-foreground"
                  aria-hidden="true"
                />
                <span>{typedLocale === "ur" ? item.ur : item.en}</span>
              </li>
            ))}
          </ul>
        </section>
      </Reveal>

      <Separator />

      <Reveal>
        <section className="grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-8">
          <h2 className="text-xl font-[450] tracking-[-0.025em] text-foreground sm:text-2xl md:col-span-4 rtl:font-medium rtl:tracking-normal">
            {t("brandsTitle")}
          </h2>
          <div
            className="grid grid-cols-2 gap-x-8 gap-y-5 sm:grid-cols-4 md:col-span-8"
            translate="no"
          >
            {PARTNER_BRANDS.map((brand) => (
              <span
                key={brand}
                className="text-base font-medium tracking-[-0.015em] text-foreground sm:text-lg"
              >
                {brand}
              </span>
            ))}
          </div>
        </section>
      </Reveal>

      <Separator />

      <Reveal>
        <ActionGroup>
          <Button size="xl" fit="adaptive" render={<Link href="/shop" />}>
            {typedLocale === "ur" ? "سولر شاپ دیکھیں" : "Browse Equipment"}
            <ArrowRightIcon
              data-icon="inline-end"
              className="rtl:rotate-180"
              aria-hidden="true"
            />
          </Button>
          <CalBookingButton
            label={tCommon("bookConsultation")}
            variant="outline"
            size="xl"
            fit="adaptive"
          />
        </ActionGroup>
      </Reveal>
    </div>
  )
}
