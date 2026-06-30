# Kota Home Exercise — Web API

A .NET 10 Pokédex Web API that backs the [web-app](../web-app) frontend. It serves paginated, filterable Pokémon listings from a PostgreSQL database and enriches individual Pokémon details with live data from the [PokéAPI](https://pokeapi.co/).

## Tech Stack

- **.NET 10** — ASP.NET Core Web API
- **PostgreSQL** — persistence via Entity Framework Core and Npgsql
- **Ardalis.ApiEndpoints** — endpoint-per-feature pattern
- **FluentValidation** — request validation
- **Scrutor** — convention-based dependency injection
- **OpenTelemetry** — traces, metrics, and logs exported to Betterstack
- **Scalar** — interactive OpenAPI documentation (non-Production)
- **xUnit + Testcontainers** — functional and integration tests

## Project Structure

```
web-api/
├── src/
│   ├── WebAPI/                  # API host, features, infrastructure, migrations
│   └── SharedKernel/            # Domain models and shared contracts
├── tests/
│   ├── WebAPI.Functional.Tests/ # HTTP endpoint tests (Testcontainers)
│   └── WebAPI.Integration.Tests/
├── docker-compose.yml           # Local PostgreSQL
├── Directory.Build.props        # Shared build properties
├── Directory.Packages.props     # Central package versions
└── WebAPI.sln
```

## Prerequisites

- [.NET 10 SDK](https://dotnet.microsoft.com/download)
- [Docker](https://www.docker.com/) (for PostgreSQL and tests)

## Getting Started

All commands below assume you are in the `web-api` directory.

### 1. Start PostgreSQL

```bash
docker compose up -d
```

This starts PostgreSQL 15 on port `5432` with:

- **User:** `postgres`
- **Password:** `postgres`
- **Database:** `postgres`

### 2. Run the API

```bash
dotnet run --project src/WebAPI
```

In Development, EF Core migrations are applied automatically on startup and the database is seeded from embedded `PokemonSeed.json`.

The API is available at:

- HTTP: `http://localhost:5062`
- HTTPS: `https://localhost:7268`

### 3. Explore the API

- **Scalar docs:** `http://localhost:5062/scalar` (available in non-Production environments)
- **Health check:** `http://localhost:5062/health`

## Configuration

Settings live in [`src/WebAPI/appsettings.json`](src/WebAPI/appsettings.json). Override locally via user secrets (`UserSecretsId`: `kota-exercise-secrets`) or environment variables.

### Connection String

```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Host=localhost;Database=postgres;Username=postgres;Password=postgres;Trust Server Certificate=true"
  }
}
```

### Betterstack (OpenTelemetry)

```json
{
  "BetterstackSettings": {
    "SourceToken": "<your-source-token>",
    "IngestingHost": "<your-ingesting-host>"
  }
}
```

Set these via user secrets in local development:

```bash
dotnet user-secrets set "BetterstackSettings:SourceToken" "<token>" --project src/WebAPI
dotnet user-secrets set "BetterstackSettings:IngestingHost" "<host>" --project src/WebAPI
```

CORS is configured with a permissive default policy (any origin, header, and method) to support the frontend during development.

## Database & Migrations

Migrations live in `src/WebAPI/Migrations/`. To add a new migration:

```bash
dotnet ef migrations add <MigrationName> --project src/WebAPI
```

To apply migrations manually (normally handled automatically in Development):

```bash
dotnet ef database update --project src/WebAPI
```

Seed data is loaded automatically via EF Core's seeding API when the database is empty.

## Testing

```bash
dotnet test
```

Functional tests use [Testcontainers](https://dotnet.testcontainers.org/) to spin up a PostgreSQL instance, so Docker must be running.

Test projects:

- `tests/WebAPI.Functional.Tests` — HTTP endpoint tests
- `tests/WebAPI.Integration.Tests` — integration tests
