# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Stack

Single-page personal portfolio: React 19 + TypeScript + Vite, Tailwind CSS v4 (via `@tailwindcss/vite`, no `tailwind.config`), shadcn/ui (`radix-nova` style), `motion` for animations. No router, no backend, no test suite.

## Commands

```bash
npm run dev       # Vite dev server on :5173
npm run build     # tsc -b (type-check) + vite build
npm run lint      # eslint .
npm run preview   # serve the build on :4173
npx prettier --write <file>   # formatting (config in .prettierrc)
```

Docker workflow (from README):

```bash
docker compose run --rm npm   # npm install inside node:25-alpine
docker compose up app         # dev server with --host on :5173
docker compose down --remove-orphans
```

## Architecture

- **Layout split across two roots**: `src/main.tsx` renders the fixed chrome (`Sidebar`, `FloatingMenu`, `Profile`) alongside `<App />`; `src/App.tsx` renders only the scrolling content sections in order (`Hero`, `Stats`, `Projects`, `About`, `Services`, `Resume`).
- **Content is data-driven**: all text/content (nav links, social links, projects, education, experience, tools, services, stats, testimonials) lives in `src/constants/index.tsx`, typed by `src/types/index.tsx`. Edit content there, not in components. Section components map over these arrays and pass items to `*Card` components.
- **In-page navigation** uses anchor hashes: `navLinks` entries (`#hero`, `#projects`, …) must match section `id`s. `#testimonials` and `#contact` are referenced in `navLinks` but no section with those ids exists yet.
- **Animations**: sections use `motion.section` with `initial='hidden' whileInView='visible'` and the shared variants in `src/lib/animations.ts` (`staggerContainer(delay)`, `fadeUp`). Children use `variants={fadeUp}` to participate in the stagger.
- **UI primitives**: `src/components/ui/` holds shadcn-generated components (add new ones via the shadcn CLI per `components.json`); use `cn()` from `@/lib/utils` to merge classes. Theme tokens are CSS variables in `src/index.css`.
- **Static assets** are in `public/` and referenced by absolute path (e.g. `/images/tools/react.svg`).

## Conventions

- Import via the `@/` alias (→ `src/`).
- Named exports for components (`export const Hero = () => ...`).
- Files start with the `@copyright 2026 Marcos Barbalho / @license Apache-2.0` header comment; imports grouped under comments (`// Node Modules`, `// Components`, `// Constants`, …).
- Prettier: single quotes (incl. JSX), semicolons, 80 cols, one JSX attribute per line.
- TS is strict about unused locals/params and uses `verbatimModuleSyntax` — use `import type` for type-only imports.
