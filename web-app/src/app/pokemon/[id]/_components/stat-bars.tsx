import type { CSSProperties } from "react"

import type { PokemonStats } from "@/lib/api/pokemon"
import { STAT_LABELS, getStatTotal } from "@/lib/pokedex/format"
import { cn } from "@/lib/utils"

const STAT_MAX = 255

type StatBarsProps = {
  stats: PokemonStats
  accentColor: string
}

function getStatBarColor(value: number): string {
  if (value >= 100) return "var(--stat-high)"
  if (value >= 70) return "var(--stat-mid)"
  return "var(--stat-low)"
}

export function StatBars({ stats, accentColor }: StatBarsProps) {
  const total = getStatTotal(stats)

  return (
    <div
      className="space-y-4"
      style={
        {
          "--stat-high": accentColor,
          "--stat-mid": `color-mix(in oklch, ${accentColor} 70%, oklch(0.7 0.12 145))`,
          "--stat-low": "oklch(0.72 0.14 15)",
        } as CSSProperties
      }
    >
      {(Object.keys(STAT_LABELS) as Array<keyof PokemonStats>).map((key) => {
        const value = stats[key]
        const percentage = Math.round((value / STAT_MAX) * 100)
        const barColor = getStatBarColor(value)

        return (
          <div key={key} className="space-y-1.5">
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium">{STAT_LABELS[key]}</span>
              <span className="font-mono tabular-nums text-muted-foreground">
                {value}
              </span>
            </div>
            <div className="relative h-2 overflow-hidden rounded-full bg-muted">
              <div
                className={cn("h-full rounded-full transition-all duration-500")}
                style={{
                  width: `${percentage}%`,
                  backgroundColor: barColor,
                }}
              />
            </div>
          </div>
        )
      })}

      <div className="flex items-center justify-between border-t border-border/60 pt-4 text-sm font-semibold">
        <span>Total</span>
        <span className="font-mono tabular-nums">{total}</span>
      </div>
    </div>
  )
}
