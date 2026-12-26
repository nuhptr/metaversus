# Metaversus

A modern metaverse landing page built with **Astro 7**, **TypeScript 6**, and **Tailwind CSS v4**, engineered with a clean **MVP (Model–View–Presenter) + SOLID** architecture, compositor-friendly scroll-reveal animations, and OWASP security hardening.

![Metaversus Preview](https://github.com/nuhptr/metaverse-landing-page/assets/50306963/72524a54-a86b-474c-a837-ac4470e0915d)

## Tech Stack

- **Framework**: [Astro 7.5](https://astro.build/)
- **State Management**: [Nanostores](https://github.com/nanostores/nanostores)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) (`@tailwindcss/vite`, modularized under `src/styles/`)
- **Language**: TypeScript 6 (`strict` mode)
- **Environment Validation**: [Varlock](https://varlock.dev/) (`.env.schema`)
- **Formatting**: Prettier (`prettier-plugin-astro`, `prettier-plugin-tailwindcss`)
- **Runtime**: Node.js `>= 26.0.0` (managed with Bun)

## Architecture (MVP + SOLID)

```text
src/
├── models/       # Pure immutable domain interfaces & repository port contracts
├── data/         # Concrete datasets & StaticMetaversusRepository adapter
├── presenters/   # Landing, Explore, and Scroll-Reveal Presenters (DIP)
├── views/
│   ├── layouts/     # Base HTML shell & SEO metadata
│   ├── components/  # Reusable UI primitives (ui/) & passive components
│   └── sections/    # Domain page sections composed from components
├── styles/       # Split Tailwind CSS v4 stylesheets (global, theme, reset, layout, gradients, motion)
└── pages/        # Thin composition root wiring Repository → Presenter → Views
```

## Getting Started

```bash
bun install
bun run dev
```

### Available Scripts

| Command                  | Description                              |
| ------------------------ | ---------------------------------------- |
| `bun run dev`            | Start local Astro dev server             |
| `bun run build`          | Build production static bundle to `dist` |
| `bun run preview`        | Preview production build locally         |
| `bun run check`          | Run Astro & TypeScript diagnostics       |
| `bun run format`         | Format codebase with Prettier            |
| `bun run format:check`   | Verify Prettier formatting               |
| `bun run security:audit` | Audit dependencies with `bun audit`      |
