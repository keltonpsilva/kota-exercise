import type { PokemonType } from "@/types/pokemon"

const ALL_TYPES: PokemonType[] = [
  "normal",
  "fire",
  "water",
  "electric",
  "grass",
  "ice",
  "fighting",
  "poison",
  "ground",
  "flying",
  "psychic",
  "bug",
  "rock",
  "ghost",
  "dragon",
  "dark",
  "steel",
  "fairy",
]

/** Attacking type -> defending types that take 2x damage */
const TYPE_CHART: Record<PokemonType, readonly PokemonType[]> = {
  normal: ["rock", "steel"],
  fire: ["grass", "ice", "bug", "steel"],
  water: ["fire", "ground", "rock"],
  electric: ["water", "flying"],
  grass: ["water", "ground", "rock"],
  ice: ["grass", "ground", "flying", "dragon"],
  fighting: ["normal", "ice", "rock", "dark", "steel"],
  poison: ["grass", "fairy"],
  ground: ["fire", "electric", "poison", "rock", "steel"],
  flying: ["grass", "fighting", "bug"],
  psychic: ["fighting", "poison"],
  bug: ["grass", "psychic", "dark"],
  rock: ["fire", "ice", "flying", "bug"],
  ghost: ["psychic", "ghost"],
  dragon: ["dragon"],
  dark: ["psychic", "ghost"],
  steel: ["ice", "rock", "fairy"],
  fairy: ["fighting", "dragon", "dark"],
}

function getEffectivenessMultiplier(
  attackType: PokemonType,
  defenderTypes: PokemonType[]
): number {
  let multiplier = 1

  for (const defenderType of defenderTypes) {
    if (TYPE_CHART[attackType].includes(defenderType)) {
      multiplier *= 2
    }
  }

  return multiplier
}

export function getWeaknesses(types: PokemonType[]): PokemonType[] {
  const weaknesses = new Set<PokemonType>()

  for (const attackType of ALL_TYPES) {
    if (getEffectivenessMultiplier(attackType, types) >= 2) {
      weaknesses.add(attackType)
    }
  }

  return ALL_TYPES.filter((type) => weaknesses.has(type))
}
