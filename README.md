# Nuxt 4 Template

A production-ready Nuxt 4 starter template with batteries included.

## Features

- **Nuxt 4** with Vue 3.5+
- **Tailwind CSS v4** with dark mode support
- **Pinia** for state management
- **i18n** with English & German locales
- **TypeScript** strict mode
- **ESLint + Prettier** pre-configured
- **Docker** ready (Dockerfile + docker-compose)
- **GitHub Actions CI** (build, lint, format, type-check, security audit, semantic PR titles)
- **Nuxt Image**, **Nuxt Icon**, **VueUse**, **Typed Router**, **Sitemap**

## Quick Start

```bash
# Use correct Node version
nvm use

# Install dependencies
npm ci

# Start dev server
npm run dev
```

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |
| `npm run lint:fix` | Fix ESLint issues |
| `npm run format` | Check formatting |
| `npm run format:fix` | Fix formatting |
| `npm run types:check` | TypeScript type check |

## Project Structure

```
├── .github/            # CI workflows & composite actions
├── app/                # SPA loading template
├── assets/             # Tailwind CSS & global styles
├── components/         # Vue components (auto-imported)
├── composables/        # Vue composables (auto-imported)
├── data/               # Static data files
├── i18n/locales/       # Translation files (en, de)
├── layouts/            # Layout components
├── pages/              # File-based routing
├── public/             # Static assets
├── stores/             # Pinia stores
├── types/              # TypeScript type definitions
├── Dockerfile          # Production Docker image
├── docker-compose.yml  # Docker Compose config
├── nuxt.config.ts      # Nuxt configuration
└── tailwind.config.ts  # Tailwind configuration
```

## Docker

```bash
docker compose up --build
```

Runs on port **8451** by default (mapped to 3000 inside container).

## Customization

1. Update `name` in `package.json`
2. Update `site.url` in `nuxt.config.ts` (or set `SITE_URL` env var)
3. Update locale files in `i18n/locales/`
4. Add your components to `components/`
5. Add your pages to `pages/`

## Requirements

- Node.js 22 (see `.nvmrc`)
- npm
