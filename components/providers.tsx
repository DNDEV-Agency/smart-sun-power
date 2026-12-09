"use client"

import { MotionConfig } from "motion/react"
import * as React from "react"
import { SkulletProvider } from "skullet/react"

import { AgentBridge } from "@/components/agent-bridge"
import { CartProvider } from "@/components/cart-provider"
import { PredictivePrefetch } from "@/components/predictive-prefetch"
import { SoundProvider } from "@/components/sound-provider"
import { ThemeProvider } from "@/components/theme-provider"
import { Toaster } from "@/components/ui/toast"

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <MotionConfig reducedMotion="user">
        <SkulletProvider>
          <SoundProvider>
            <CartProvider>
              <Toaster>
                <PredictivePrefetch />
                <AgentBridge />
                {children}
              </Toaster>
            </CartProvider>
          </SoundProvider>
        </SkulletProvider>
      </MotionConfig>
    </ThemeProvider>
  )
}
