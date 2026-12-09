"use client"

import { useTranslations } from "next-intl"

import { AuthPanel } from "@/components/auth-panel"
import { useAuth } from "@/components/auth-provider"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

export function AuthDialog() {
  const t = useTranslations("auth")
  const { authModalOpen, authModalOptions, closeAuthModal } = useAuth()

  return (
    <Dialog
      open={authModalOpen}
      onOpenChange={(open) => {
        if (!open) closeAuthModal()
      }}
    >
      <DialogContent className="max-h-[90dvh] overflow-y-auto sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{t("title")}</DialogTitle>
          <DialogDescription>{t("subtitle")}</DialogDescription>
        </DialogHeader>
        <AuthPanel
          key={`${authModalOpen}-${authModalOptions?.defaultPhone ?? ""}-${authModalOptions?.defaultName ?? ""}-${authModalOptions?.defaultTab ?? "phone"}`}
          options={authModalOptions}
        />
      </DialogContent>
    </Dialog>
  )
}
