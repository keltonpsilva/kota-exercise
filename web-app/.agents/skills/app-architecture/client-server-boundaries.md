# Client/Server Boundaries

Hard rules for what code can run where in a Next.js App Router app.

## The browser-only HTTP client

`src/lib/http/http-client.ts` is a browser-only axios instance. It:

- Reads `NEXT_PUBLIC_API_BASE_URL`
- Injects the Supabase access token from the browser client
- Handles 401 by signing out and redirecting to `/auth/login`

**Do not import `http-client.ts` from:**

- Server Components (files without `"use client"`)
- Route Handlers (`src/app/api/**/route.ts`)
- Server Actions (`"use server"`)

Violating this causes build errors or runtime failures (no `window`, no browser cookies in the expected shape).

## When to add `"use client"`

Add `"use client"` at the top of a file when it uses any of:

- `useState`, `useEffect`, `useRef`, or other React hooks (except those usable in Server Components)
- Event handlers (`onClick`, `onChange`, etc.)
- Browser APIs (`window`, `document`, `localStorage`)
- React Query (`useQuery`, `useMutation`)
- Toast/notification libraries (`sonner`)
- The browser HTTP client (`http-client.ts`)

## Server-safe alternatives

| Need | Browser | Server |
|------|---------|--------|
| Auth session | `src/lib/supabase/client.ts` | `src/lib/supabase/server.ts` |
| API calls to backend | `http-client.ts` (via service) | `fetch()` or a server-side client |
| Env vars (secrets) | Never | `process.env.*` (no `NEXT_PUBLIC_` prefix) |

## Supabase server client

Use `createClient()` from `src/lib/supabase/server.ts` in Route Handlers and Server Components:

```typescript
import { createClient } from "@/lib/supabase/server";

export async function GET() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  // proceed with authenticated server logic
}
```

Always create a new client per function invocation (do not store in a module-level variable when using Fluid compute).

## Quick decision tree

```
Does this file call an external API?
├── Yes, from the browser (user session) → service + http-client → "use client" page/hook
├── Yes, from the server (secrets) → Route Handler + server fetch
└── No, just renders data → Server Component (no "use client") if no interactivity
```
