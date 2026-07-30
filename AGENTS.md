# AGENTS.md — modesto-eventos

## Stack

- **Next.js 16** (App Router), **React 19**, **TypeScript 5**, **Tailwind CSS v4**
- Package manager: **pnpm** (lockfile: `pnpm-lock.yaml`)

## Commands

| Command | What it does |
|---|---|
| `pnpm dev` | Start dev server at `http://localhost:3000` |
| `pnpm build` | Production build |
| `pnpm start` | Start production server |
| `pnpm lint` | ESLint (flat config) |

## Conventions & quirks

- **Path alias**: `@/*` maps to repo root (e.g. `import Foo from "@/app/foo"`).
- **Tailwind v4**: uses `@import "tailwindcss"` and `@theme inline` — no `@tailwind` directives, no `tailwind.config.ts`.
- **ESLint**: flat config (`eslint.config.mjs`) — presets from `eslint-config-next/core-web-vitals` + `eslint-config-next/typescript`.
- **Geist font** loaded via `next/font/google` in `app/layout.tsx` as CSS variables `--font-geist-sans` / `--font-geist-mono`.

## Gaps (not yet configured)

- No test framework
- No formatter (Prettier / Biome)
- No CI workflow
- No env files (`.env*` is gitignored)
