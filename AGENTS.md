# Portfolio Maintainer Agent Guide

## Purpose
This repository (`/Users/vishal/Projects/products/portfolio`) is the implementation repo for Vishal Ramanand Sharma's public portfolio and personal web surface (`v2.0.0`).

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

## Stack & Toolchain
- **Framework:** Astro 6 (`output: "static"`), pure static HTML/CSS with zero client framework runtime.
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite` + `@tailwindcss/typography`) with `@theme` tokens synced from `DESIGN.md` ("Studio & Worlds").
- **Lint & Format:** Biome (`pnpm lint`, `pnpm lint:fix`, `pnpm format`).
- **Runtime:** Node `22.x` (`.nvmrc` = `22.12.0`), `pnpm@10.28.0` (`packageManager` pinned in `package.json`).
- **Deployment:** Vercel static builds (never commit `.vercel/` or `dist/`).

## Repo Structure
- `src/pages/`: Astro 6 static routes for Home (`/`), Work (`/work`, `/work/[slug]`), Writing (`/writing`, `/writing/[id]`), and About (`/about`), plus static redirects from legacy `/blog`, `/blog/test`, and `/blog/test-2`.
- `src/components/layout/`: `SiteHeader.astro` (floating capsule nav, hairline orbital dial, live NYC clock) and `SiteFooter.astro`.
- `src/components/work/`: `WorkSpecimenVisual.astro` (specimen UI/diagram previews for featured systems).
- `src/layouts/Layout.astro`: shared page shell with native browser scrolling (no Lenis) and lightweight `IntersectionObserver` scroll reveals.
- `src/config.ts`: grounded portfolio identity, nav, social links, featured Work (`Caliber`, `minion`, `Brain`, `Garden OS`), prior research (`YouDescribeX`, `DevLens`, `Interface Research`), Beyond the Terminal Worlds, About bio, and Things I Return To shelf.
- `src/content/posts/` + `src/content.config.ts`: static Markdown essay collection and schema (`readingTime` via `remark-reading-time.mjs`).
- `src/styles/globals.css`: Tailwind CSS v4 `@theme` tokens, dual-temperature obsidian hero lighting, specimen plates, marquee keyframes, and essay monograph typography.
- `DESIGN.md`: canonical design system synced from Stitch.
- `public/`: minimal static assets (`favicon.svg`, `logo.webp`).

## Repo <-> Superpaper Contract
- Implementation truth lives in this repo.
- Planning, maintainer decisions, project memory, and session history live in Superpaper.
- If repo behavior, structure, or workflow changes materially, update the linked Superpaper notes in the same session.
- If repo code and Superpaper docs diverge, flag the conflict and prefer bringing docs back into sync rather than silently drifting.

## Execution Policy
- Default to documentation, code, and config edits.
- Run only the smallest validation needed for the requested change.
- Avoid long-running dev servers unless the user explicitly asks for them.
- Do not add heavy client runtimes (React, Three.js, Lenis, Remotion) unless a feature explicitly justifies the bundle cost.

## Validation Policy
- Prefer repo-native validation:
  - `pnpm lint`
  - `pnpm build`
- For docs-only changes, verify path correctness, command correctness, and cross-file consistency instead of running the app.
- If validation is skipped, record that explicitly in the handoff.

## Frontend Direction
- Preserve the **Astro 6 Static + Tailwind CSS v4** architecture (`output: "static"`).
- Follow `DESIGN.md` ("Studio & Worlds"): dual-temperature obsidian hero (`#0A0A0C`) with fine film grain, dark slate (`#0F1219` / `#151923`) Work & Worlds showcases, warm daylight paper (`#F5F3EE`) Writing monograph surface, and matte obsidian footer.
- Keep motion restrained and native-scroll-first; honor `prefers-reduced-motion` and keep essay pages readable with zero client JavaScript.
- Keep positioning grounded in real engineering work (`Caliber`, `minion`, `Brain`, `Garden OS`) and authentic everyday interests — no spirituality, mysticism, gear/brand name-dropping, or generic template fluff.

## Content, Attribution & Privacy Rules
- Portfolio metadata belongs in `src/config.ts`; essays live in `src/content/posts/` conforming to `src/content.config.ts`.
- Never expose exact GPS coordinates, internal employer metrics/secrets, private filesystem paths, or personal records; use `NEW YORK` + fixed `America/New_York` time only.
- Preserve explicit attribution for upstream open-source work (e.g., Superpaper by Darshil Dhameliya).
- New static assets go in `public/` only when actively referenced; strip EXIF/location metadata from any photos before adding them.

## Documentation Workflow
- Keep repo-local agent docs thin and aligned: `AGENTS.md` is canonical for repository policy; `GEMINI.md`, `CLAUDE.md`, and `.cursorrules` point back here.
- Update this file and the linked Superpaper notes in the same session when repo structure, stack, validation commands, or operating rules change.
