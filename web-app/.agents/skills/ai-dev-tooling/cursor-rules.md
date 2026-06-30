# Cursor Rules

How to use `.cursor/rules/*.mdc` alongside `AGENTS.md` and skills in Cursor.

## File format

Cursor rules live in `.cursor/rules/` as `.mdc` files with YAML frontmatter:

```markdown
---
description: Brief description of what this rule covers
globs: src/app/**/*.tsx
alwaysApply: false
---

Rule content goes here as markdown.
```

## Frontmatter fields

| Field | Type | Purpose |
|-------|------|---------|
| `description` | string | Shown to the agent when deciding whether to fetch this rule |
| `globs` | string or array | File patterns that auto-attach this rule when matching files are in context |
| `alwaysApply` | boolean | If `true`, rule is included in every agent turn |

## Three rule types

| Type | Config | When it applies |
|------|--------|-----------------|
| Always | `alwaysApply: true` | Every agent turn |
| Auto-attached | `globs: "src/hooks/**"` | When files matching the glob are in context |
| Agent-requested | `alwaysApply: false`, no globs | Agent reads `description` and fetches when relevant |

## AGENTS.md vs CLAUDE.md vs .mdc

| File | Scope | Tool support |
|------|-------|--------------|
| `AGENTS.md` | Project-wide brief: domain, architecture, expectations | Cursor (via workspace rules), Claude Code |
| `CLAUDE.md` | Claude Code entry point; often `@AGENTS.md` to include the project brief | Claude Code |
| `.cursor/rules/*.mdc` | Cursor-specific rules: always-on, path-scoped, or on-demand | Cursor only |
| `.agents/skills/*/SKILL.md` | Topic-specific guidance fetched on demand | Cursor, Claude Code |

### Recommended split

- **AGENTS.md** — project identity, domain language, architecture summary, pointers to skills. Keep it the single source of truth for "what is this project."
- **Skills** — detailed architecture patterns, feature templates, framework best practices. Agents read these when the task matches.
- **`.mdc` rules** — Cursor-only overrides: path-specific conventions (e.g. "all hooks must use stable query keys"), always-applied guardrails, or rules that reference `AGENTS.md` (`@AGENTS.md` in rule content).

### This repo's pattern

```
CLAUDE.md          →  @AGENTS.md
AGENTS.md          →  project brief + skill pointers
.agents/skills/    →  detailed guidance (app-architecture, next-best-practices, etc.)
.cursor/rules/     →  (optional) Cursor-specific path rules
```

## When to use .mdc vs a skill

| Use `.mdc` | Use a skill |
|------------|-------------|
| Must apply on every turn (`alwaysApply: true`) | Detailed guidance fetched only when relevant |
| Scoped to specific file paths via `globs` | Cross-cutting topics (architecture, composition) |
| Short guardrails (5-20 lines) | Multi-file reference with code examples |
| Cursor-only behavior | Shared across Cursor and Claude Code |

## Example rules

**Always-applied project convention:**

```markdown
---
description: Core project architecture and layering rules
alwaysApply: true
---

@AGENTS.md
```

**Path-scoped hook convention:**

```markdown
---
description: React Query hook conventions for this project
globs: src/hooks/**
alwaysApply: false
---

- Use stable query keys as module-level constants.
- Invalidate queries in mutation onSuccess handlers.
- Keep hooks thin — no data shaping, delegate to services.
```

**Path-scoped feature UI convention:**

```markdown
---
description: Feature page component conventions
globs: src/app/(dashboard-layout)/**/_components/**
alwaysApply: false
---

- Colocate components with their route under _components/.
- No direct API calls — receive data and callbacks via props.
- Reuse primitives from src/components/ui/*.
```

## Bootstrapping rules for a new project

1. Create `AGENTS.md` from `.agents/templates/AGENTS.template.md`.
2. Create `CLAUDE.md` with `@AGENTS.md` if using Claude Code.
3. Optionally add `.cursor/rules/agents.mdc` with `alwaysApply: true` and `@AGENTS.md` for Cursor.
4. Add path-scoped `.mdc` rules only when you need Cursor-specific enforcement beyond what skills provide.
