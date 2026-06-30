import { TYPE_COLORS } from "@/lib/pokedex/options"
import type { PokemonType } from "@/types/pokemon"
import { cn } from "@/lib/utils"

type TypeBadgeProps = {
  type: PokemonType
  className?: string
}

export function TypeBadge({ type, className }: TypeBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize shadow-sm",
        TYPE_COLORS[type],
        className
      )}
    >
      {type}
    </span>
  )
}
