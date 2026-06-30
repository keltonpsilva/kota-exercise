---
name: ai-dev-tooling
description: AI-assisted development tooling for Cursor and Claude Code. Use when setting up a new project, authoring skills or Cursor rules, or ensuring coding agents follow consistent conventions across repos built on this structure.
user-invocable: false
---

# AI Dev Tooling

Conventions for setting up AI coding agents (Cursor, Claude Code) so they build features consistently across projects that follow this layered architecture.

## When to Apply

Reference these guidelines when:

- Bootstrapping agent tooling for a new project
- Authoring a new skill under `.agents/skills/`
- Creating or updating Cursor rules in `.cursor/rules/`
- Deciding what skills and rules to copy into a new repo

## Rule Files

- [skill-authoring.md](./skill-authoring.md) — how to write a `SKILL.md` and supporting rule files
- [cursor-rules.md](./cursor-rules.md) — `.cursor/rules/*.mdc` format and relationship to `AGENTS.md`
- [recommended-bundle.md](./recommended-bundle.md) — what to copy into a new project and how to wire discoverability

## How the pieces fit together

```mermaid
flowchart TD
  AgentsMd[AGENTS.md] --> Agent[Cursor_or_Claude_Code]
  ClaudeMd[CLAUDE.md] --> AgentsMd
  Skills[.agents/skills] --> Agent
  CursorRules[.cursor/rules] --> Agent
  AppArch[app-architecture skill] --> Skills
```

- **AGENTS.md** — always-on project brief (domain, architecture, expectations)
- **Skills** — on-demand, topic-specific guidance agents read when relevant
- **Cursor rules** — always-applied or path-scoped rules for Cursor specifically

## Related Skills

- `app-architecture` — the layered struct agents should follow when building features
- `next-best-practices` — Next.js file conventions and RSC boundaries
- `vercel-react-best-practices` — React/Next.js performance patterns
- `vercel-composition-patterns` — component composition patterns
