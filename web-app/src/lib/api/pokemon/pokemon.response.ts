import type { PokemonGeneration, PokemonType } from "@/types/pokemon"

export type PokemonStats = {
  hp: number
  attack: number
  defense: number
  specialAttack: number
  specialDefense: number
  speed: number
}

export type PokemonSummaryResponse = {
  id: number
  name: string
  types: PokemonType[]
  spriteUrl: string
}

export type PokemonResponse = PokemonSummaryResponse & {
  abilities: string[]
  generation: PokemonGeneration
  stats: PokemonStats
  height: number
  weight: number
  description: string
}

export type PagedResponse<T> = {
  items: T[]
  total: number
  page: number
  pageSize: number
  pageCount: number
}
