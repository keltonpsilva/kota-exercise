import http from "@/lib/http/http-client"

import type { PokemonFilterRequest } from "./pokemon.request"
import type {
  PagedResponse,
  PokemonResponse,
  PokemonSummaryResponse,
} from "./pokemon.response"

function buildParams(
  filters: PokemonFilterRequest,
  page: number,
  pageSize: number
): Record<string, string | number> {
  const params: Record<string, string | number> = { page, pageSize }

  if (filters.search) params.search = filters.search
  if (filters.type) params.type = filters.type
  if (filters.ability) params.ability = filters.ability
  if (filters.generation) params.generation = filters.generation

  return params
}

export async function fetchPokemons(
  filters: PokemonFilterRequest,
  page: number,
  pageSize: number
): Promise<PagedResponse<PokemonSummaryResponse>> {
  const response = await http.get<PagedResponse<PokemonSummaryResponse>>(
    "/api/v1/pokemons",
    { params: buildParams(filters, page, pageSize) }
  )

  return response.data
}

export async function fetchPokemonById(id: number): Promise<PokemonResponse> {
  const response = await http.get<PokemonResponse>(`/api/v1/pokemons/${id}`, {
    skipErrorToast: true,
  })

  return response.data
}
