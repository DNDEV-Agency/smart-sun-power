"use client"

import { ArrowRightIcon } from "lucide-react"
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react"
import Image from "next/image"
import { useLocale, useTranslations } from "next-intl"
import * as React from "react"

import { AgriculturalSolarSvg } from "@/components/home/agricultural-solar-svg"
import {
  CommercialSolarSceneSvg,
  ResidentialSolarSceneSvg,
} from "@/components/home/solar-scene-svgs"
import {
  EditorialPhotoPlaceholder,
  useHomeVisualMode,
} from "@/components/home/visual-mode-provider"
import { getLocalized } from "@/data/catalog"
import { SOLUTION_SERVICES } from "@/data/services"
import { Link } from "@/i18n/navigation"
import type { AppLocale } from "@/i18n/routing"
import { cn } from "@/lib/utils"

const SECTOR_TONES: Record<string, "yellow" | "neutral" | "orange"> = {
  "residential-solar-solutions": "yellow",
  "commercial-solar-solutions": "neutral",
  "agricultural-solar-solutions": "orange",
}

const SECTOR_BACKGROUNDS: Record<string, string> = {
  "residential-solar-solutions": "#fff3e6",
  "commercial-solar-solutions": "#ffe9d3",
  "agricultural-solar-solutions": "#fff7ee",
}

const SECTOR_IMAGES: Partial<
  Record<string, { src: string; objectPositionClass: string }>
> = {
  "residential-solar-solutions": {
    src: "/images/residential-banner.png",
    objectPositionClass: "object-[68%_center] sm:object-center",
  },
  "commercial-solar-solutions": {
    src: "/images/commercial-banner.png",
    objectPositionClass: "object-[26%_center] sm:object-[center_60%]",
  },
  "agricultural-solar-solutions": {
    src: "/images/agricultural-banner.png",
    objectPositionClass: "object-[74%_bottom] sm:object-[center_65%]",
  },
}

function SectorBand({
  solution,
  idx,
  total,
  locale,
  viewDetailsLabel,
  mode,
}: {
  solution: (typeof SOLUTION_SERVICES)[number]
  idx: number
  total: number
  locale: AppLocale
  viewDetailsLabel: string
  mode: "illustrations" | "images"
}) {
  const ref = React.useRef<HTMLElement | null>(null)
  const prefersReducedMotion = useReducedMotion()
  const isReversed = idx % 2 === 1
  const isLast = idx === total - 1
  const title = getLocalized(solution.title, locale)
  const sectorImage = SECTOR_IMAGES[solution.slug]

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  })

  const skyY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [-14, 14]
  )
  const hillsY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [-6, 6]
  )
  const birdsX = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [-22, 34]
  )
  const cloudsX = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [14, -18]
  )
  const cardY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [18, -18]
  )

  return (
    <article
      ref={ref}
      style={{
        backgroundColor:
          SECTOR_BACKGROUNDS[solution.slug] ?? "var(--solar-band-bg)",
      }}
      className={cn(
        "relative flex w-full flex-col justify-start overflow-hidden sm:min-h-[76dvh] lg:min-h-[82dvh]",
        mode === "images"
          ? sectorImage
            ? "min-h-[540px]"
            : "min-h-[420px]"
          : "min-h-0",
        !isLast && "border-b border-[var(--solar-floor)]"
      )}
    >
      {mode === "images" &&
        (sectorImage ? (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 rtl:-scale-x-100"
          >
            <Image
              src={sectorImage.src}
              alt=""
              fill
              sizes="100vw"
              className={cn("object-cover", sectorImage.objectPositionClass)}
            />
          </div>
        ) : (
          <div className="pointer-events-none absolute inset-0 z-0">
            <EditorialPhotoPlaceholder
              tone={SECTOR_TONES[solution.slug] ?? "yellow"}
            />
          </div>
        ))}

      {/* Floating elevated copy card with gentle parallax depth */}
      <div
        className={cn(
          "relative z-10 mx-auto w-full max-w-7xl px-4 pt-8 sm:px-6 sm:pt-14 sm:pb-64 lg:px-8 lg:pt-16 lg:pb-24",
          mode === "images" ? (sectorImage ? "pb-52" : "pb-12") : "pb-4"
        )}
      >
        <motion.div
          style={{ y: cardY }}
          className={cn(
            "ssp-glass-card flex w-full max-w-[460px] flex-col gap-4 p-6 sm:p-8",
            isReversed && "lg:ms-auto"
          )}
        >
          <h3 className="text-[26px] leading-[1.08] font-semibold tracking-[-0.035em] text-foreground sm:text-[32px] rtl:font-[family-name:var(--font-urdu)] rtl:leading-[1.35] rtl:tracking-normal">
            {title}
          </h3>

          <p className="text-[15px] leading-relaxed text-foreground/85 sm:text-[15.5px]">
            {getLocalized(solution.summary, locale)}
          </p>

          <div className="pt-1">
            <Link
              href={`/services/${solution.slug}`}
              className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[var(--solar-cta)] px-5 text-sm font-semibold text-[var(--solar-cta-ink)] transition-[transform,background-color] duration-150 ease-[var(--ease-out)] hover:bg-[var(--solar-cta-hover)] active:scale-[0.97] sm:h-10 sm:w-auto"
            >
              <span>{viewDetailsLabel}</span>
              <ArrowRightIcon
                className="size-4 rtl:rotate-180"
                aria-hidden="true"
              />
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Giant scene anchored flush to bottom floor edge (flows naturally on mobile) */}
      {mode === "illustrations" && (
        <div
          className={cn(
            "pointer-events-none relative z-0 mt-auto flex w-full items-end sm:absolute sm:inset-x-0 sm:bottom-0",
            isReversed ? "sm:justify-start" : "sm:justify-end"
          )}
        >
          <div className="w-full max-w-[1180px] lg:w-[74%]">
            {solution.slug === "residential-solar-solutions" && (
              <ResidentialSolarSceneSvg
                alt={title}
                skyY={skyY}
                hillsY={hillsY}
                birdsX={birdsX}
                cloudsX={cloudsX}
              />
            )}
            {solution.slug === "commercial-solar-solutions" && (
              <CommercialSolarSceneSvg
                alt={title}
                skyY={skyY}
                hillsY={hillsY}
                birdsX={birdsX}
                cloudsX={cloudsX}
              />
            )}
            {solution.slug === "agricultural-solar-solutions" && (
              <AgriculturalSolarSvg
                skyY={skyY}
                hillsY={hillsY}
                birdsX={birdsX}
                cloudsX={cloudsX}
              />
            )}
          </div>
        </div>
      )}
    </article>
  )
}

export function SectorsSection() {
  const t = useTranslations("home")
  const tCommon = useTranslations("common")
  const locale = useLocale() as AppLocale
  const { mode } = useHomeVisualMode()

  return (
    <section
      style={{ backgroundColor: "var(--solar-band-bg)" }}
      className="ssp-deferred-section w-full text-[var(--solar-ink)]"
    >
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-3 px-4 pt-16 pb-6 text-center sm:px-6 sm:pt-20 sm:pb-8 lg:pt-24 lg:pb-10">
        <h2 className="text-[32px] leading-[1.06] font-semibold tracking-[-0.04em] text-[var(--solar-ink)] sm:text-[42px] lg:text-[48px] rtl:font-[family-name:var(--font-urdu)] rtl:leading-[1.35] rtl:tracking-normal">
          {t("solutionsHeading")}
        </h2>
        <p className="max-w-[52ch] text-[15px] leading-relaxed text-[var(--solar-ink)]/85 sm:text-base">
          {t("solutionsSubtitle")}
        </p>
      </div>

      {/* Full-bleed vibrant bands with crisp ink floor dividers only */}
      <div className="flex flex-col text-[var(--solar-ink)]">
        {SOLUTION_SERVICES.map((solution, idx) => (
          <SectorBand
            key={solution.slug}
            solution={solution}
            idx={idx}
            total={SOLUTION_SERVICES.length}
            locale={locale}
            viewDetailsLabel={tCommon("viewDetails")}
            mode={mode}
          />
        ))}
      </div>
    </section>
  )
}
