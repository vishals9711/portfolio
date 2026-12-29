# Portfolio Maintainer Agent Guide

## Purpose
This repository (`/Users/vishal/Projects/products/portfolio`) is the implementation repo for Vishal Sharma's public portfolio and personal web surface.

The product memory, planning history, and durable maintainer decisions for this repo live in the separate Superpaper vault repo.

## External Docs Source (Canonical)
Use this folder as the canonical planning and project-memory surface:

- `/Users/vishal/Projects/systems/superpaper/superpaper/projects/portfolio_maintainer`

Also load protocol context from:

- `/Users/vishal/Projects/systems/superpaper/AGENTS.md`

## Required Startup Context
When a new agent session starts in this repo, read these notes first:

1. `/Users/vishal/Projects/systems/superpaper/superpaper/projects/portfolio_maintainer/portfolio_maintainer_project_hub.md`
2. `/Users/vishal/Projects/systems/superpaper/superpaper/projects/portfolio_maintainer/portfolio_repo_baseline.md`
3. `/Users/vishal/Projects/systems/superpaper/superpaper/projects/portfolio_maintainer/portfolio_agent_operating_contract.md`
4. `/Users/vishal/Projects/systems/superpaper/superpaper/projects/portfolio_maintainer/chat/2026-03-17_chat_log_portfolio_maintainer_bootstrap.md`
5. `/Users/vishal/Projects/systems/superpaper/superpaper/projects/portfolio_maintainer/chat/2026-04-14_chat_log_portfolio_agent_reinit.md`

## Repo Structure
- `src/pages/`: Astro 6 static routes for Home (`/`), Work (`/work`, `/work/[slug]`), Writing (`/writing`, `/writing/[id]`), and About (`/about`), plus static redirects from legacy `/blog/*` URLs.
- `src/components/`: Astro-first layout (`SiteHeader.astro`, `SiteFooter.astro`) and specimen UI pieces (`work/WorkSpecimenVisual.astro`); React 19 islands are reserved strictly for genuine interactive needs.
- `src/layouts/`: shared page shell (`Layout.astro`) with native browser scrolling (no global Lenis loop).
- `src/config.ts`: grounded portfolio identity, nav, social links, featured Work (`Caliber`, `Operator`, `Brain`, `Garden OS`), Beyond the Terminal Worlds, About bio, and Things I Return To shelf.
- `src/content/posts/` + `src/content.config.ts`: static essay collection and schema.
- `src/styles/globals.css`: Tailwind CSS v4 (`@tailwindcss/vite`) `@theme` tokens synced from `DESIGN.md` ("Studio & Worlds").
- `DESIGN.md`: canonical design system synced from Stitch.
- `public/`: static images, icons, and offline-rendered Remotion assets.

## Repo <-> Superpaper Contract
- Implementation truth lives in this repo.
- Planning, maintainer decisions, project memory, and session history live in Superpaper.
- If repo behavior, structure, or workflow changes materially, update the linked Superpaper notes in the same session.
- If repo code and Superpaper docs diverge, flag the conflict and prefer bringing docs back into sync rather than silently drifting.

## Execution Policy
- Default to documentation, code, and config edits.
- Run only the smallest validation needed for the requested change.
- Avoid long-running dev servers unless the user explicitly asks for them.
- Do not introduce broad toolchain churn or dependency swaps unless the task requires it.

## Validation Policy
- Prefer repo-native validation:
  - `pnpm build`
  - `pnpm lint`
- For docs-only changes, verify path correctness, command correctness, and cross-file consistency instead of running the app.
- If validation is skipped, record that explicitly in the handoff.

## Frontend Direction
- Preserve the **Astro 6 Static + Tailwind CSS v4** architecture (`output: "static"` via `@tailwindcss/vite`).
- Follow `DESIGN.md` ("Studio & Worlds"): dual-temperature obsidian hero (`#0A0A0C`) with fine film grain, dark slate (`#0F1219` / `#151923`) Work & Worlds showcases, warm daylight paper (`#F5F3EE`) Writing monograph surface, and matte obsidian footer.
- Keep motion restrained and native-scroll-first; honor `prefers-reduced-motion` and keep essay pages readable with zero client JavaScript.
- Keep positioning grounded in real engineering work (`Caliber`, `Operator`, `Brain`, `Garden OS`) and authentic everyday interests — no spirituality, mysticism, or generic template fluff.
- Prefer static-first Astro patterns; only hydrate React islands when interaction actually requires it.

## Content Rules
- Portfolio metadata belongs in `src/config.ts` unless a stronger content-system move is explicitly requested.
- Blog posts must conform to the `posts` collection schema in `src/content.config.ts`.
- New static assets should go in `public/` unless they need Astro asset-pipeline behavior.

## Documentation Workflow
- Keep repo-local agent docs thin and aligned: `AGENTS.md` is canonical for repository policy, while agent-specific adapters should point back here.
- Update this file when repo structure, startup context, validation commands, or operating rules change.
- Update the linked Superpaper notes when the repo gains new architecture decisions, workflow constraints, or maintainer conventions.
