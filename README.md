# Shanaka Dilsara — Personal Developer Portfolio

Static personal developer portfolio built with **React 19**, **TypeScript**, **Vite**, **Tailwind CSS v4**, **GSAP (ScrollTrigger)**, **Lucide Icons**, and an optional lazy-loaded **Three.js / React Three Fiber** hero lattice.

## Architecture & Routes

- `/` — Homepage featuring sticky section navigation, Hero with SVG fallback + lazy-loaded 3D lattice, Selected Projects (`01`–`04`), About, interactive 7-category Skills explorer, Contact, and Footer.
- `/projects/aats` — Case Study `01`: **AATS** (`Completed · Production Ready`, desktop audit management application).
- `/projects/supply-management-system` — Case Study `02`: **Supply Management System** (`Completed`, full-stack inventory and logistics platform).
- `/projects/tradex` — Case Study `03`: **TradeX** (`Backend Complete · Frontend In Progress`, financial analytics and Monte Carlo simulation dashboard with explicit non-advisory disclosure).
- `/projects/vat-fuel-tax-invoice-generator` — Case Study `04`: **VAT Fuel Tax Invoice Generator** (`Completed`, offline-first PWA and client-side A4 PDF invoice tool).
- `*` — Client-side `NotFoundPage` recovery view (`404.html` generated on build).

### Source-of-Truth Documentation

- [docs/PORTFOLIO_BRIEF.md](docs/PORTFOLIO_BRIEF.md)
- [docs/DESIGN_SYSTEM.md](docs/DESIGN_SYSTEM.md)
- [docs/CONTENT_INVENTORY.md](docs/CONTENT_INVENTORY.md)
- [docs/ANIMATION_SPEC.md](docs/ANIMATION_SPEC.md)
- [docs/TECHNICAL_ARCHITECTURE.md](docs/TECHNICAL_ARCHITECTURE.md)
- [docs/QA_CHECKLIST.md](docs/QA_CHECKLIST.md)

## Local Development

```bash
npm install
npm run dev
```

## Build, Verification & Static SEO

```bash
npm run typecheck
npm run lint
npm run build
npm run preview
```

Running `npm run build` executes TypeScript verification, Vite production bundling (`three-vendor` and `gsap-vendor` split chunks), and [scripts/prerender-meta.mjs](scripts/prerender-meta.mjs) to emit:
- Route-specific static metadata HTML shells (`dist/projects/<slug>/index.html`)
- `dist/404.html` (`noindex` recovery shell)
- `dist/sitemap.xml` and `dist/robots.txt` (override canonical origin with `SITE_URL` if deploying to a custom domain)

## Vercel Deployment

Configured via [vercel.json](vercel.json) with SPA fallback rewrites (`/(.*) -> /index.html` after static assets) and baseline security headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`).

## Pending Owner Content Checklist

The portfolio strictly avoids invented assets or credentials. Add real items whenever ready:
1. Genuine application screenshots for Projects `01`–`04` (`public/images/...`).
2. Verified professional email address (`mailto:`), GitHub, LinkedIn, and creator profile URLs (`src/data/social-links.ts`).
3. Optional public GitHub repository URLs and live demo URLs (`src/data/projects/*.ts`).
4. Real CV PDF (`public/resume/...`) if offering a CV download in the Hero.
5. Custom domain configuration (`SITE_URL` environment variable + Vercel domain settings).
