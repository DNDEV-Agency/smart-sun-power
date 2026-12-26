"use client"

import { ImageIcon, SparklesIcon } from "lucide-react"
import { useLocale, useTranslations } from "next-intl"
import * as React from "react"

import { cn } from "@/lib/utils"

export type VisualMode = "illustrations" | "images"

interface VisualModeContextValue {
  mode: VisualMode
  setMode: (mode: VisualMode) => void
}

const VisualModeContext = React.createContext<VisualModeContextValue | null>(
  null
)

export function HomeVisualModeProvider({
  children,
}: {
  children: React.ReactNode
}) {
  const [mode, setMode] = React.useState<VisualMode>("illustrations")

  const value = React.useMemo(
    () => ({
      mode,
      setMode,
    }),
    [mode]
  )

  return (
    <VisualModeContext.Provider value={value}>
      <div className="flex flex-col">{children}</div>
    </VisualModeContext.Provider>
  )
}

export function useHomeVisualMode() {
  const ctx = React.useContext(VisualModeContext)
  if (!ctx) {
    throw new Error(
      "useHomeVisualMode must be used inside HomeVisualModeProvider"
    )
  }
  return ctx
}

export function VisualModeSwitch() {
  const { mode, setMode } = useHomeVisualMode()
  const t = useTranslations("home")
  const locale = useLocale()

  return (
    <div
      role="region"
      aria-label={
        locale === "ur" ? "پیش نظارہ کنٹرولز" : "Homepage preview controls"
      }
      className="fixed bottom-[calc(1rem+env(safe-area-inset-bottom,0px))] start-4 z-40 inline-flex items-center rounded-full border border-foreground bg-background p-1 shadow-[0_8px_24px_-6px_rgb(0_0_0/0.24)] md:bottom-5"
    >
      <div
        role="group"
        aria-label={
          locale === "ur" ? "بصری موڈ منتخب کریں" : "Preview visual mode"
        }
        className="inline-flex items-center gap-0.5"
      >
        <button
          type="button"
          onClick={() => setMode("illustrations")}
          aria-pressed={mode === "illustrations"}
          className={cn(
            "inline-flex h-8 items-center gap-1.5 rounded-full px-3 text-xs font-semibold transition-[color,background-color,transform] duration-150 ease-[var(--ease-out)] active:scale-[0.97]",
            mode === "illustrations"
              ? "bg-foreground text-background"
              : "text-foreground hover:opacity-75"
          )}
        >
          <SparklesIcon className="size-3.5" aria-hidden="true" />
          <span>{t("visualModeIllustrations")}</span>
        </button>
        <button
          type="button"
          onClick={() => setMode("images")}
          aria-pressed={mode === "images"}
          className={cn(
            "inline-flex h-8 items-center gap-1.5 rounded-full px-3 text-xs font-semibold transition-[color,background-color,transform] duration-150 ease-[var(--ease-out)] active:scale-[0.97]",
            mode === "images"
              ? "bg-foreground text-background"
              : "text-foreground hover:opacity-75"
          )}
        >
          <ImageIcon className="size-3.5" aria-hidden="true" />
          <span>{t("visualModeImages")}</span>
        </button>
      </div>
    </div>
  )
}

export function EditorialPhotoPlaceholder({
  tone = "yellow",
  className,
}: {
  label?: string
  ratioLabel?: string
  tone?: "neutral" | "yellow" | "orange" | "dark"
  className?: string
}) {
  const toneClass = {
    neutral: "bg-[var(--solar-hill-mid)]",
    yellow: "bg-[var(--solar-hill)]",
    orange: "bg-[var(--solar-hill)]",
    dark: "bg-[var(--solar-hill-mid)]",
  }[tone]

  return (
    <div aria-hidden="true" className={cn("size-full", toneClass, className)} />
  )
}
