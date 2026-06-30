"use client"

import { keepPreviousData, useQuery } from "@tanstack/react-query"
import { useState } from "react"

import { fetchPokemons, type PokemonFilterRequest } from "@/lib/api/pokemon"

import { EmptyState } from "./empty-state"
import { FilterBar } from "./filter-bar"
import { PokedexPagination } from "./pokedex-pagination"
import { PokemonGrid } from "./pokemon-grid"
import { ResultsToolbar } from "./results-toolbar"
import { SearchBar } from "./search-bar"

const PAGE_SIZE = 12

const initialFilters: PokemonFilterRequest = {
  search: "",
  type: "",
  ability: "",
  generation: "",
}

export function PokedexBrowser() {
  const [filters, setFilters] = useState<PokemonFilterRequest>(initialFilters)
  const [page, setPage] = useState(1)

  const { data, isPending, isError } = useQuery({
    queryKey: ["pokemon", "list", { filters, page, pageSize: PAGE_SIZE }],
    queryFn: () => fetchPokemons(filters, page, PAGE_SIZE),
    placeholderData: keepPreviousData,
  })

  const result = {
    items: data?.items ?? [],
    total: data?.total ?? 0,
    page: data?.page ?? page,
    pageSize: data?.pageSize ?? PAGE_SIZE,
    pageCount: data?.pageCount ?? 0,
  }

  const hasActiveFilters = Boolean(
    filters.search || filters.type || filters.ability || filters.generation
  )

  function updateFilters(nextFilters: Partial<PokemonFilterRequest>) {
    setFilters((current) => ({ ...current, ...nextFilters }))
    setPage(1)
  }

  function clearFilters() {
    setFilters(initialFilters)
    setPage(1)
  }

  return (
    <div className="space-y-6">
      <div className="space-y-4 rounded-2xl border border-border/60 bg-card/80 p-4 shadow-sm backdrop-blur-sm sm:p-6">
        <SearchBar
          value={filters.search}
          onChange={(search) => updateFilters({ search })}
        />
        <FilterBar
          type={filters.type}
          ability={filters.ability}
          generation={filters.generation}
          onTypeChange={(type) => updateFilters({ type })}
          onAbilityChange={(ability) => updateFilters({ ability })}
          onGenerationChange={(generation) => updateFilters({ generation })}
        />
      </div>

      <ResultsToolbar
        total={result.total}
        page={result.page}
        pageSize={result.pageSize}
        hasActiveFilters={hasActiveFilters}
        onClearFilters={clearFilters}
      />

      {isError ? (
        <div className="rounded-2xl border border-destructive/40 bg-destructive/5 p-6 text-center text-sm text-destructive">
          Failed to load Pokemon. Please try again.
        </div>
      ) : result.total === 0 && !isPending ? (
        <EmptyState onClearFilters={clearFilters} />
      ) : (
        <>
          <PokemonGrid pokemon={result.items} isLoading={isPending} />
          <PokedexPagination
            page={result.page}
            pageCount={result.pageCount}
            onPageChange={setPage}
          />
        </>
      )}
    </div>
  )
}
