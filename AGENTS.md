# AGENTS.md

## Codebase Overview

Bilingual (PT-BR / EN) developer portfolio for Tássio Magno built as a static single-page application focused on Full-Stack & Back-end internship opportunities. All content is typed and statically bundled from `src/data/` and `src/i18n/` with zero backend dependencies, accompanied by a Node-based regression test suite validating i18n parity, data/asset integrity, security headers, and scrollspy behavior.

**Stack**: React 19, TypeScript (strict), Vite 6, vanilla CSS with `:root` design tokens, `lucide-react`, `tsx` + `node:test`, Vercel deployment.
**Structure**: `src/components/` (page sections, navbar with scrollspy, brand SVG icons), `src/data/` (typed profile and project case studies), `src/i18n/` (PT-BR/EN translations and `localStorage` persistence), `src/utils/` (pure scrollspy math), `public/` (optimized WebP images and SEO files), and `tests/portfolio.test.ts`.

For detailed architecture, see [docs/CODEBASE_MAP.md](docs/CODEBASE_MAP.md).
