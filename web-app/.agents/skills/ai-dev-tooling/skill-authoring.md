# Skill Authoring

How to write skills under `.agents/skills/<name>/` so Cursor and Claude Code can discover and apply them consistently.

## Folder structure

```
.agents/skills/<skill-name>/
├── SKILL.md              # entry point (required)
├── rule-topic-a.md       # supporting rule file (optional)
└── rule-topic-b.md       # supporting rule file (optional)
```

Some skills also include an `AGENTS.md` at the skill root (e.g. `vercel-composition-patterns`) for long-form reference. Use this only when the skill content is too large for a single `SKILL.md` index.

## SKILL.md frontmatter

Every `SKILL.md` starts with YAML frontmatter:

```yaml
---
name: my-skill-name
description: One-line summary of what this skill covers and when agents should use it. Include trigger keywords.
user-invocable: false
---
```

| Field | Purpose |
|-------|---------|
| `name` | Kebab-case identifier. Must match the folder name. |
| `description` | Used for skill retrieval. Include what it covers and trigger phrases (e.g. "Use when scaffolding features, reviewing layering"). |
| `user-invocable` | `false` for agent-only skills; `true` if the user can invoke it directly via `/skill-name`. |
| `metadata` | Optional. Author, version, license. |

## SKILL.md body structure

Follow the index pattern used by `next-best-practices`:

1. **Title** — `# Skill Name`
2. **When to Apply** — bullet list of trigger scenarios
3. **Rule Files** — links to supporting `*.md` files with one-line descriptions
4. **Related Skills** — cross-links to skills that complement this one

Keep `SKILL.md` as an index. Put detailed guidance in supporting rule files.

**Example index section:**

```markdown
## Rule Files

- [layering.md](./layering.md) — the 5 layers and what belongs in each
- [feature-template.md](./feature-template.md) — copyable folder layout for a new feature
```

## When to split into rule files

| Keep inline in SKILL.md | Split into rule files |
|-------------------------|----------------------|
| "When to Apply" triggers | Detailed patterns with code examples |
| Rule file index links | Multi-section reference docs |
| Short related-skills list | Decision trees, checklists, diagrams |

Rule of thumb: if a section exceeds ~80 lines or covers a distinct topic, give it its own `*.md` file.

## Naming conventions

- Folder and `name` field: kebab-case (`app-architecture`, `ai-dev-tooling`)
- Rule files: kebab-case, topic-descriptive (`client-server-boundaries.md`, `skill-authoring.md`)
- Avoid generic names (`rules.md`, `guide.md`) — be specific

## Cross-linking

- Link to related skills by name in a "Related Skills" section (agents resolve them from `.agents/skills/`).
- Link to rule files with relative paths: `[layering.md](./layering.md)`.
- Reference canonical code in the project with backtick paths: `` `src/hooks/use-users.ts` ``.

## Adding a new skill to a project

1. Create `.agents/skills/<name>/SKILL.md` with frontmatter and index body.
2. Add supporting rule files as needed.
3. Add a pointer in the project root `AGENTS.md` under "Working in this repo".
4. If the skill is part of the portable bundle, add it to `recommended-bundle.md`.

## Quality checklist

- [ ] Frontmatter has `name`, `description`, `user-invocable`
- [ ] `description` includes trigger keywords for retrieval
- [ ] "When to Apply" section lists concrete scenarios
- [ ] Detailed content is in rule files, not bloating `SKILL.md`
- [ ] Related skills are cross-linked
- [ ] Root `AGENTS.md` points to the skill
