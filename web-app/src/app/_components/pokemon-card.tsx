import Image from "next/image"
import Link from "next/link"

import { TypeBadge } from "@/components/pokedex/type-badge"
import type { PokemonSummaryResponse } from "@/lib/api/pokemon"
import {
  getPrimaryType,
  getTypeTheme,
  getTypeThemeStyle,
} from "@/lib/pokedex/type-theme"
import { formatPokemonId, formatPokemonName } from "@/lib/pokedex/format"
import { cn } from "@/lib/utils"

type PokemonCardProps = {
  pokemon: PokemonSummaryResponse
}

export function PokemonCard({ pokemon }: PokemonCardProps) {
  const primaryType = getPrimaryType(pokemon.types)
  const theme = getTypeTheme(primaryType)

  return (
    <Link
      href={`/pokemon/${pokemon.id}`}
      className={cn(
        "group block rounded-2xl outline-none",
        "focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
      )}
      style={getTypeThemeStyle(primaryType)}
    >
      <article className="hover-lift overflow-hidden rounded-2xl border border-border/60 bg-card shadow-sm">
        <div
          className="type-aura relative flex aspect-square items-center justify-center p-4"
          style={{
            background: `linear-gradient(160deg, ${theme.gradientFrom} 0%, ${theme.gradientTo} 100%)`,
          }}
        >
          <span className="absolute top-3 right-3 font-mono text-xs font-semibold text-foreground/60">
            {formatPokemonId(pokemon.id)}
          </span>
          <div className="relative size-[72%] max-w-[140px] transition-transform duration-200 group-hover:scale-105">
            <Image
              src={pokemon.spriteUrl}
              alt={pokemon.name}
              fill
              sizes="140px"
              className="object-contain drop-shadow-md"
            />
          </div>
        </div>
        <div className="space-y-3 p-4">
          <h2 className="font-heading text-base font-semibold tracking-tight">
            {formatPokemonName(pokemon.name)}
          </h2>
          <div className="flex flex-wrap gap-1.5">
            {pokemon.types.map((type) => (
              <TypeBadge key={type} type={type} />
            ))}
          </div>
        </div>
      </article>
    </Link>
  )
}
