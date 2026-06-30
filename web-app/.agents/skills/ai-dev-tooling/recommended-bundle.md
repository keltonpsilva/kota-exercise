# Recommended Bundle

What to copy into a new project so Cursor and Claude Code follow the same architecture and conventions.

## Minimum bundle (required)

Copy these into every new project:

```
.agents/
├── templates/
│   └── AGENTS.template.md
└── skills/
    ├── app-architecture/
    │   ├── SKILL.md
    │   ├── layering.md
    │   ├── feature-template.md
    │   ├── client-server-boundaries.md
    │   └── ux-states.md
    └── ai-dev-tooling/
        ├── SKILL.md
        ├── skill-authoring.md
        ├── cursor-rules.md
        └── recommended-bundle.md
```

## Optional bundle (recommended for Next.js + React projects)

Copy these additional skills for framework-specific guidance:

| Skill | Purpose |
|-------|---------|
| `next-best-practices` | Next.js file conventions, RSC boundaries, async APIs |
| `vercel-react-best-practices` | React/Next.js performance patterns |
| `vercel-composition-patterns` | Component composition, compound components |
| `web-design-guidelines` | UI/accessibility review |
| `frontend-design` | Distinctive frontend UI generation |
| `theme-factory` | Theme styling for artifacts |

## Bootstrap steps for a new project

### 1. Copy the bundle

```bash
# From a project that has the bundle (e.g. rede-logistics-portal):
cp -r .agents/templates/  <new-project>/.agents/templates/
cp -r .agents/skills/app-architecture/  <new-project>/.agents/skills/app-architecture/
cp -r .agents/skills/ai-dev-tooling/    <new-project>/.agents/skills/ai-dev-tooling/

# Optional:
cp -r .agents/skills/next-best-practices/         <new-project>/.agents/skills/
cp -r .agents/skills/vercel-react-best-practices/ <new-project>/.agents/skills/
cp -r .agents/skills/vercel-composition-patterns/ <new-project>/.agents/skills/
```

### 2. Create AGENTS.md

```bash
cp .agents/templates/AGENTS.template.md AGENTS.md
```

Fill in placeholders:

- `<AppName>` — project name
- `<app-type>` — e.g. "backoffice system", "admin portal"
- `<domain-description>` — what the app manages
- `<responsibility-*>` — core features
- `<Entity*>` — domain terms
- `<canonical-feature>` — the reference CRUD feature agents should mirror (e.g. `users`)

### 3. Wire Claude Code (if used)

Create `CLAUDE.md` at the project root:

```markdown
@AGENTS.md
```

### 4. Wire Cursor (optional)

Create `.cursor/rules/agents.mdc`:

```markdown
---
description: Core project architecture and conventions
alwaysApply: true
---

@AGENTS.md
```

### 5. Verify discoverability

Confirm `AGENTS.md` includes pointers under "Working in this repo":

```markdown
- For architecture details, see `.agents/skills/app-architecture/`.
- For AI dev tooling (skills/rules setup), see `.agents/skills/ai-dev-tooling/`.
- To bootstrap a new project, copy `.agents/templates/AGENTS.template.md` to `AGENTS.md` and fill in the placeholders.
```

## Keeping the bundle in sync

When you improve conventions in one project:

1. Update the skill or template in the source project.
2. Copy the changed files to other projects (or maintain a shared repo/template you copy from).
3. Update each project's `AGENTS.md` only if domain-specific sections changed — the portable skills are project-agnostic.

## What NOT to copy

- Project-specific `AGENTS.md` content (domain language, canonical feature paths)
- `.env.local`, API keys, secrets
- `src/**` product code (unless using this repo as a literal starter template)
- Logistics-specific or any domain-specific skill content
