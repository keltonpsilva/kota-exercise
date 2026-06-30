"use client"

import { useQuery } from "@tanstack/react-query"
import { notFound } from "next/navigation"

import { fetchPokemonById } from "@/lib/api/pokemon"
import { Skeleton } from "@/components/ui/skeleton"

import { PokemonDetail } from "./pokemon-detail"

type PokemonDetailViewProps = {
  id: number
}

export function PokemonDetailView({ id }: PokemonDetailViewProps) {
  const { data: pokemon, isPending, isError } = useQuery({
    queryKey: ["pokemon", "detail", id],
    queryFn: () => fetchPokemonById(id),
  })

  if (isPending) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-4 w-36" />
        <div className="overflow-hidden rounded-3xl border border-border/60 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
          <div className="space-y-6 p-8">
            <Skeleton className="mx-auto h-4 w-48" />
            <Skeleton className="mx-auto aspect-square w-full max-w-[320px] rounded-2xl" />
            <Skeleton className="mx-auto h-8 w-40" />
            <Skeleton className="mx-auto h-10 w-56" />
          </div>
          <div className="space-y-8 p-8">
            <Skeleton className="h-16 w-full" />
            <Skeleton className="h-24 w-full" />
            <div className="grid grid-cols-2 gap-3">
              <Skeleton className="h-20 rounded-xl" />
              <Skeleton className="h-20 rounded-xl" />
              <Skeleton className="h-20 rounded-xl" />
              <Skeleton className="h-20 rounded-xl" />
            </div>
            <Skeleton className="h-48 w-full" />
          </div>
        </div>
      </div>
    )
  }

  if (isError || !pokemon) {
    notFound()
  }

  return <PokemonDetail pokemon={pokemon} />
}
