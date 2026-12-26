"use client"

import { StarIcon } from "lucide-react"
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react"
import { useLocale, useTranslations } from "next-intl"
import * as React from "react"

import { GoogleColorIcon, WhatsAppIcon } from "@/components/brand-icons"
import { buildConsultationWhatsAppMessage } from "@/components/cal-booking-trigger"
import { AnimatedStat } from "@/components/home/animated-stat"
import {
  HeroSolarSceneMobileSvg,
  HeroSolarSceneSvg,
} from "@/components/home/solar-scene-svgs"
import {
  EditorialPhotoPlaceholder,
  useHomeVisualMode,
} from "@/components/home/visual-mode-provider"
import type { AppLocale } from "@/i18n/routing"
import { buildWhatsAppUrl } from "@/lib/site-config"
import { cn } from "@/lib/utils"

export function HeroSection() {
  const t = useTranslations("home")
  const locale = useLocale() as AppLocale
  const { mode } = useHomeVisualMode()
  const sectionRef = React.useRef<HTMLElement | null>(null)
  const prefersReducedMotion = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  })

  const skyY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [0, 26]
  )
  const hillsY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [0, 8]
  )
  const birdsX = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [0, 42]
  )
  const cloudsX = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [0, -24]
  )
  const cardY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [0, -22]
  )

  const whatsAppHref = buildWhatsAppUrl(
    buildConsultationWhatsAppMessage(locale)
  )

  return (
    <section
      ref={sectionRef}
      className="ssp-hero-sky relative flex min-h-[calc(100dvh-4rem)] w-full flex-col justify-between overflow-hidden text-[var(--solar-ink)] sm:justify-start md:min-h-[calc(100dvh-6.25rem)]"
    >
      {mode === "images" && (
        <div className="pointer-events-none absolute inset-0 z-0">
          <EditorialPhotoPlaceholder tone="yellow" />
        </div>
      )}

      {/* Compact elevated floating card */}
      <div
        className={cn(
          "relative z-10 mx-auto w-full max-w-7xl px-4 pt-7 sm:px-6 sm:pt-14 sm:pb-56 lg:px-8 lg:pt-12 lg:pb-60",
          mode === "images" ? "pb-12" : "pb-3"
        )}
      >
        <motion.div
          style={{ y: cardY }}
          className="ssp-floating-card flex max-w-[540px] flex-col gap-5 p-6 sm:p-8 lg:p-9"
        >
          <h1 className="text-[32px] leading-[1.05] font-semibold tracking-[-0.04em] text-foreground sm:text-[42px] lg:text-[48px] rtl:font-[family-name:var(--font-urdu)] rtl:text-[32px] rtl:leading-[1.35] rtl:tracking-normal sm:rtl:text-[40px]">
            {t("heroTitlePrefix").endsWith("#") ? (
              <>
                {t("heroTitlePrefix").slice(0, -1)}
                <span
                  dir="ltr"
                  className="inline-flex items-baseline whitespace-nowrap tabular-nums text-[var(--solar-orange)]"
                >
                  #<AnimatedStat value={1} duration={700} />
                </span>
              </>
            ) : (
              <>
                {t("heroTitlePrefix")}
                <AnimatedStat
                  value={1}
                  duration={700}
                  className="inline-flex items-baseline tabular-nums text-[var(--solar-orange)]"
                />
              </>
            )}
            {t("heroTitleSuffix")}
          </h1>

          <p className="max-w-[46ch] text-[15px] leading-relaxed text-foreground/85 sm:text-[16px]">
            {t("heroSubtitle")}
          </p>

          <div className="@container/actions flex w-full flex-wrap items-center gap-2.5 pt-1">
            <a
              href={whatsAppHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 min-w-fit flex-1 items-center justify-center gap-2.5 rounded-full border-[1.5px] border-[var(--solar-ink)] bg-[var(--solar-cta)] px-5 text-sm font-semibold whitespace-nowrap text-[var(--solar-cta-ink)] shadow-[0_2px_0_0_var(--solar-ink)] transition-[transform,background-color,box-shadow] duration-150 ease-[var(--ease-out)] hover:bg-[var(--solar-cta-hover)] active:translate-y-px active:scale-[0.97] active:shadow-none @sm/actions:flex-initial"
            >
              <WhatsAppIcon className="size-4.5 shrink-0" aria-hidden="true" />
              <span>{t("heroCtaPrimary")}</span>
            </a>

            <a
              href="#google-reviews"
              className="inline-flex h-11 min-w-fit flex-1 items-center justify-center gap-1.5 rounded-full border-[1.5px] border-foreground bg-transparent px-3.5 text-sm font-semibold whitespace-nowrap text-foreground transition-[transform,background-color,color] duration-150 ease-[var(--ease-out)] hover:bg-foreground hover:text-background active:scale-[0.97] @sm/actions:flex-initial"
            >
              <GoogleColorIcon className="size-4 shrink-0" />
              <AnimatedStat
                value={5.0}
                decimals={1}
                duration={550}
                className="tabular-nums"
              />
              <StarIcon
                className="size-3.5 fill-current text-[var(--solar-orange)]"
                aria-hidden="true"
              />
              <span className="text-xs font-semibold tabular-nums">
                (<AnimatedStat value={100} duration={650} suffix="+" />)
              </span>
            </a>
          </div>
        </motion.div>
      </div>

      {/* Portrait-optimized mobile illustration & panoramic tablet/desktop scene */}
      {mode === "illustrations" && (
        <>
          <div className="pointer-events-none relative z-0 mt-auto w-full sm:hidden rtl:-scale-x-100">
            <HeroSolarSceneMobileSvg
              skyY={skyY}
              hillsY={hillsY}
              birdsX={birdsX}
              cloudsX={cloudsX}
            />
          </div>
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-0 hidden items-end justify-end sm:flex">
            <div className="w-full max-w-[1400px] lg:w-[88%] rtl:-scale-x-100">
              <HeroSolarSceneSvg
                skyY={skyY}
                hillsY={hillsY}
                birdsX={birdsX}
                cloudsX={cloudsX}
              />
            </div>
          </div>
        </>
      )}
    </section>
  )
}
