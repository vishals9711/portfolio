# GEMINI.md

Read `/Users/vishal/Projects/products/portfolio/AGENTS.md` first. It is the canonical repository contract.

## Project
Vishal Ramanand Sharma's static Astro 6 portfolio at `/Users/vishal/Projects/products/portfolio`.

Canonical planning and project memory live in:

- `/Users/vishal/Projects/systems/superpaper/superpaper/projects/portfolio_maintainer`

Start each session by loading:

1. `/Users/vishal/Projects/products/portfolio/AGENTS.md`
2. `/Users/vishal/Projects/systems/superpaper/superpaper/projects/portfolio_maintainer/portfolio_maintainer_project_hub.md`
3. `/Users/vishal/Projects/systems/superpaper/superpaper/projects/portfolio_maintainer/portfolio_repo_baseline.md`
4. `/Users/vishal/Projects/systems/superpaper/superpaper/projects/portfolio_maintainer/portfolio_agent_operating_contract.md`

## Commands
Run from repo root (Node `22.x`, `pnpm@10.28.0`):

```bash
pnpm dev
pnpm build
pnpm preview
pnpm lint
pnpm lint:fix
pnpm format
```

## Working Rules
- Follow `AGENTS.md` for repo structure, execution policy, privacy/attribution rules, validation policy, and repo-to-Superpaper contract.
- Keep edits aligned with the current stack: **Astro 6 Static** (`output: "static"`), **Tailwind CSS v4** (`@tailwindcss/vite`), TypeScript, Biome, `DESIGN.md` ("Studio & Worlds"), and `src/config.ts`-driven content.
- Keep essay pages readable with zero client JavaScript; never commit `.vercel/` or `dist/`.
- Update Superpaper notes in the same session when repo behavior or maintainer conventions change.
