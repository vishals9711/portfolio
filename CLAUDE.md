# CLAUDE.md

Read `/Users/vishal/Projects/products/portfolio/AGENTS.md` first. It is the canonical repository contract.

## Quick Context
- **Stack:** Astro 6 Static (`output: "static"`), Tailwind CSS v4 (`@tailwindcss/vite`), TypeScript, Biome, Node `22.x`, `pnpm@10.28.0`.
- **Design System:** `DESIGN.md` ("Studio & Worlds") synced from Stitch → `@theme` tokens in `src/styles/globals.css`.
- **Content:** `src/config.ts` (identity, Work, Worlds, About, Shelf) and `src/content/posts/` (Markdown essays).
- **Canonical Memory:** `/Users/vishal/Projects/systems/superpaper/superpaper/projects/portfolio_maintainer`.

## Validation
```bash
pnpm lint
pnpm build
```

## Rules
- Follow `AGENTS.md` for all architectural, privacy, attribution, and Superpaper sync policies.
- Keep pages static-first with native scrolling and zero client JS on essay pages.
- Never commit `.vercel/` or `dist/`.
