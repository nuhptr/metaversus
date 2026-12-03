# Metaversus

A modern metaverse landing page built with **Astro**, **TypeScript**, and **Tailwind CSS v4**, structured with a clean **MVVM + SOLID** architecture and compositor-friendly scroll-reveal animations.

![Metaversus Image](https://github.com/nuhptr/metaverse-landing-page/assets/50306963/72524a54-a86b-474c-a837-ac4470e0915d)

## Tech Stack

- **Framework**: [Astro 7](https://astro.build/)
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
├── styles/
│   ├── tokens/      # Tailwind v4 @theme design tokens
│   ├── base/        # Base document reset & scrollbar utilities
│   ├── utilities/   # Custom @utility layout & typography classes
│   └── effects/     # Ambient glow gradients & compositor motion rules
└── pages/        # Thin composition root wiring ViewModels to Views
```

## Getting Started

```bash
npm install
npm run dev
```

### Available Scripts

| Command                | Description                              |
| ---------------------- | ---------------------------------------- |
| `npm run dev`          | Start local Astro dev server             |
| `npm run build`        | Build production static bundle to `dist` |
| `npm run preview`      | Preview production build locally         |
| `npm run check`        | Run Astro & TypeScript diagnostics       |
| `npm run format`       | Format codebase with Prettier            |
| `npm run format:check` | Verify Prettier formatting               |
