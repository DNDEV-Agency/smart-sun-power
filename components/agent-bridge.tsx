"use client"

import * as React from "react"
import { createAgent, registerTools } from "@ui-sdk/react/agent"

export function AgentBridge() {
  React.useEffect(() => {
    const agent = createAgent({
      allow: (step) => {
        if (!step.confirm) {
          return true
        }
        return window.confirm(step.confirm)
      },
    })

    const unregister = registerTools(agent, {
      allow: () => true,
    })

    return () => {
      unregister()
    }
  }, [])

  return null
}
