# AGENTS.md — Metaversus

Guidance for AI coding agents and contributors working in this repository.

## Project Overview

- **Project**: `metaversus` (Metaversus Landing Page)
- **Stack**: Astro 7, TypeScript (strict), Tailwind CSS v4 (`@tailwindcss/vite`), Nanostores, Prettier
- **Node.js**: `>=24.0.0`

## Architecture (MVVM + SOLID)

Follow the 5-directory MVVM layout under `src/`:

1. `src/models/` — Immutable domain interfaces (`*.model.ts`) and datasets (`*.data.ts`). No UI or framework coupling.
2. `src/viewmodels/` — Presentation ViewModels (`*.viewmodel.ts`), reactive stores (`*.store.ts`), and DOM controllers (`*.controller.ts`). Depend on `IMetaversusModel` abstractions (DIP), not concrete data files.
3. `src/views/` — Astro layouts (`layouts/`), reusable UI primitives (`components/ui/`), domain components (`components/`), and page sections (`sections/`). Zero hardcoded domain arrays; pass narrow typed props (ISP).
4. `src/styles/` — Split Tailwind CSS v4 stylesheets directly under `src/styles/`:
   - `theme.css` (`@theme` design tokens)
   - `reset.css` (base rules & scrollbar helpers)
   - `layout.css` (`@utility` helpers)
   - `gradients.css` & `motion.css` (ambient gradients & compositor-friendly scroll reveals)
   - `global.css` (single entry point)
5. `src/pages/` — Thin composition roots wiring ViewModels to Views.

## Path Aliases

Configured in `tsconfig.json` (without deprecated `baseUrl`):

- `@models/*` → `./src/models/*`
- `@viewmodels/*` → `./src/viewmodels/*`
- `@views/*` → `./src/views/*`
- `@styles/*` → `./src/styles/*`

## Coding Standards

- **File Length Limit**: Keep every source file strictly under **120 lines**. Split cohesive modules before approaching the limit.
- **Documentation**: Document modules, interfaces, classes, factories, components, and helpers with JSDoc (`/** ... */`).
- **Motion & Performance**: Always enable scroll-reveal animations (reduced-motion gating disabled for this project), animate compositor properties (`opacity`, `transform`), set `fetchpriority="high"` on the Hero LCP image, and use `loading="lazy"` on below-the-fold images.
- **Package Manager**: Always use `bun` (`bun install`, `bun run`, `bunx`).
- **Formatting**: Run `bun run format` and `bun run check` before committing.

## Verification Commands

```bash
bun run format:check
bun run check
bun run build
```

## Git Workflow

- Default branch: `main`.
- Branch from `main` using kebab-case (`feature/<name>`, `fix/<name>`, `docs/<name>`, `chore/<name>`).
- Use Conventional Commits v1.0.0 (`feat:`, `fix:`, `docs:`, `refactor:`, `chore:`).
- Merge via Pull Request into `main`; do not auto-delete merged branches.
