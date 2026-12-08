"use client"

import * as React from "react"

import {
  clickSoftSound,
  impactGlassLightSound,
  impactSoftMediumSound,
  notificationPopSound,
} from "@/lib/sound-assets"
import {
  type FallbackSynthKind,
  isAudioContextRunning,
  playDetentSound,
  playSoundSync,
  preloadSounds,
  unlockAudioContext,
} from "@/lib/sound-engine"

export type AppSoundName =
  | "click"
  | "tick"
  | "detent"
  | "key"
  | "toggle"
  | "open"
  | "copy"
  | "pop"

type SampleSoundName = Exclude<AppSoundName, "detent">

const SOUND_PRESETS: Record<
  SampleSoundName,
  {
    dataUri: string
    volume: number
    rate?: number
    jitter?: number
    fallback: FallbackSynthKind
  }
> = {
  click: {
    dataUri: clickSoftSound.dataUri,
    volume: 0.34,
    rate: 1.0,
    fallback: "click",
  },
  tick: {
    dataUri: clickSoftSound.dataUri,
    volume: 0.14,
    rate: 1.35,
    jitter: 0.05,
    fallback: "tick",
  },
  key: {
    dataUri: clickSoftSound.dataUri,
    volume: 0.16,
    rate: 1.18,
    jitter: 0.07,
    fallback: "tick",
  },
  toggle: {
    dataUri: impactSoftMediumSound.dataUri,
    volume: 0.24,
    rate: 1.1,
    fallback: "toggle",
  },
  open: {
    dataUri: impactSoftMediumSound.dataUri,
    volume: 0.18,
    rate: 0.92,
    fallback: "toggle",
  },
  copy: {
    dataUri: impactGlassLightSound.dataUri,
    volume: 0.22,
    rate: 1.12,
    fallback: "pop",
  },
  pop: {
    dataUri: notificationPopSound.dataUri,
    volume: 0.2,
    rate: 1.0,
    fallback: "pop",
  },
}

const UNIQUE_SOUND_URIS = [
  clickSoftSound.dataUri,
  impactSoftMediumSound.dataUri,
  impactGlassLightSound.dataUri,
  notificationPopSound.dataUri,
] as const

const STORAGE_KEY = "smart-sun-power:sound-enabled"
const SOUND_STORE_EVENT = "smart-sun-power:sound-change"

function subscribeSoundPreference(callback: () => void) {
  window.addEventListener("storage", callback)
  window.addEventListener(SOUND_STORE_EVENT, callback)
  return () => {
    window.removeEventListener("storage", callback)
    window.removeEventListener(SOUND_STORE_EVENT, callback)
  }
}

function getSoundSnapshot() {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    return stored === null ? true : stored === "true"
  } catch {
    return true
  }
}

function getServerSoundSnapshot() {
  return true
}

interface SoundContextValue {
  enabled: boolean
  setEnabled: (enabled: boolean) => void
  toggleEnabled: () => void
  play: (name: AppSoundName, options?: { force?: boolean }) => void
}

const SoundContext = React.createContext<SoundContextValue | null>(null)

export function SoundProvider({ children }: { children: React.ReactNode }) {
  const enabled = React.useSyncExternalStore(
    subscribeSoundPreference,
    getSoundSnapshot,
    getServerSoundSnapshot
  )

  const setEnabled = React.useCallback((next: boolean) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, String(next))
      window.dispatchEvent(new Event(SOUND_STORE_EVENT))
    } catch {
      // Ignore storage errors in restricted environments.
    }
  }, [])

  const play = React.useCallback(
    (name: AppSoundName, options?: { force?: boolean }) => {
      if (!enabled && !options?.force) {
        return
      }
      if (name === "detent") {
        playDetentSound({ requireRunning: false })
        return
      }
      const preset = SOUND_PRESETS[name]
      const jitterOffset = preset.jitter
        ? (Math.random() * 2 - 1) * preset.jitter
        : 0
      playSoundSync(preset.dataUri, {
        volume: preset.volume,
        playbackRate: (preset.rate ?? 1) + jitterOffset,
        fallback: preset.fallback,
      })
    },
    [enabled]
  )

  const toggleEnabled = React.useCallback(() => {
    const next = !enabled
    setEnabled(next)
    if (next) {
      play("toggle", { force: true })
    }
  }, [enabled, play, setEnabled])

  React.useEffect(() => {
    const warmUp = () => {
      if (!isAudioContextRunning()) {
        unlockAudioContext()
      }
      preloadSounds(UNIQUE_SOUND_URIS)
    }

    const onPointerDown = (event: PointerEvent) => {
      warmUp()
      if (!enabled) {
        return
      }
      const target = event.target instanceof HTMLElement ? event.target : null
      if (!target) {
        return
      }
      const interactive = target.closest(
        'button, a[href], [role="button"], [data-slot="tabs-trigger"]'
      )
      if (!interactive || interactive.hasAttribute("data-sound")) {
        return
      }
      play("click")
    }

    window.addEventListener("pointerdown", onPointerDown, { passive: true })
    return () => {
      window.removeEventListener("pointerdown", onPointerDown)
    }
  }, [enabled, play])

  const value = React.useMemo(
    () => ({ enabled, setEnabled, toggleEnabled, play }),
    [enabled, setEnabled, toggleEnabled, play]
  )

  return <SoundContext.Provider value={value}>{children}</SoundContext.Provider>
}

export function useAppSound() {
  const ctx = React.useContext(SoundContext)
  if (!ctx) {
    throw new Error("useAppSound must be used within SoundProvider")
  }
  return ctx
}
