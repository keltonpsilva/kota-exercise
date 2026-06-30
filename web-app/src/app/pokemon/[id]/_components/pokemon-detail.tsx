import Image from "next/image"
import Link from "next/link"
import { ArrowLeftIcon } from "lucide-react"

import { TypeBadge } from "@/components/pokedex/type-badge"
import type { PokemonResponse } from "@/lib/api/pokemon"
import {
  formatAbility,
  formatGeneration,
  formatHeight,
  formatPokemonId,
  formatPokemonName,
  formatWeight,
} from "@/lib/pokedex/format"
import { getWeaknesses } from "@/lib/pokedex/type-effectiveness"
import {
  getPrimaryType,
  getTypeTheme,
  getTypeThemeStyle,
} from "@/lib/pokedex/type-theme"
import { cn } from "@/lib/utils"

import { DexNavigation } from "./dex-navigation"
import { StatBars } from "./stat-bars"

type PokemonDetailProps = {
  pokemon: PokemonResponse
}

function FactCell({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="rounded-xl border border-border/50 bg-background/60 p-4 shadow-sm">
      <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
        {label}
      </p>
      <div className="mt-1.5 text-sm font-semibold">{children}</div>
    </div>
  )
}

export function PokemonDetail({ pokemon }: PokemonDetailProps) {
  const primaryType = getPrimaryType(pokemon.types)
  const theme = getTypeTheme(primaryType)
  const weaknesses = getWeaknesses(pokemon.types)

  return (
    <div
      className="space-y-6"
      style={getTypeThemeStyle(primaryType)}
    >
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeftIcon className="size-4" />
        Back to Pokédex
      </Link>

      <div
        className={cn(
          "overflow-hidden rounded-3xl border border-border/60 bg-card shadow-lg",
          "lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]"
        )}
      >
        {/* Left column — sprite + identity */}
        <div
          className="relative flex flex-col"
          style={{
            background: `linear-gradient(180deg, ${theme.gradientFrom} 0%, ${theme.gradientTo} 55%, var(--card) 100%)`,
          }}
        >
          <div className="type-aura pokeball-watermark relative flex flex-1 flex-col items-center justify-center px-6 pt-8 pb-6">
            <div className="mb-4 w-full">
              <DexNavigation currentId={pokemon.id} />
            </div>

            <div className="relative aspect-square w-full max-w-[320px]">
              <Image
                src={pokemon.spriteUrl}
                alt={pokemon.name}
                fill
                sizes="(max-width: 1024px) 100vw, 320px"
                className="object-contain drop-shadow-2xl"
                priority
              />
            </div>

            <div className="mt-6 space-y-3 text-center">
              <p className="font-mono text-sm font-semibold text-foreground/70">
                {formatPokemonId(pokemon.id)}
              </p>
              <h1 className="font-heading text-4xl font-bold tracking-tight sm:text-5xl">
                {formatPokemonName(pokemon.name)}
              </h1>
              <div className="flex flex-wrap justify-center gap-2">
                {pokemon.types.map((type) => (
                  <TypeBadge key={type} type={type} />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right column — details */}
        <div className="space-y-8 p-6 sm:p-8">
          {weaknesses.length > 0 ? (
            <section className="space-y-3">
              <h2 className="font-heading text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                Weaknesses
              </h2>
              <div className="flex flex-wrap gap-2">
                {weaknesses.map((type) => (
                  <TypeBadge key={type} type={type} />
                ))}
              </div>
            </section>
          ) : null}

          <section className="space-y-3">
            <h2 className="font-heading text-sm font-semibold uppercase tracking-wide text-muted-foreground">
              Story
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {pokemon.description}
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-heading text-sm font-semibold uppercase tracking-wide text-muted-foreground">
              Details
            </h2>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-2">
              <FactCell label="Height">{formatHeight(pokemon.height)}</FactCell>
              <FactCell label="Weight">{formatWeight(pokemon.weight)}</FactCell>
              <FactCell label="Generation">
                {formatGeneration(pokemon.generation)}
              </FactCell>
              <FactCell label="Abilities">
                <div className="flex flex-wrap gap-1">
                  {pokemon.abilities.map((ability) => (
                    <span key={ability}>{formatAbility(ability)}</span>
                  ))}
                </div>
              </FactCell>
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="font-heading text-sm font-semibold uppercase tracking-wide text-muted-foreground">
              Base Stats
            </h2>
            <StatBars stats={pokemon.stats} accentColor={theme.accent} />
          </section>
        </div>
      </div>
    </div>
  )
}
