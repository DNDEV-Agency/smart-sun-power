"use client"

import { ArrowUpRightIcon, MapPinIcon, PhoneIcon, StarIcon } from "lucide-react"
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react"
import { useLocale, useTranslations } from "next-intl"
import * as React from "react"

import { WhatsAppIcon } from "@/components/brand-icons"
import { buildConsultationWhatsAppMessage } from "@/components/cal-booking-trigger"
import type { AppLocale } from "@/i18n/routing"
import { buildWhatsAppUrl, SITE_CONFIG } from "@/lib/site-config"
import { cn } from "@/lib/utils"

const PIN_COORDS: Record<
  string,
  { x: number; y: number; shortEn: string; shortUr: string }
> = {
  "islamabad-office": {
    x: 268,
    y: 120,
    shortEn: "Islamabad",
    shortUr: "اسلام آباد",
  },
  "lahore-desk": { x: 302, y: 178, shortEn: "Lahore", shortUr: "لاہور" },
  "karachi-office": {
    x: 166,
    y: 344,
    shortEn: "Karachi",
    shortUr: "کراچی",
  },
}

export function CoverageMapSection() {
  const t = useTranslations("home")
  const locale = useLocale() as AppLocale
  const [activeId, setActiveId] = React.useState<string>("karachi-office")
  const sectionRef = React.useRef<HTMLElement | null>(null)
  const prefersReducedMotion = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  })
  const mapY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [-10, 10]
  )

  const activeOffice =
    SITE_CONFIG.offices.find((o) => o.id === activeId) ?? SITE_CONFIG.offices[0]

  return (
    <section
      ref={sectionRef}
      style={{ backgroundColor: "var(--solar-about-bg)" }}
      className="ssp-deferred-section flex min-h-0 w-full flex-col justify-center overflow-x-clip text-[var(--solar-ink)] lg:min-h-[75dvh]"
    >
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-10 px-4 py-14 sm:px-6 sm:py-18 lg:px-8 lg:py-20">
        <div className="flex flex-col gap-2">
          <h2 className="text-[32px] leading-[1.05] font-semibold tracking-[-0.04em] text-[var(--solar-ink)] sm:text-[42px] lg:text-[46px] rtl:font-[family-name:var(--font-urdu)] rtl:leading-[1.35] rtl:tracking-normal">
            {t("mapTitle")}
          </h2>
          <p className="max-w-[54ch] text-[15px] text-[var(--solar-ink)]/90 sm:text-base">
            {t("mapSubtitle")}
          </p>
        </div>

        {/* Borderless Pakistan map directly on canvas + solid floating office cards */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
          <motion.div
            style={{ y: mapY }}
            className="flex min-w-0 flex-col gap-5 will-change-transform lg:col-span-7"
          >
            <div className="mx-auto w-full max-w-[360px] sm:max-w-[460px]">
              <svg
                viewBox="15 10 385 375"
                style={{ direction: "ltr" }}
                className="block h-auto w-full max-w-full"
                role="img"
                aria-label="Map of Smart Sun Power engineering offices in Islamabad, Lahore, and Bahria Town Karachi"
              >
                <path
                  d="M276 22 L318 32 L362 56 L380 78 L342 98 L314 114 L318 142 L338 158 L316 184 L298 206 L278 232 L252 252 L242 284 L240 318 L234 348 L208 356 L186 346 L166 348 L138 332 L98 328 L52 328 L34 306 L40 278 L30 250 L64 232 L92 222 L120 212 L152 198 L174 176 L192 154 L204 128 L208 106 L224 88 L234 64 L250 40 Z"
                  fill="var(--solar-map-fill)"
                  stroke="var(--solar-svg-ink)"
                  strokeWidth="2.4"
                  strokeLinejoin="round"
                />

                <path
                  d="M268 120 L302 178 L166 344"
                  fill="none"
                  stroke="var(--solar-svg-ink)"
                  strokeWidth="1.9"
                  strokeDasharray="6 6"
                />

                {SITE_CONFIG.offices.map((office) => {
                  const pos = PIN_COORDS[office.id]
                  if (!pos) return null
                  const isActive = office.id === activeId

                  return (
                    <g
                      key={office.id}
                      transform={`translate(${pos.x} ${pos.y})`}
                      className="cursor-pointer outline-none"
                      role="button"
                      tabIndex={0}
                      aria-label={locale === "ur" ? office.cityUr : office.cityEn}
                      onClick={() => setActiveId(office.id)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault()
                          setActiveId(office.id)
                        }
                      }}
                    >
                      {isActive && (
                        <circle
                          r="18"
                          className="ssp-pin-pulse"
                          fill="var(--solar-cta)"
                          fillOpacity="0.45"
                        />
                      )}
                      <circle
                        r={isActive ? 10 : 7}
                        fill={
                          isActive
                            ? "var(--solar-cta)"
                            : "var(--solar-svg-ink)"
                        }
                        stroke="var(--solar-svg-ink)"
                        strokeWidth="2"
                      />
                      <circle
                        r={isActive ? 3.5 : 2.5}
                        fill="var(--solar-svg-fill)"
                      />
                      <g
                        transform={
                          office.id === "islamabad-office"
                            ? "translate(-14 -12)"
                            : "translate(16 4)"
                        }
                      >
                        <text
                          textAnchor={
                            office.id === "islamabad-office" ? "end" : "start"
                          }
                          unicodeBidi="plaintext"
                          fill="var(--solar-ink)"
                          className="text-[13px] font-semibold"
                        >
                          {locale === "ur" ? pos.shortUr : pos.shortEn}
                        </text>
                      </g>
                    </g>
                  )
                })}
              </svg>
            </div>

            <div className="flex flex-col gap-3 border-t border-[var(--solar-ink)] pt-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-[var(--solar-ink)]">
                  {locale === "ur" ? activeOffice.cityUr : activeOffice.cityEn}
                </p>
                <p className="text-xs leading-relaxed text-[var(--solar-ink)]/85 sm:truncate">
                  {locale === "ur"
                    ? activeOffice.addressUr
                    : activeOffice.addressEn}
                </p>
              </div>
              <a
                href={activeOffice.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 w-full shrink-0 items-center justify-center gap-1.5 rounded-full border-[1.5px] border-[var(--solar-ink)] bg-[var(--solar-cta)] px-4.5 text-xs font-semibold text-[var(--solar-cta-ink)] shadow-[0_2px_0_0_var(--solar-ink)] transition-[transform,background-color,box-shadow] duration-150 ease-[var(--ease-out)] hover:bg-[var(--solar-cta-hover)] active:translate-y-px active:scale-[0.97] active:shadow-none sm:h-10 sm:w-auto"
              >
                <span>
                  {locale === "ur" ? "گوگل میپس پر کھولیں" : "Open Google Maps"}
                </span>
                <ArrowUpRightIcon className="size-3.5" aria-hidden="true" />
              </a>
            </div>
          </motion.div>

          <div className="flex min-w-0 flex-col gap-4 lg:col-span-5">
            {SITE_CONFIG.offices.map((office) => {
              const isSelected = office.id === activeId
              const waHref = buildWhatsAppUrl(
                buildConsultationWhatsAppMessage(
                  locale,
                  locale === "ur" ? office.cityUr : office.cityEn
                )
              )

              return (
                <div
                  key={office.id}
                  onClick={() => setActiveId(office.id)}
                  className={cn(
                    "ssp-floating-card flex min-w-0 cursor-pointer flex-col gap-3 p-5 transition-[transform,border-color,background-color] duration-150",
                    isSelected
                      ? "ring-2 ring-[var(--solar-cta)]"
                      : "opacity-90 hover:opacity-100"
                  )}
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="flex min-w-0 items-center gap-2">
                      <MapPinIcon
                        className={cn(
                          "size-4 shrink-0",
                          isSelected
                            ? "text-[var(--solar-orange)]"
                            : "text-foreground"
                        )}
                        aria-hidden="true"
                      />
                      <h3 className="text-base font-semibold text-foreground rtl:font-[family-name:var(--font-urdu)]">
                        {locale === "ur" ? office.cityUr : office.cityEn}
                      </h3>
                    </div>

                    {office.id === "karachi-office" && (
                      <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-foreground px-2.5 py-0.5 text-[11px] font-semibold tabular-nums text-foreground">
                        <StarIcon
                          className="size-3 fill-[var(--solar-orange)] text-[var(--solar-orange)]"
                          aria-hidden="true"
                        />
                        5.0 (100)
                      </span>
                    )}
                  </div>

                  <p className="text-xs leading-relaxed text-foreground/85 sm:text-[13px]">
                    {locale === "ur" ? office.addressUr : office.addressEn}
                  </p>

                  <div className="flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-foreground pt-3 text-xs font-semibold text-foreground">
                    <a
                      href={`tel:${office.phone.replace(/\s+/g, "")}`}
                      dir="ltr"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1.5 tabular-nums underline-offset-4 hover:underline"
                    >
                      <PhoneIcon className="size-3.5" aria-hidden="true" />
                      <span>{office.phone}</span>
                    </a>
                    <a
                      href={office.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1 underline underline-offset-4 hover:opacity-75"
                    >
                      <span>{locale === "ur" ? "راستہ" : "Directions"}</span>
                      <ArrowUpRightIcon className="size-3.5" aria-hidden="true" />
                    </a>
                    <a
                      href={waHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="ms-auto inline-flex items-center gap-1 hover:opacity-75"
                    >
                      <WhatsAppIcon className="size-3.5" aria-hidden="true" />
                      <span>{locale === "ur" ? "واٹس ایپ" : "WhatsApp"}</span>
                    </a>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
