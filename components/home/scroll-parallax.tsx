"use client"

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react"
import * as React from "react"

export function ScrollParallax({
  children,
  from = 20,
  to = -20,
  className,
}: {
  children: React.ReactNode
  from?: number
  to?: number
  className?: string
}) {
  const ref = React.useRef<HTMLDivElement | null>(null)
  const prefersReducedMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  })
  const y = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [from, to]
  )

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y }} className="will-change-transform">
        {children}
      </motion.div>
    </div>
  )
}
