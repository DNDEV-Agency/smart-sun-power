"use client"

import { RollingNumber } from "@kitlangton/rolling-number/react"
import { motion, useInView, useReducedMotion } from "motion/react"
import * as React from "react"

export function AnimatedStat({
  value,
  decimals = 0,
  prefix,
  suffix,
  format = false,
  duration = 680,
  className,
}: {
  value: number
  decimals?: number
  prefix?: string
  suffix?: string
  format?: boolean
  duration?: number
  className?: string
}) {
  const ref = React.useRef<HTMLSpanElement | null>(null)
  const inView = useInView(ref, { once: true, amount: 0.35 })
  const prefersReducedMotion = useReducedMotion()
  const active = Boolean(prefersReducedMotion || inView)

  const formatOptions: Intl.NumberFormatOptions =
    decimals > 0
      ? {
          minimumFractionDigits: decimals,
          maximumFractionDigits: decimals,
          useGrouping: format,
        }
      : {
          maximumFractionDigits: 0,
          useGrouping: format,
        }

  return (
    <span ref={ref} dir="ltr" className={className}>
      {prefix ? <span>{prefix}</span> : null}
      <RollingNumber
        value={active ? value : 0}
        locales="en-US"
        format={formatOptions}
        duration={duration}
      />
      {suffix ? <span>{suffix}</span> : null}
    </span>
  )
}

export function AnimatedMetricCard({
  value,
  decimals = 0,
  prefix,
  suffix,
  format = false,
  label,
  detail,
  delay = 0,
  className,
}: {
  value: number
  decimals?: number
  prefix?: string
  suffix?: React.ReactNode
  format?: boolean
  percent?: number
  label: string
  detail: string
  delay?: number
  className?: string
}) {
  const ref = React.useRef<HTMLDivElement | null>(null)
  const inView = useInView(ref, { once: true, amount: 0.3 })
  const prefersReducedMotion = useReducedMotion()
  const active = Boolean(prefersReducedMotion || inView)

  const formatOptions: Intl.NumberFormatOptions =
    decimals > 0
      ? {
          minimumFractionDigits: decimals,
          maximumFractionDigits: decimals,
          useGrouping: format,
        }
      : {
          maximumFractionDigits: 0,
          useGrouping: format,
        }

  return (
    <div ref={ref} className={className}>
      <div className="flex flex-col gap-1.5 sm:flex-row sm:items-end sm:justify-between sm:gap-6">
        <span
          dir="ltr"
          className="inline-flex max-w-full shrink-0 items-baseline whitespace-nowrap text-[36px] leading-none font-semibold tracking-[-0.04em] tabular-nums text-[var(--solar-ink)] sm:text-[46px] lg:text-[54px]"
        >
          {prefix ? <span className="whitespace-pre">{prefix}</span> : null}
          <RollingNumber
            value={active ? value : 0}
            locales="en-US"
            format={formatOptions}
            duration={720}
          />
          {suffix ? <span className="whitespace-pre">{suffix}</span> : null}
        </span>

        <div className="flex flex-col gap-0.5 sm:items-end sm:text-end">
          <span className="text-[15px] font-semibold text-[var(--solar-ink)]">
            {label}
          </span>
          <span className="max-w-[34ch] text-[13px] leading-snug text-[var(--solar-ink)]/85">
            {detail}
          </span>
        </div>
      </div>

      <div
        className="mt-4 h-[2px] w-full overflow-hidden rounded-full bg-[var(--solar-ink)]/10"
        aria-hidden="true"
      >
        <motion.div
          initial={false}
          animate={{ scaleX: active ? 1 : 0 }}
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : {
                  duration: 0.7,
                  delay,
                  ease: [0.23, 1, 0.32, 1],
                }
          }
          className="h-full w-full origin-left rounded-full bg-[var(--solar-cta)]/75 rtl:origin-right"
        />
      </div>
    </div>
  )
}
