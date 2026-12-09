"use client"

import { motion } from "motion/react"
import * as React from "react"

import { cn } from "@/lib/utils"

const EASE_OUT: [number, number, number, number] = [0.23, 1, 0.32, 1]

export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode
  delay?: number
  className?: string
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.28, ease: EASE_OUT, delay }}
      className={cn("min-w-0", className)}
    >
      {children}
    </motion.div>
  )
}

export function StaggerItem({
  children,
  index,
  className,
}: {
  children: React.ReactNode
  index: number
  className?: string
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{
        duration: 0.26,
        ease: EASE_OUT,
        delay: Math.min(index, 7) * 0.04,
      }}
      className={cn("min-w-0", className)}
    >
      {children}
    </motion.div>
  )
}
