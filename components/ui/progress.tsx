"use client"

import * as React from "react"
import {
  ProgressIndicator as ProgressIndicatorPrimitive,
  ProgressLabel as ProgressLabelPrimitive,
  Progress as ProgressRoot,
  ProgressTrack as ProgressTrackPrimitive,
  ProgressValue as ProgressValuePrimitive,
} from "@ui-sdk/react/progress"
import { cn } from "cn"

function Progress({
  className,
  children,
  value,
  max = 100,
  size = "default",
  delayMs = 0,
  ...props
}: Omit<React.ComponentProps<typeof ProgressRoot>, "children"> & {
  children?: React.ReactNode
  size?: "default" | "sm"
  delayMs?: number
}) {
  const ratio =
    typeof value === "number" && max > 0
      ? Math.max(0, Math.min(1, value / max))
      : 0

  return (
    <ProgressRoot
      value={value}
      max={max}
      data-slot="progress"
      data-size={size}
      className={cn("flex flex-wrap gap-3", className)}
      {...props}
    >
      {children}
      <ProgressTrack size={size}>
        <ProgressIndicator
          style={{
            transform: `scaleX(${ratio})`,
            transitionDelay: delayMs > 0 ? `${delayMs}ms` : undefined,
          }}
        />
      </ProgressTrack>
    </ProgressRoot>
  )
}

function ProgressTrack({
  className,
  size = "default",
  ...props
}: React.ComponentProps<typeof ProgressTrackPrimitive> & {
  size?: "default" | "sm"
}) {
  return (
    <ProgressTrackPrimitive
      data-size={size}
      className={cn(
        "relative flex h-3 w-full items-center overflow-hidden rounded-full bg-muted data-[size=sm]:h-2",
        className
      )}
      data-slot="progress-track"
      {...props}
    />
  )
}

function ProgressIndicator({
  className,
  ...props
}: React.ComponentProps<typeof ProgressIndicatorPrimitive>) {
  return (
    <ProgressIndicatorPrimitive
      className={cn(
        "h-full w-full! origin-left rounded-full bg-primary transition-transform duration-500 ease-[var(--ease-out)] will-change-transform motion-reduce:transition-none rtl:origin-right",
        className
      )}
      {...props}
    />
  )
}

function ProgressLabel({
  className,
  ...props
}: React.ComponentProps<typeof ProgressLabelPrimitive>) {
  return (
    <ProgressLabelPrimitive
      className={cn("text-sm font-medium", className)}
      data-slot="progress-label"
      {...props}
    />
  )
}

function ProgressValue({
  className,
  ...props
}: React.ComponentProps<typeof ProgressValuePrimitive>) {
  return (
    <ProgressValuePrimitive
      className={cn(
        "ms-auto text-sm text-muted-foreground tabular-nums",
        className
      )}
      data-slot="progress-value"
      {...props}
    />
  )
}

export {
  Progress,
  ProgressTrack,
  ProgressIndicator,
  ProgressLabel,
  ProgressValue,
}
