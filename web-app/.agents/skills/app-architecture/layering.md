# Layering

Five layers, top to bottom. Data flows down on reads; mutations flow up.

## Layer map

| Layer | Location | Responsibility |
|-------|----------|----------------|
| UI (page) | `src/app/**/page.tsx` | Compose feature UI, own UI state, wire handlers |
| Feature UI | `src/app/**/_components/**` | Tables, filters, dialogs colocated with route |
| Data hooks | `src/hooks/*` | React Query orchestration, cache invalidation |
| API services | `src/lib/api/<domain>/*` | HTTP calls, endpoint paths, client-side utilities |
| HTTP/auth | `src/lib/http/*`, `src/lib/supabase/*` | Browser axios client, Supabase clients |

## UI layer (App Router)

**Location:** `src/app/**`

- Pages and layouts compose feature components.
- Own *UI state only*: filters, dialog open/close, selected row, form mode.
- Add `"use client"` only when you need client-side state, effects, event handlers, or client libraries (React Query, toasts, etc.).
- Do not put HTTP calls or business logic directly in pages — delegate to hooks.

## Feature UI components

**Location:** `src/app/**/_components/**`

- Colocate page-specific UI with the route.
- Reuse shared primitives from `src/components/ui/*`.
- Receive data and callbacks via props — no direct API calls.
- Keep components focused: header, filters, table, dialog as separate files.

## Data hooks (React Query)

**Location:** `src/hooks/*`

- Wrap service functions with `useQuery` / `useMutation`.
- Use stable query keys (e.g. `const queryKey = "users"`).
- Invalidate queries after successful mutations.
- Keep hooks thin: orchestration + caching only. No heavy data shaping — that belongs in the service layer.

**Example pattern:**

```typescript
"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { listUsers, createUser } from "@/lib/api/users/users-service";

const queryKey = "users";

export function useUsersList() {
  return useQuery({
    queryKey: [queryKey],
    queryFn: listUsers,
  });
}

export function useCreateUser() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createUser,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: [queryKey] });
    },
  });
}
```

## API services (domain boundary)

**Location:** `src/lib/api/<domain>/*`

- Encapsulate HTTP calls and endpoint paths.
- Return `*Response` / domain types from read functions (not request shapes).
- Colocate wire types:
  - `<domain>.request.ts` — shapes sent to the API
  - `<domain>.response.ts` — shapes returned from the API
- Client-side filter/sort utilities (that do not call the API) live here and must be documented as such.

**Example pattern:**

```typescript
import type { CreateUserRequest } from "@/lib/api/users/users.request";
import type { UserResponse } from "@/lib/api/users/users.response";
import type { PaginatedResponse } from "@/lib/api/contracts/responses";
import httpClient from "@/lib/http/http-client";

const endpoint = "/admin-api/v1/users";

export async function listUsers(): Promise<PaginatedResponse<UserResponse>> {
  const response = await httpClient.get<PaginatedResponse<UserResponse>>(endpoint);
  return response.data;
}

export async function createUser(request: CreateUserRequest): Promise<CreateUserRequest> {
  const { data } = await httpClient.post<CreateUserRequest>(endpoint, request);
  return data;
}

/** Client-side filter and sort; does not call the API. */
export function filterUsers(items: UserResponse[], req: ListUsersRequest = {}): UserResponse[] {
  // ...
}
```

## HTTP/auth layer

**Location:** `src/lib/http/http-client.ts`, `src/lib/supabase/*`

- `http-client.ts` is **browser-only**. Injects Supabase access token; handles 401 with sign-out + redirect.
- Supabase browser client: `src/lib/supabase/client.ts`
- Supabase server client: `src/lib/supabase/server.ts` — use in Route Handlers, Server Components, Server Actions.

## Data flow

```mermaid
flowchart TD
  Page[Page_client] --> Hooks[use-feature_hooks]
  Hooks --> Service[feature-service_ts]
  Service --> HttpClient[http-client_ts]
  HttpClient --> SupabaseBrowser[supabase_browser]
  HttpClient --> BackendAPI[backend_api]
```
