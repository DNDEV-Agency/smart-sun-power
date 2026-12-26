"use client"

import { ArrowRightIcon, StarIcon } from "lucide-react"
import { useLocale, useTranslations } from "next-intl"

import { CalBookingButton } from "@/components/cal-booking-trigger"
import { AnimatedMetricCard } from "@/components/home/animated-stat"
import { ActionGroup } from "@/components/ui/button"
import { Link } from "@/i18n/navigation"
import type { AppLocale } from "@/i18n/routing"

export function AboutMetricsSection() {
  const t = useTranslations("home")
  const tCommon = useTranslations("common")
  const locale = useLocale() as AppLocale

  return (
    <section
      style={{ backgroundColor: "var(--solar-about-bg)" }}
      className="ssp-deferred-section w-full overflow-x-clip text-[var(--solar-ink)]"
    >
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-12 px-4 py-16 sm:px-6 sm:py-22 lg:grid-cols-12 lg:items-center lg:gap-16 lg:px-8 lg:py-26">
        {/* Clean editorial copy column */}
        <div className="flex min-w-0 flex-col gap-5 lg:col-span-5">
          <h2 className="text-[34px] leading-[1.04] font-semibold tracking-[-0.04em] text-[var(--solar-ink)] sm:text-[44px] lg:text-[52px] rtl:font-[family-name:var(--font-urdu)] rtl:leading-[1.35] rtl:tracking-normal">
            {t("aboutTitle")}
          </h2>
          <p className="max-w-[46ch] text-[15.5px] leading-relaxed text-[var(--solar-ink)]/90 sm:text-[17px]">
            {t("aboutBody")}
          </p>

          <ActionGroup className="pt-3">
            <CalBookingButton
              label={tCommon("bookConsultation")}
              size="lg"
              fit="adaptive"
              className="bg-[var(--solar-cta)] text-[var(--solar-cta-ink)] shadow-none hover:bg-[var(--solar-cta-hover)]"
            />
            <Link
              href="/about"
              className="inline-flex h-11 min-w-fit flex-1 items-center justify-center gap-2 rounded-full border-[1.5px] border-[var(--solar-ink)] bg-transparent px-5 text-[15px] font-semibold whitespace-nowrap text-[var(--solar-ink)] transition-[transform,background-color,color] duration-150 ease-[var(--ease-out)] hover:bg-[var(--solar-ink)] hover:text-[var(--solar-about-bg)] active:scale-[0.97] @md/actions:flex-initial"
            >
              <span>{t("aboutCta")}</span>
              <ArrowRightIcon
                className="size-4 rtl:rotate-180"
                aria-hidden="true"
              />
            </Link>
          </ActionGroup>
        </div>

        {/* Unboxed vertical stack of 4 animated metrics (zero grey dividers) */}
        <div className="flex min-w-0 flex-col gap-7 lg:col-span-7">
          <AnimatedMetricCard
            value={1200}
            format
            suffix="+"
            delay={0}
            label={t("statInstallationsLabel")}
            detail={t("statInstallationsDetail")}
            className="flex min-w-0 flex-col"
          />

          <AnimatedMetricCard
            value={5.0}
            decimals={1}
            suffix={
              <StarIcon
                className="ms-2 inline-block size-[0.58em] fill-[var(--solar-orange)] text-[var(--solar-orange)] align-[0.06em]"
                aria-hidden="true"
              />
            }
            delay={0.08}
            label={t("statRatingLabel")}
            detail={t("statRatingDetail")}
            className="flex min-w-0 flex-col"
          />

          <AnimatedMetricCard
            value={2018}
            prefix={locale === "ur" ? undefined : "Since\u00A0"}
            suffix={locale === "ur" ? "\u00A0سے" : undefined}
            delay={0.16}
            label={t("statSinceLabel")}
            detail={t("statSinceDetail")}
            className="flex min-w-0 flex-col"
          />

          <AnimatedMetricCard
            value={24}
            suffix="/7"
            delay={0.24}
            label={t("statSupportLabel")}
            detail={t("statSupportDetail")}
            className="flex min-w-0 flex-col"
          />
        </div>
      </div>
    </section>
  )
}
