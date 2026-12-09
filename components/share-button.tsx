"use client"

import { CheckIcon, Share2Icon } from "lucide-react"
import { useTranslations } from "next-intl"
import * as React from "react"

import { Button } from "@/components/ui/button"
import { toast } from "@/components/ui/toast"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { useFeedback } from "@/hooks/use-feedback"

export function ShareButton({
  title,
  text,
  path,
  size = "sm",
  variant = "outline",
}: {
  title: string
  text?: string
  path?: string
  size?: "sm" | "default" | "icon-sm"
  variant?: "outline" | "ghost" | "secondary"
}) {
  const t = useTranslations("product")
  const feedback = useFeedback("pop")
  const [copied, setCopied] = React.useState(false)

  const handleShare = async () => {
    const url =
      typeof window !== "undefined"
        ? path
          ? `${window.location.origin}${path}`
          : window.location.href
        : ""

    if (!url) return

    if (
      typeof navigator !== "undefined" &&
      typeof navigator.share === "function" &&
      /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent)
    ) {
      try {
        await navigator.share({ title, text, url })
        feedback("pop")
        return
      } catch {
        // User dismissed native share sheet or unsupported; fall back to copy.
      }
    }

    try {
      await navigator.clipboard.writeText(url)
      feedback("pop")
      setCopied(true)
      toast.success(t("linkCopied"), { description: title })
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      toast.error("Could not copy link")
    }
  }

  const isIconOnly = size === "icon-sm"

  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <Button
            type="button"
            variant={variant}
            size={size}
            aria-label={copied ? t("linkCopied") : `${t("share")}: ${title}`}
            onClick={() => void handleShare()}
          />
        }
      >
        {copied ? (
          <CheckIcon
            data-icon={isIconOnly ? undefined : "inline-start"}
            aria-hidden="true"
          />
        ) : (
          <Share2Icon
            data-icon={isIconOnly ? undefined : "inline-start"}
            aria-hidden="true"
          />
        )}
        {!isIconOnly && <span>{copied ? t("linkCopied") : t("share")}</span>}
      </TooltipTrigger>
      <TooltipContent>{copied ? t("linkCopied") : t("share")}</TooltipContent>
    </Tooltip>
  )
}
