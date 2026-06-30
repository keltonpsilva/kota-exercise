import type { CSSProperties } from "react"

import type { PokemonType } from "@/types/pokemon"

export type TypeTheme = {
  accent: string
  gradientFrom: string
  gradientTo: string
  onAccent: string
  badgeClass: string
}

export const TYPE_THEME: Record<PokemonType, TypeTheme> = {
  normal: {
    accent: "oklch(0.62 0.02 85)",
    gradientFrom: "oklch(0.92 0.02 85)",
    gradientTo: "oklch(0.78 0.03 85)",
    onAccent: "oklch(0.25 0.02 85)",
    badgeClass: "bg-stone-500 text-white",
  },
  fire: {
    accent: "oklch(0.62 0.2 35)",
    gradientFrom: "oklch(0.92 0.08 55)",
    gradientTo: "oklch(0.72 0.16 35)",
    onAccent: "oklch(0.99 0.01 85)",
    badgeClass: "bg-orange-500 text-white",
  },
  water: {
    accent: "oklch(0.55 0.16 250)",
    gradientFrom: "oklch(0.9 0.06 250)",
    gradientTo: "oklch(0.68 0.14 250)",
    onAccent: "oklch(0.99 0.01 85)",
    badgeClass: "bg-blue-500 text-white",
  },
  electric: {
    accent: "oklch(0.78 0.16 95)",
    gradientFrom: "oklch(0.95 0.08 95)",
    gradientTo: "oklch(0.82 0.14 95)",
    onAccent: "oklch(0.25 0.04 95)",
    badgeClass: "bg-yellow-400 text-yellow-950",
  },
  grass: {
    accent: "oklch(0.58 0.16 145)",
    gradientFrom: "oklch(0.92 0.06 145)",
    gradientTo: "oklch(0.68 0.14 145)",
    onAccent: "oklch(0.99 0.01 85)",
    badgeClass: "bg-green-500 text-white",
  },
  ice: {
    accent: "oklch(0.72 0.1 210)",
    gradientFrom: "oklch(0.94 0.04 210)",
    gradientTo: "oklch(0.78 0.08 210)",
    onAccent: "oklch(0.2 0.04 210)",
    badgeClass: "bg-cyan-400 text-cyan-950",
  },
  fighting: {
    accent: "oklch(0.52 0.18 25)",
    gradientFrom: "oklch(0.9 0.06 25)",
    gradientTo: "oklch(0.62 0.16 25)",
    onAccent: "oklch(0.99 0.01 85)",
    badgeClass: "bg-red-600 text-white",
  },
  poison: {
    accent: "oklch(0.55 0.18 310)",
    gradientFrom: "oklch(0.9 0.06 310)",
    gradientTo: "oklch(0.65 0.16 310)",
    onAccent: "oklch(0.99 0.01 85)",
    badgeClass: "bg-purple-500 text-white",
  },
  ground: {
    accent: "oklch(0.62 0.12 75)",
    gradientFrom: "oklch(0.92 0.05 75)",
    gradientTo: "oklch(0.72 0.1 75)",
    onAccent: "oklch(0.25 0.04 75)",
    badgeClass: "bg-amber-600 text-white",
  },
  flying: {
    accent: "oklch(0.62 0.12 280)",
    gradientFrom: "oklch(0.92 0.05 280)",
    gradientTo: "oklch(0.72 0.1 280)",
    onAccent: "oklch(0.99 0.01 85)",
    badgeClass: "bg-indigo-400 text-white",
  },
  psychic: {
    accent: "oklch(0.6 0.16 350)",
    gradientFrom: "oklch(0.92 0.06 350)",
    gradientTo: "oklch(0.7 0.14 350)",
    onAccent: "oklch(0.99 0.01 85)",
    badgeClass: "bg-pink-500 text-white",
  },
  bug: {
    accent: "oklch(0.62 0.14 130)",
    gradientFrom: "oklch(0.92 0.06 130)",
    gradientTo: "oklch(0.72 0.12 130)",
    onAccent: "oklch(0.2 0.04 130)",
    badgeClass: "bg-lime-500 text-lime-950",
  },
  rock: {
    accent: "oklch(0.58 0.08 75)",
    gradientFrom: "oklch(0.9 0.04 75)",
    gradientTo: "oklch(0.68 0.06 75)",
    onAccent: "oklch(0.99 0.01 85)",
    badgeClass: "bg-yellow-700 text-white",
  },
  ghost: {
    accent: "oklch(0.52 0.16 290)",
    gradientFrom: "oklch(0.9 0.06 290)",
    gradientTo: "oklch(0.62 0.14 290)",
    onAccent: "oklch(0.99 0.01 85)",
    badgeClass: "bg-violet-600 text-white",
  },
  dragon: {
    accent: "oklch(0.48 0.18 280)",
    gradientFrom: "oklch(0.88 0.06 280)",
    gradientTo: "oklch(0.58 0.16 280)",
    onAccent: "oklch(0.99 0.01 85)",
    badgeClass: "bg-indigo-600 text-white",
  },
  dark: {
    accent: "oklch(0.42 0.04 250)",
    gradientFrom: "oklch(0.85 0.02 250)",
    gradientTo: "oklch(0.55 0.04 250)",
    onAccent: "oklch(0.99 0.01 85)",
    badgeClass: "bg-neutral-700 text-white",
  },
  steel: {
    accent: "oklch(0.62 0.02 250)",
    gradientFrom: "oklch(0.92 0.01 250)",
    gradientTo: "oklch(0.72 0.02 250)",
    onAccent: "oklch(0.2 0.02 250)",
    badgeClass: "bg-slate-400 text-slate-950",
  },
  fairy: {
    accent: "oklch(0.68 0.14 350)",
    gradientFrom: "oklch(0.94 0.06 350)",
    gradientTo: "oklch(0.78 0.12 350)",
    onAccent: "oklch(0.25 0.04 350)",
    badgeClass: "bg-rose-400 text-rose-950",
  },
}

export function getTypeTheme(primaryType: PokemonType): TypeTheme {
  return TYPE_THEME[primaryType]
}

export function getPrimaryType(types: PokemonType[]): PokemonType {
  return types[0] ?? "normal"
}

export function getTypeThemeStyle(primaryType: PokemonType): CSSProperties {
  const theme = getTypeTheme(primaryType)
  return {
    "--type-accent": theme.accent,
  } as CSSProperties
}
