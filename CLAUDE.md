# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Single-page personal portfolio built with React 19 + TypeScript + Vite 8, styled with Tailwind CSS v4 and shadcn/ui. No router, no backend, no test suite.

## Commands

```bash
npm run dev       # Vite dev server on :5173
npm run build     # tsc -b (type-check) then vite build
npm run lint      # eslint .
npm run preview   # serve the production build on :4173
npx prettier --write .   # format (no npm script; config in .prettierrc)
```

The README's documented workflow is Docker-based (node:25-alpine, project dir mounted as a volume):

```bash
docker compose run --rm npm   # npm install inside the container
docker compose up app         # dev server with --host on :5173
docker compose down --remove-orphans
```

There are no tests; `npm run build` is the type-check gate.

## Architecture

- **Layout split across two roots**: `src/main.tsx` renders the fixed/side chrome (`Sidebar`, `FloatingMenu`, `Profile`) next to `<App />`, and `src/App.tsx` renders the scrolling content sections in order (`Hero`, `Stats`, `Projects`, `About`, `Services`, `Resume`, `Contact`).
- **Content is data-driven**: all text, links, projects, experience, tools, services and stats live in `src/constants/index.tsx` (typed by `src/types/index.tsx`) and are exported in a single `export { ... }` block at the bottom. To change portfolio content, edit constants rather than components; section components map over these arrays and pass items to `*Card` components. Image paths there are absolute public paths (e.g. `/images/tools/python.svg` → `public/images/tools/`).
- **Navigation is hash-anchor based**: `navLinks` hrefs (`#hero`, `#projects`, …) must match the `id` on each section component. Buttons that jump to a section use `<Button asChild><a href='#id'>`.
- **Contact form** (`ContactForm.tsx`) posts to Web3Forms from the browser; it needs `VITE_WEB3FORMS_ACCESS_KEY` (see `.env.example`, put it in `.env.local` / the host's env vars) and renders nothing while that is unset.
- **`testimonials` in constants is placeholder data** (not real reviews) — don't render it.
- **No entrance animations**: the owner wants all content visible immediately on load — don't add fade-in/scroll-reveal effects (the `motion` library was removed). Hover transitions via Tailwind are fine.
- **UI primitives**: `src/components/ui/` is shadcn-generated (style `radix-nova`, see `components.json`); add new ones via the shadcn CLI. Use `cn()` from `@/lib/utils` for conditional classes.
- **Theming**: Tailwind v4 is configured in CSS, not a JS config — theme tokens/CSS variables are in `src/index.css`.
- **Path alias**: `@/` → `src/` (set in `vite.config.ts` and tsconfig).

## Conventions

- Prettier: single quotes (including JSX), semicolons, 80 cols, one JSX attribute per line.
- Components are named exports (`export const Foo = () => ...`), with a `@copyright` / `@license Apache-2.0` header and imports grouped under comments (`// Node Modules`, `// Custom Modules`, `// Components`, `// Constants`).
- TS is strict about unused locals/params and uses `verbatimModuleSyntax` — use `import type` for type-only imports.
