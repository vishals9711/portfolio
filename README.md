# Vishal Ramanand Sharma — Portfolio

Personal website and writing surface built with **Astro 6 Static**, **Tailwind CSS v4**, **TypeScript**, and **Biome**, following the **Studio & Worlds** design system documented in [`DESIGN.md`](./DESIGN.md).

## Stack

- **Astro 6** (`output: "static"`) — pure static HTML/CSS output with zero client JS framework runtime
- **Tailwind CSS v4** (`@tailwindcss/vite` + `@tailwindcss/typography`) — CSS-first `@theme` tokens in `src/styles/globals.css`
- **Biome** — linting and formatting
- **Node 22.x** & **pnpm 10.28.0**

## Routes

- `/` — Dual-temperature obsidian hero, `✦` marquee, Selected Work (`Caliber`, `minion`, `Brain`, `Garden OS`), Beyond the Terminal Worlds, Writing monograph band, and footer
- `/work` & `/work/[slug]` — Static case studies and prior research archive
- `/writing` & `/writing/[id]` — Warm daylight paper (`#F5F3EE`) essay monograph (zero client JS)
- `/about` — Background, engineering principles, timeline, and *Things I Return To* shelf
- `/blog`, `/blog/test`, `/blog/test-2` — Static redirects to `/writing/*`

## Commands

```bash
pnpm install
pnpm dev       # local dev server (localhost:4321)
pnpm lint      # biome check .
pnpm lint:fix  # biome check --fix --unsafe .
pnpm build     # astro check && astro build -> dist/
pnpm preview   # preview static dist/ locally
```

## Agentic Development

See [`AGENTS.md`](./AGENTS.md) for the canonical repository contract, design direction, privacy/attribution rules, and Superpaper memory sync workflow. Thin adapters are maintained in [`GEMINI.md`](./GEMINI.md), [`CLAUDE.md`](./CLAUDE.md), and [`.cursorrules`](./.cursorrules).
