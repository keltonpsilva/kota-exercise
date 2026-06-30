## Project overview (<AppName>)

This repository is a **<app-type>** for managing **<domain-description>**.

### Core responsibilities

- **<responsibility-1>**: <description>
- **<responsibility-2>**: <description>
- **<responsibility-3>**: <description>

### Domain language (use consistently)

Define your project's domain terms here. Use them consistently across UI, API types, and agent-generated code.

- **<EntityA>**: <definition>
- **<EntityB>**: <definition>
- **User**: backoffice staff (ops/admin/support) managing the system.

## Engineering expectations

### Product correctness first

- Preserve **entity lifecycle integrity** (avoid "impossible" transitions).
- Prefer **idempotent** operations for actions that may be retried (assignment, status updates).
- Treat timestamps/timezones explicitly (prefer UTC storage, localized display).

### Safety & data handling

- Do not log or persist secrets (tokens, passwords, API keys) in code or commits.
- Be careful with PII (names, phones, addresses). Minimize exposure in logs and UI.
- Keep LLM provider keys server-only (never `NEXT_PUBLIC_*`).

### UI/UX for backoffice

- Prioritize clarity and speed: dense information, good defaults, keyboard-friendly flows.
- Provide strong empty/error/loading states; actionable validation messages.

### Working in this repo

- If you're unsure about Next.js behavior, consult `node_modules/next/dist/docs/` before coding.
- Keep changes scoped and composable; avoid large refactors unless explicitly requested.
- For architecture details, see `.agents/skills/app-architecture/`.
- For AI feature scaffolding, see `.agents/skills/ai-integration/`.

## Architecture (frontend)

This repo follows a pragmatic, layered App Router architecture. Use the existing **<canonical-feature>** feature as the canonical reference:

- UI entry: `src/app/(dashboard-layout)/<canonical-feature>/page.tsx`
- Feature UI: `src/app/(dashboard-layout)/<canonical-feature>/_components/*`
- Data hooks: `src/hooks/use-<canonical-feature>.ts`
- API service + wire types: `src/lib/api/<canonical-feature>/*`
- HTTP client (browser-only): `src/lib/http/http-client.ts`
- Supabase auth clients: `src/lib/supabase/client.ts` and `src/lib/supabase/server.ts`

### Layering (build features like this)

- **UI layer (App Router)**: `src/app/**`
  - Pages/layouts compose feature components and own *UI state* (filters, dialog open/close, selected row, etc.).
  - Add `"use client"` only when you need client-side state, effects, event handlers, or client libraries (React Query, toasts, etc.).
- **Feature UI components**: `src/app/**/_components/**`
  - Colocate page-specific UI (tables, filters, dialogs) with the route.
  - Reuse shared primitives from `src/components/ui/*` (Button, Dialog, Table, Empty, Spinner, etc.).
- **Data hooks (React Query)**: `src/hooks/*`
  - Wrap API calls with `useQuery`/`useMutation`.
  - Use stable query keys and invalidate queries after successful mutations.
  - Keep hooks thin: orchestration + caching only (no heavy data shaping).
- **API services (domain boundary)**: `src/lib/api/<domain>/*-service.ts`
  - Encapsulate HTTP calls and endpoint paths.
  - Prefer returning `*Response`/domain types (not request shapes) from service functions.
  - Keep request/response types next to the service:
    - `src/lib/api/<domain>/<domain>.request.ts`
    - `src/lib/api/<domain>/<domain>.response.ts`
  - If you must filter/sort client-side, keep it in the service file and make it explicit that it does not call the API.
- **HTTP/auth**:
  - `src/lib/http/http-client.ts` is a browser-only axios client that injects the Supabase access token and handles 401 by signing out + redirecting to `/auth/login`.
  - Supabase:
    - Browser: `src/lib/supabase/client.ts`
    - Server: `src/lib/supabase/server.ts`

### Client/server boundaries (hard rules)

- **Do not import** `src/lib/http/http-client.ts` from:
  - Server Components (no `"use client"`)
  - Route Handlers (`src/app/api/**/route.ts`)
  - Server Actions
- For server-side needs (auth/session, server-to-server operations), use `src/lib/supabase/server.ts` and server-safe fetch/clients.
- AI/LLM calls must go through Route Handlers — never call providers directly from the browser.
- If a file must use browser-only libraries (React Query, `window`, `sonner`, etc.), mark it with `"use client"` at the top.

### Error/loading/empty states (UX expectation)

Follow the canonical feature page pattern:

- **Loading**: show `Spinner` with clear text.
- **Error**: show a small inline error block with the message.
- **Empty**: use `Empty/*` components for "no data" and "no matches".

## Feature template (copy this structure)

When adding a new dashboard feature (e.g. `<feature-a>`, `<feature-b>`), prefer this layout:

- `src/app/(dashboard-layout)/<feature>/page.tsx`
  - Page composition + UI state, calls hooks, wires handlers, shows loading/error/empty.
- `src/app/(dashboard-layout)/<feature>/_components/*`
  - `*-header.tsx` (title + primary action)
  - `*-filters.tsx` (search, status, date range, etc.)
  - `*-table.tsx` (dense, keyboard-friendly table)
  - `*-dialog.tsx` (create/edit/confirm dialogs)
- `src/hooks/use-<feature>.ts`
  - `use<Feature>List()` + mutation hooks, invalidation strategy.
- `src/lib/api/<feature>/<feature>-service.ts`
  - `list*`, `create*`, `update*`, `delete*`, plus any explicit client-side utilities.
- `src/lib/api/<feature>/<feature>.request.ts` / `<feature>.response.ts`
  - Wire types matching backend payloads (keep nullable fields nullable when API can return null).

## Data-flow reference

```mermaid
flowchart TD
  FeaturePage[FeaturePage_client] --> UseFeatureHooks[use-feature_hooks]
  UseFeatureHooks --> FeatureService[feature-service_ts]
  FeatureService --> HttpClient[http-client_ts]
  HttpClient --> SupabaseBrowser[supabase_browser_client]
  HttpClient --> BackendAPI[backend_api]
```

## AI integration (optional)

If this project includes an AI assistant feature, follow `.agents/skills/ai-integration/` for the route-handler/service/hook/UI scaffold and provider setup.
