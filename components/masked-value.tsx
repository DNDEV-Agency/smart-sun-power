"use client"

import { EyeIcon, EyeOffIcon } from "lucide-react"
import * as React from "react"

import { useFeedback } from "@/hooks/use-feedback"
import { cn } from "@/lib/utils"

function maskEmail(email: string): string {
  const trimmed = email.trim()
  const atIndex = trimmed.indexOf("@")
  if (atIndex <= 0) return "••••••"
  const local = trimmed.slice(0, atIndex)
  const domain = trimmed.slice(atIndex)
  const visible = local.length <= 2 ? local.slice(0, 1) : local.slice(0, 2)
  return `${visible}••••${domain}`
}

function maskPhone(phone: string): string {
  const trimmed = phone.trim()
  if (trimmed.length <= 4) return "••••"
  const lastThree = trimmed.slice(-3)
  const prefix = trimmed.startsWith("+92") ? "+92 ••• ••••" : "•••• •••"
  return `${prefix}${lastThree}`
}

export function MaskedValue({
  value,
  kind = "auto",
  className,
}: {
  value: string
  kind?: "email" | "phone" | "auto"
  className?: string
}) {
  const [revealed, setRevealed] = React.useState(false)
  const feedback = useFeedback("tick")

  const detectedKind =
    kind === "auto" ? (value.includes("@") ? "email" : "phone") : kind
  const masked =
    detectedKind === "email" ? maskEmail(value) : maskPhone(value)

  return (
    <span
      dir="ltr"
      className={cn(
        "inline-flex max-w-full items-center gap-1.5 tabular-nums",
        className
      )}
    >
      <span className="truncate">{revealed ? value : masked}</span>
      <button
        type="button"
        aria-label={
          revealed
            ? `Hide ${detectedKind}`
            : `Show ${detectedKind}`
        }
        aria-pressed={revealed}
        onClick={(event) => {
          event.preventDefault()
          event.stopPropagation()
          feedback("tick")
          setRevealed((prev) => !prev)
        }}
        className="inline-flex size-5 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        {revealed ? (
          <EyeOffIcon className="size-3.5" aria-hidden="true" />
        ) : (
          <EyeIcon className="size-3.5" aria-hidden="true" />
        )}
      </button>
    </span>
  )
}
