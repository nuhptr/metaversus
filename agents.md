# agents.md — Metaversus

Guidance for AI coding agents and contributors working in this repository.

## Project Overview

- **Project**: `metaversus` (Metaversus Landing Page)
- **Stack**: Astro 7.5, TypeScript 6 (strict), Tailwind CSS v4 (`@tailwindcss/vite`), Nanostores, Varlock, Prettier
- **Node.js**: `>=26.0.0`

## Architecture (MVP + SOLID)

Follow the 6-directory MVP layout under `src/`:

1. `src/models/` — Pure immutable domain interfaces (`*.model.ts`) and repository port contracts (`*.repository.ts`). No datasets or framework coupling.
2. `src/data/` — Concrete domain datasets (`*.data.ts`) and repository adapters (`StaticMetaversusRepository` implementing `IMetaversusRepository`).
3. `src/presenters/` — Presenters (`landing.presenter.ts`, `explore.presenter.ts`, `reveal.presenter.ts`) exposing view-ready slices, reactive state, and actions. Depend strictly on `IMetaversusRepository` (DIP).
4. `src/views/` — Passive Astro layouts (`layouts/`), reusable UI primitives (`components/ui/`), domain components (`components/`), and page sections (`sections/`). Zero hardcoded domain arrays; pass narrow typed props (ISP).
5. `src/styles/` — Modular Tailwind CSS v4 stylesheets (`global.css`, `theme.css`, `reset.css`, `layout.css`, `gradients.css`, `motion.css`).
6. `src/pages/` — Thin composition roots wiring repositories and Presenters into Views.

## Path Aliases

Configured in `tsconfig.json` (without deprecated `baseUrl`):

- `@data/*` → `./src/data/*`
- `@models/*` → `./src/models/*`
- `@presenters/*` → `./src/presenters/*`
- `@views/*` → `./src/views/*`
- `@styles/*` → `./src/styles/*`

## Coding Standards

- **File Length Limit**: Target `<= 100` lines per source file (strict ceiling `< 120` lines).
- **Naming**: Zero single-character or abbreviated variable/parameter names.
- **Documentation**: Document modules, interfaces, classes, factories, components, and helpers with `/** ... */` JSDoc comments.
- **Performance**: Hero LCP image uses `loading="eager" fetchpriority="high"`; below-the-fold images use `loading="lazy" decoding="async"`; below-the-fold sections (`InsightSection`, `FeedbackSection`, `Footer`) apply `section-defer` (`content-visibility: auto`).
- **Security**: Manage environment variables via Varlock (`.env.schema`), maintain OWASP headers in `vercel.json`, and keep AI crawler disallow rules in `public/robots.txt`.
- **Package Manager**: Always use `bun`.

## Verification Commands

```bash
bun run format:check
bun run check
bun run build
bun run security:audit
```

## Git Workflow

- Default branch: `main`.
- Branch from `main` using kebab-case (`feature/<name>`, `fix/<name>`, `docs/<name>`, `chore/<name>`).
- Use Conventional Commits v1.0.0 (`feat:`, `fix:`, `docs:`, `refactor:`, `perf:`, `chore:`).
- Merge via Pull Request into `main`; do not auto-delete merged branches.
