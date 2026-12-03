# Metaversus

A modern metaverse landing page built with **Astro**, **TypeScript**, and **Tailwind CSS v4**, structured with a clean **MVVM + SOLID** architecture and compositor-friendly scroll-reveal animations.

![Metaversus Image](https://github.com/nuhptr/metaverse-landing-page/assets/50306963/72524a54-a86b-474c-a837-ac4470e0915d)

## Tech Stack

- **Framework**: [Astro 7](https://astro.build/)
- **State Management**: [Nanostores](https://github.com/nanostores/nanostores)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) (`@tailwindcss/vite`, modularized under `src/styles/`)
- **Language**: TypeScript (`strict` mode)
- **Formatting**: Prettier (`prettier-plugin-astro`, `prettier-plugin-tailwindcss`)
- **Runtime**: Node.js `>= 24.0.0`

## Architecture (MVVM + SOLID)

```text
src/
├── models/       # Immutable domain interfaces & concrete datasets
├── viewmodels/   # ViewModel classes, factories, reactive store & reveal controller
├── views/
│   ├── layouts/     # Base HTML shell & SEO metadata
│   ├── components/  # Reusable UI primitives (ui/) & presentational components
│   └── sections/    # Domain page sections composed from components
├── styles/       # Split Tailwind CSS v4 stylesheets (global, theme, reset, layout, gradients, motion)
└── pages/        # Thin composition root wiring ViewModels to Views
```

## Getting Started

```bash
bun install
bun run dev
```

### Available Scripts

| Command                | Description                              |
| ---------------------- | ---------------------------------------- |
| `bun run dev`          | Start local Astro dev server             |
| `bun run build`        | Build production static bundle to `dist` |
| `bun run preview`      | Preview production build locally         |
| `bun run check`        | Run Astro & TypeScript diagnostics       |
| `bun run format`       | Format codebase with Prettier            |
| `bun run format:check` | Verify Prettier formatting               |
