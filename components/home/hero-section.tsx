"use client"

import { PackageIcon } from "lucide-react"
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react"
import Image from "next/image"
import { useLocale, useTranslations } from "next-intl"
import * as React from "react"

import { WhatsAppIcon } from "@/components/brand-icons"
import { buildConsultationWhatsAppMessage } from "@/components/cal-booking-trigger"
import {
  HeroSolarSceneMobileSvg,
  HeroSolarSceneSvg,
} from "@/components/home/solar-scene-svgs"
import { useHomeVisualMode } from "@/components/home/visual-mode-provider"
import { Link } from "@/i18n/navigation"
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
      className="ssp-hero-sky relative flex min-h-dvh w-full flex-col justify-between overflow-hidden text-[var(--solar-ink)] sm:justify-start"
    >
      {mode === "images" && (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 rtl:-scale-x-100"
          >
            <Image
              src="/images/hero-banner.png"
              alt=""
              fill
              sizes="100vw"
              loading="eager"
              fetchPriority="high"
              className="object-cover object-[70%_bottom] sm:object-[center_65%]"
            />
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 z-[1] h-36 bg-gradient-to-b from-[#fff7ef]/55 via-[#fff7ef]/22 to-transparent"
          />
        </>
      )}

      {/* Frosted glass hero card cleared beneath the overlaid header */}
      <div
        className={cn(
          "relative z-10 mx-auto w-full max-w-7xl px-4 pt-24 sm:px-6 sm:pt-28 sm:pb-48 md:pt-36 lg:px-8 lg:pt-38 lg:pb-52",
          mode === "images" ? "pb-52" : "pb-6"
        )}
      >
        <motion.div
          style={{ y: cardY }}
          className="ssp-glass-card flex max-w-[540px] flex-col gap-5 p-6 sm:p-8 lg:max-w-[624px] lg:p-9 xl:max-w-[648px]"
        >
          <h1 className="text-[32px] leading-[1.05] font-semibold tracking-[-0.04em] text-foreground sm:text-[42px] lg:text-[48px] rtl:font-[family-name:var(--font-urdu)] rtl:text-[32px] rtl:leading-[1.35] rtl:tracking-normal sm:rtl:text-[40px]">
            {t("heroTitlePrefix")}
            <span className="text-[var(--solar-orange-ink)]">
              {t("heroTitleHighlight")}
            </span>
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
              className="inline-flex h-11 min-w-fit flex-1 items-center justify-center gap-2.5 rounded-full bg-[var(--solar-cta)] px-5 text-sm font-semibold whitespace-nowrap text-[var(--solar-cta-ink)] transition-[transform,background-color] duration-150 ease-[var(--ease-out)] hover:bg-[var(--solar-cta-hover)] active:scale-[0.97] @sm/actions:flex-initial"
            >
              <WhatsAppIcon className="size-4.5 shrink-0" aria-hidden="true" />
              <span>{t("heroCtaPrimary")}</span>
            </a>

            <Link
              href="/shop/packages"
              className="inline-flex h-11 min-w-fit flex-1 items-center justify-center gap-1.5 rounded-full bg-white/85 px-4 text-sm font-semibold whitespace-nowrap text-foreground backdrop-blur-sm transition-[transform,background-color] duration-150 ease-[var(--ease-out)] hover:bg-white active:scale-[0.97] @sm/actions:flex-initial"
            >
              <PackageIcon className="size-4 shrink-0" aria-hidden="true" />
              <span>{t("heroCtaPackages")}</span>
            </Link>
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
