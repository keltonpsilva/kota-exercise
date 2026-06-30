import type { PokemonStats } from "@/lib/api/pokemon"
import type { PokemonGeneration } from "@/types/pokemon"

export const STAT_LABELS: Record<keyof PokemonStats, string> = {
  hp: "HP",
  attack: "Attack",
  defense: "Defense",
  specialAttack: "Sp. Atk",
  specialDefense: "Sp. Def",
  speed: "Speed",
}

const GENERATION_LABELS: Record<PokemonGeneration, string> = {
  "generation-i": "Generation I",
  "generation-ii": "Generation II",
  "generation-iii": "Generation III",
}

export function formatPokemonName(name: string): string {
  return name
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ")
}

export function formatPokemonId(id: number): string {
  return `#${String(id).padStart(3, "0")}`
}

export function formatHeight(heightInDecimetres: number): string {
  return `${(heightInDecimetres / 10).toFixed(1)} m`
}

export function formatWeight(weightInHectograms: number): string {
  return `${(weightInHectograms / 10).toFixed(1)} kg`
}

export function formatGeneration(generation: PokemonGeneration): string {
  return GENERATION_LABELS[generation]
}

export function formatAbility(ability: string): string {
  return ability
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ")
}

export function getStatTotal(stats: PokemonStats): number {
  return Object.values(stats).reduce((sum, value) => sum + value, 0)
}
