# Pokedex Take-Home Exercise

A full-stack Pokedex application built for the Kota take-home exercise. Users can browse, search, and filter Pokemon by name, type, ability, and generation, then view detailed stats and descriptions on individual Pokemon pages.

The project is a monorepo with two independent applications:

- **[web-api](web-api/)** — .NET 10 REST API backed by PostgreSQL, with on-demand enrichment from [PokeAPI](https://pokeapi.co/)
- **[web-app](web-app/)** — Next.js 16 frontend that consumes the API

## Feature Chosen

**#2 — Search & Filter with Pagination**

I chose this feature because it exercises the full stack end-to-end: the backend owns query logic, pagination, and how to work with a rate-limited external API, while the frontend delivers a browsable, filterable product experience.

### What was built

- Search Pokemon by name (case-insensitive partial match)
- Filter by type, ability, and generation
- Paginated grid (12 per page) with smooth page transitions
- Pokemon detail page with base stats, height, weight, and English description (enriched live from PokeAPI)

## Tech Stack

| Layer        | Technologies                                                                                                              |
| ------------ | ------------------------------------------------------------------------------------------------------------------------- |
| **Backend**  | .NET 10, ASP.NET Core, EF Core, PostgreSQL, Ardalis.ApiEndpoints, FluentValidation, OpenTelemetry, xUnit + Testcontainers |
| **Frontend** | Next.js 16, React 19, TypeScript, Tailwind CSS v4, TanStack React Query, axios, shadcn/Radix UI                           |

See [web-api/README.md](web-api/README.md) and [web-app/README.md](web-app/README.md) for detailed setup and project structure.

## Repository Structure

```
kota-home-exercise/
├── web-api/          # .NET REST API
└── web-app/          # Next.js frontend
```

## Getting Started

### Prerequisites

- [Docker](https://www.docker.com/) — PostgreSQL for the API
- [.NET 10 SDK](https://dotnet.microsoft.com/download)
- [Node.js](https://nodejs.org/) (LTS) and npm

### 1. Start the backend

From the `web-api` directory:

```bash
docker compose up -d
dotnet run --project src/WebAPI
```

The API runs at `http://localhost:5062`. In Development, EF Core migrations run automatically and the database is seeded from embedded Pokemon data.

- **Scalar docs:** `http://localhost:5062/scalar`
- **Health check:** `http://localhost:5062/health`

### 2. Start the frontend

From the `web-app` directory:

```bash
npm install
```

Create `.env.local`:

```bash
NEXT_PUBLIC_API_BASE_URL=http://localhost:5062
```

Then run the dev server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

For full configuration details (Betterstack, migrations, tests), see the subproject READMEs linked above.

## Architecture Decisions

### Hybrid data strategy

List and filter queries run entirely against a **local PostgreSQL database** seeded with Pokemon summaries (name, types, abilities, generation, sprite). This keeps browsing fast and avoids hammering PokeAPI on every page load.

Detail views use a **hybrid approach**: the API reads the base record from PostgreSQL, then enriches it with live stats and descriptions from PokeAPI (`/pokemon/{id}` and `/pokemon-species/{id}`). Enriched responses are cached in memory for 24 hours.

### PokeAPI rate limiting

`PokeApiClient` retries failed HTTP requests with exponential backoff (up to 5 attempts). Combined with in-memory caching on the detail endpoint, this reduces repeat calls for the same Pokemon.

### API design

- RESTful endpoints under `/api/v1/pokemons`
- **Endpoint-per-feature** pattern (Ardalis.ApiEndpoints) — each feature is a self-contained class with its own request/response types and validation
- FluentValidation on query parameters (page bounds, page size limits)
- PostgreSQL `ILIKE` for case-insensitive name search; array containment for type/ability filters

### Frontend

- **React Query** with `keepPreviousData` so pagination feels instant while the next page loads
- Axios client with interceptors for consistent API error handling (toast notifications)
- Colocated route components under `app/`; shared Pokedex UI in `components/pokedex/`

```mermaid
flowchart LR
    subgraph frontend [web-app]
        UI[Pokedex UI]
        RQ[React Query]
    end

    subgraph backend [web-api]
        API[REST Endpoints]
        DB[(PostgreSQL)]
        Cache[Memory Cache]
        PokeClient[PokeApiClient]
    end

    PokeAPI[PokeAPI]

    UI --> RQ --> API
    API --> DB
    API --> Cache
    API --> PokeClient --> PokeAPI
    Cache -.-> PokeClient
```

## Product Thinking

### Why this feature?

Search & filter is the core Pokedex experience — it's what most users expect when they open a Pokemon browser. It also forces meaningful backend decisions (indexing, query design, external API strategy) rather than only UI work.

### Trade-offs in the 2–3 hour window

- **Pre-seeded database** instead of proxying every list request to PokeAPI — faster UX and simpler rate-limit handling, at the cost of a one-time seed step
- **On-demand enrichment** for detail pages only — stats stay fresh without caching the entire PokeAPI catalog
- **Functional UI** over pixel-perfect design — loading, empty, and error states are covered; visual polish was deprioritized
- **Backend tests** (functional + integration with Testcontainers) over frontend test coverage

### How would this scale?

- Replace in-memory cache with **Redis** (shared across instances)
- Add **response caching** or a CDN for list endpoints
- **Background job** to refresh PokeAPI detail data on a schedule instead of fetch-on-read
- **Read replicas** or materialized views if filter queries grow heavy
- **API gateway rate limiting** and authenticated tiers for abuse protection

## What I'd Do With More Time

- **Distributed caching** (Redis) and cache invalidation strategy for PokeAPI data
- **Fuzzy search** and sort options (by name, id, type count)
- **Infinite scroll** or virtualized list for large result sets
- **Frontend tests** (component + E2E) for filter and pagination flows
- **OpenAPI-generated client** on the frontend for type-safe API calls
- **Second feature** from the exercise list (e.g. favorites/collection tracker or comparison tool) sharing the same API patterns

## API Endpoints

| Method | Path                    | Description                                        |
| ------ | ----------------------- | -------------------------------------------------- |
| `GET`  | `/api/v1/pokemons`      | Paginated, filterable Pokemon list                 |
| `GET`  | `/api/v1/pokemons/{id}` | Full Pokemon details (stats enriched from PokeAPI) |

Query parameters for the list endpoint: `search`, `type`, `ability`, `generation`, `page`, `pageSize`.
