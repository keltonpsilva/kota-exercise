# Kota Home Exercise — Web App

A Next.js Pokédex web client that consumes the [web-api](../web-api) backend. Browse, search, and filter Pokémon by name, type, ability, and generation, then view detailed stats and descriptions on individual Pokémon pages.

## Tech Stack

- **Next.js 16** — App Router
- **React 19** — UI library
- **TypeScript** — type safety
- **Tailwind CSS v4** — styling
- **TanStack React Query** — data fetching and caching
- **axios** — browser HTTP client
- **shadcn / Radix UI** — component library
- **lucide-react** — icons
- **sonner** — toast notifications
- **next-themes** — theme support

## Features

- Search Pokémon by name
- Filter by type, ability, and generation
- Paginated Pokémon grid (12 per page)
- Pokémon detail page with stats, height, weight, and description
- Toast-based API error handling
- Loading, empty, and error states

## Project Structure

```
web-app/
├── src/
│   ├── app/                     # Routes and colocated _components
│   │   ├── page.tsx             # Pokedex list page
│   │   └── pokemon/[id]/        # Pokemon detail page
types
│   ├── components/
│   │   ├── ui/                  # shadcn UI primitives
│   │   └── pokedex/             # Pokedex-specific components
│   ├── lib/
│   │   ├── http/                # axios client and interceptors
│   |   ├── api/             # API service and request/response 
│   │   ├── providers/           # React Query provider
│   │   └── pokedex/             # Filter options and formatting helpers
│   ├── types/                   # Shared TypeScript types
│   └── hooks/                   # Custom React hooks
├── components.json              # shadcn configuration
├── next.config.ts
└── package.json
```

## Prerequisites

- [Node.js](https://nodejs.org/) (LTS)
- npm
- Running [web-api](../web-api) backend

## Getting Started

All commands below assume you are in the `web-app` directory.

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment

Create a `.env.local` file in the project root:

```bash
NEXT_PUBLIC_API_BASE_URL=http://localhost:5062
```

This should point to the base URL of the running `web-api` instance.

### 3. Start the backend

From the `web-api` directory, start PostgreSQL and the API:

```bash
docker compose up -d
dotnet run --project src/WebAPI
```

See the [web-api README](../web-api/README.md) for full backend setup instructions.

### 4. Run the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Environment Variables

- `NEXT_PUBLIC_API_BASE_URL` — base URL of the web-api backend (e.g. `http://localhost:5062`)

Set this in `.env.local` for local development. The axios client in `src/lib/http/http-client.ts` reads this value at build/runtime.

## Available Scripts

- `npm run dev` — start the development server
- `npm run build` — create a production build
- `npm run start` — serve the production build
- `npm run lint` — run ESLint

## Backend Integration

This app consumes the following endpoints from [web-api](../web-api):

- `GET /api/v1/pokemons` — paginated, filterable Pokémon list
- `GET /api/v1/pokemons/{id}` — full Pokémon details (stats enriched from PokéAPI)

The API layer lives in `src/api/pokemon/`:

- `pokemon-service.ts` — `fetchPokemons()` and `fetchPokemonById()`
- `pokemon.request.ts` — filter request types
- `pokemon.response.ts` — response types (`PokemonSummaryResponse`, `PokemonResponse`, `PagedResponse`)

Data fetching in UI components uses TanStack React Query with `keepPreviousData` for smooth pagination transitions.
