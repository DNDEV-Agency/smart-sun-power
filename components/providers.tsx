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
import { ThemeProvider } from "@/components/theme-provider"
import { Toaster } from "@/components/ui/toast"

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <MotionConfig reducedMotion="user">
        <SkulletProvider>
          <SoundProvider>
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
          </SoundProvider>
        </SkulletProvider>
      </MotionConfig>
    </ThemeProvider>
  )
}
