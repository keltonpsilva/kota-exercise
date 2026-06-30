# Feature Template

Copy this structure when adding a new dashboard feature. Replace `<feature>` with the kebab-case route name (e.g. `drivers`, `orders`).

## Folder layout

```
src/
├── app/(dashboard-layout)/<feature>/
│   ├── page.tsx                    # composition + UI state
│   ├── loading.tsx                 # optional route-level loading
│   └── _components/
│       ├── index.ts                # barrel re-exports
│       ├── <feature>-header.tsx    # title + primary action
│       ├── <feature>-filters.tsx   # search, status, date range
│       ├── <feature>-table.tsx     # dense, keyboard-friendly table
│       └── <feature>-form-dialog.tsx  # create/edit dialog
├── hooks/
│   └── use-<feature>.ts            # useQuery + useMutation hooks
└── lib/api/<feature>/
    ├── <feature>-service.ts        # list, create, update, delete
    ├── <feature>.request.ts        # request wire types
    └── <feature>.response.ts       # response wire types
```

## Page responsibilities (`page.tsx`)

- `"use client"` at the top.
- Local UI state: search, filters, dialog open/close, selected row.
- Call hooks for data and mutations.
- Derive filtered/sorted lists via service utilities (e.g. `filterUsers`).
- Render loading/error/empty states before the main content.
- Wire mutation success handlers (toast, close dialog, reset selection).

## Component file conventions

| File | Exports | Props pattern |
|------|---------|---------------|
| `*-header.tsx` | `<Feature>Header` | `onNew*` callback for primary action |
| `*-filters.tsx` | `<Feature>Filters` | controlled filter values + `on*Change` callbacks |
| `*-table.tsx` | `<Feature>Table` | `items` array + row action callbacks |
| `*-form-dialog.tsx` | `<Feature>FormDialog` | `open`, `onOpenChange`, `initialValues`, `onSubmit`, `isSubmitting` |

## Hook conventions (`use-<feature>.ts`)

```typescript
"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { listFeature, createFeature, updateFeature, deleteFeature } from "@/lib/api/<feature>/<feature>-service";
import type { CreateFeatureRequest, UpdateFeatureRequest } from "@/lib/api/<feature>/<feature>.request";

const queryKey = "<feature>";

export function useFeatureList() {
  return useQuery({ queryKey: [queryKey], queryFn: listFeature });
}

export function useCreateFeature() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (req: CreateFeatureRequest) => createFeature(req),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: [queryKey] });
    },
  });
}

// Repeat pattern for update, delete, and domain-specific mutations.
```

## Service conventions (`<feature>-service.ts`)

```typescript
import type { CreateFeatureRequest, UpdateFeatureRequest } from "@/lib/api/<feature>/<feature>.request";
import type { FeatureResponse } from "@/lib/api/<feature>/<feature>.response";
import type { PaginatedResponse } from "@/lib/api/contracts/responses";
import httpClient from "@/lib/http/http-client";

const endpoint = "/admin-api/v1/<feature>";

export async function listFeature(): Promise<PaginatedResponse<FeatureResponse>> {
  const { data } = await httpClient.get<PaginatedResponse<FeatureResponse>>(endpoint);
  return data;
}

export async function createFeature(request: CreateFeatureRequest): Promise<FeatureResponse> {
  const { data } = await httpClient.post<FeatureResponse>(endpoint, request);
  return data;
}

export async function updateFeature(request: UpdateFeatureRequest): Promise<void> {
  const { id, ...body } = request;
  await httpClient.put(`${endpoint}/${id}`, body);
}

export async function deleteFeature(id: string): Promise<void> {
  await httpClient.delete(`${endpoint}/${id}`);
}
```

## Wire type conventions

**`<feature>.request.ts`**

```typescript
export interface CreateFeatureRequest {
  name: string;
  // fields sent to API on create
}

export interface UpdateFeatureRequest {
  id: string;
  name: string;
  // fields sent to API on update
}

export interface ListFeatureRequest {
  search?: string;
  status?: number;
  // client-side filter params (not sent to API if filtering is client-side)
}
```

**`<feature>.response.ts`**

```typescript
export interface FeatureResponse {
  id: string;
  name: string | null;
  status: number;
  createdAt: string;
  // keep nullable fields nullable when API can return null
}
```

## Checklist for a new feature

1. Create wire types (`request.ts`, `response.ts`)
2. Create service (`*-service.ts`) with list/create/update/delete
3. Create hooks (`use-<feature>.ts`) with query key + invalidation
4. Create `_components/*` (header, filters, table, dialog)
5. Create `page.tsx` with UI state, hooks, and UX states
6. Add route to sidebar navigation
7. Verify no `http-client` imports in server code
