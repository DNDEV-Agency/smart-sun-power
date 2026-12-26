"use client"

import { useTranslations } from "next-intl"
import * as React from "react"

import { SolarCalculator } from "@/components/solar-calculator"
import { UnitsCalculator } from "@/components/units-calculator"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { useFeedback } from "@/hooks/use-feedback"

type CalculatorMode = "units" | "load"

export function CalculatorSwitcher() {
  const t = useTranslations("calculator")
  const feedback = useFeedback("toggle")
  const [mode, setMode] = React.useState<CalculatorMode>("units")

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-2">
        <span className="text-sm font-medium text-muted-foreground">
          {t("modeLabel")}
        </span>
        <ToggleGroup
          value={[mode]}
          deselectable={false}
          spacing={0}
          variant="outline"
          aria-label={t("modeLabel")}
          onValueChange={(val) => {
            if (val[0] && val[0] !== mode) {
              feedback("toggle")
              setMode(val[0] as CalculatorMode)
            }
          }}
          className="w-full sm:w-fit"
        >
          <ToggleGroupItem
            value="units"
            size="lg"
            className="flex-1 px-4 sm:flex-none"
          >
            {t("modeUnits")}
          </ToggleGroupItem>
          <ToggleGroupItem
            value="load"
            size="lg"
            className="flex-1 px-4 sm:flex-none"
          >
            {t("modeLoad")}
          </ToggleGroupItem>
        </ToggleGroup>
      </div>

      {mode === "units" ? <UnitsCalculator /> : <SolarCalculator />}
    </div>
  )
}
