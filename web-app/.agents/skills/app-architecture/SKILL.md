---
name: app-architecture
description: Layered Next.js App Router architecture for backoffice apps. Use when scaffolding new features, reviewing code structure, or ensuring consistent layering across UI, hooks, services, and HTTP/auth boundaries.
user-invocable: false
---

# App Architecture

Apply these rules when building or reviewing features in a layered Next.js backoffice app.

## When to Apply

Reference these guidelines when:

- Adding a new dashboard feature (CRUD list, detail page, dialogs)
- Reviewing where code belongs (page vs hook vs service)
- Debugging client/server boundary violations
- Ensuring consistent loading/error/empty UX

## Rule Files

- [layering.md](./layering.md) — the 5 layers and what belongs in each
- [feature-template.md](./feature-template.md) — copyable folder layout for a new feature
- [client-server-boundaries.md](./client-server-boundaries.md) — hard rules for browser-only vs server-safe code
- [ux-states.md](./ux-states.md) — loading, error, and empty state conventions

## Canonical Reference

When in doubt, mirror the structure of an existing feature in the project (typically a `users` or equivalent CRUD feature):

- Page: `src/app/(dashboard-layout)/<feature>/page.tsx`
- Hooks: `src/hooks/use-<feature>.ts`
- Service: `src/lib/api/<feature>/<feature>-service.ts`
- HTTP: `src/lib/http/http-client.ts` (browser-only)

## Related Skills

- `next-best-practices` — Next.js file conventions, RSC boundaries, async APIs
- `vercel-react-best-practices` — performance patterns for React/Next.js
- `vercel-composition-patterns` — component composition for complex UI
- `ai-dev-tooling` — AI-assisted development setup (skills, rules, bundle for new projects)
