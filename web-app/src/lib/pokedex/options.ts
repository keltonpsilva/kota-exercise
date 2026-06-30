import type { PokemonGeneration, PokemonType } from "@/types/pokemon"
import { TYPE_THEME } from "@/lib/pokedex/type-theme"

export type FilterOption = {
  value: string
  label: string
}

export const TYPE_COLORS: Record<PokemonType, string> = Object.fromEntries(
  (Object.keys(TYPE_THEME) as PokemonType[]).map((type) => [
    type,
    TYPE_THEME[type].badgeClass,
  ])
) as Record<PokemonType, string>

const GENERATION_LABELS: Record<PokemonGeneration, string> = {
  "generation-i": "Generation I",
  "generation-ii": "Generation II",
  "generation-iii": "Generation III",
}

function toOptions(
  values: string[],
  labelMap?: Record<string, string>
): FilterOption[] {
  return values.map((value) => ({
    value,
    label: labelMap?.[value] ?? value.replace(/-/g, " "),
  }))
}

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

const ALL_GENERATIONS: PokemonGeneration[] = [
  "generation-i",
  "generation-ii",
  "generation-iii",
]

const DATASET_ABILITIES = [
  "blaze",
  "chlorophyll",
  "compound-eyes",
  "cursed-body",
  "damp",
  "drought",
  "flash-fire",
  "gluttony",
  "hydration",
  "immunity",
  "inner-focus",
  "intimidate",
  "leaf-guard",
  "levitate",
  "lightning-rod",
  "magic-guard",
  "moxie",
  "overgrow",
  "pressure",
  "rain-dish",
  "rattled",
  "run-away",
  "shed-skin",
  "shell-armor",
  "sheer-force",
  "shield-dust",
  "sniper",
  "solar-power",
  "speed-boost",
  "static",
  "swift-swim",
  "synchronize",
  "thick-fat",
  "tinted-lens",
  "torrent",
  "unburden",
  "unnerve",
  "water-absorb",
]

export const TYPE_OPTIONS: FilterOption[] = toOptions(ALL_TYPES)

export const ABILITY_OPTIONS: FilterOption[] = toOptions(DATASET_ABILITIES)

export const GENERATION_OPTIONS: FilterOption[] = toOptions(
  ALL_GENERATIONS,
  GENERATION_LABELS
)
