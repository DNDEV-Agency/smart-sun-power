"use client"

import { MotionConfig } from "motion/react"
import * as React from "react"
import { SkulletProvider } from "skullet/react"

import { AgentBridge } from "@/components/agent-bridge"
import { AuthProvider } from "@/components/auth-provider"
import { CartProvider } from "@/components/cart-provider"
import { PredictivePrefetch } from "@/components/predictive-prefetch"
import { ReviewsProvider } from "@/components/reviews-provider"
import { SoundProvider } from "@/components/sound-provider"
import { StorefrontProvider } from "@/components/storefront-provider"
import { ThemeProvider } from "@/components/theme-provider"
import { Toaster } from "@/components/ui/toast"
import type { StoreCatalogPayload } from "@/lib/storefront/types"

export function Providers({
  initialCatalog,
  children,
}: {
  initialCatalog?: StoreCatalogPayload
  children: React.ReactNode
}) {
  return (
    <ThemeProvider>
      <MotionConfig reducedMotion="user">
        <SkulletProvider>
          <SoundProvider>
            <StorefrontProvider initialCatalog={initialCatalog}>
              <AuthProvider>
                <CartProvider>
                  <ReviewsProvider>
                    <Toaster>
                      <PredictivePrefetch />
                      <AgentBridge />
                      {children}
                    </Toaster>
                  </ReviewsProvider>
                </CartProvider>
              </AuthProvider>
            </StorefrontProvider>
          </SoundProvider>
        </SkulletProvider>
      </MotionConfig>
    </ThemeProvider>
  )
}
