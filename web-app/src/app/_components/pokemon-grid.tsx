import type { PokemonSummaryResponse } from "@/lib/api/pokemon"
import { Skeleton } from "@/components/ui/skeleton"

import { PokemonCard } from "./pokemon-card"

type PokemonGridProps = {
  pokemon: PokemonSummaryResponse[]
  isLoading?: boolean
}

export function PokemonGrid({ pokemon, isLoading = false }: PokemonGridProps) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {Array.from({ length: 12 }).map((_, index) => (
          <Skeleton key={index} className="aspect-[3/4] w-full rounded-2xl" />
        ))}
      </div>
    )
  }

  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
      {pokemon.map((item) => (
        <PokemonCard key={item.id} pokemon={item} />
      ))}
    </div>
  )
}
