# TECHNICAL ARCHITECTURE — Shanaka Dilsara Portfolio

> **Architecture Goal:** Static, modular, data-driven React + TypeScript + Vite SPA with clean separation between domain data, animation choreography, UI components, and lazy-loaded 3D visual boundaries.

---

## 1. Technology Stack

| Layer | Choice | Justification |
|---|---|---|
| Framework | **React 19 + TypeScript (strict)** | Component composition, native `<title>`/`<meta>` hoisting, strict schema validation |
| Build Tool | **Vite** | Fast HMR, ESM tree-shaking, manual chunk splitting |
| Styling | **Tailwind CSS v4 (`@tailwindcss/vite`)** | CSS-first `@theme` token integration with zero runtime CSS overhead |
| Routing | **React Router v7 (`createBrowserRouter`)** | Clean URLs (`/`, `/projects/:slug`), lazy route chunks, explicit scroll coordination |
| Animation | **GSAP + ScrollTrigger + `@gsap/react`** | `useGSAP` context cleanup, `gsap.matchMedia()` for reduced-motion & responsive rules |
| Icons | **Lucide React (`lucide-react`)** | Crisp, uniform vector UI icons with tree-shaking |
| 3D (Optional) | **Three.js + `@react-three/fiber` v9** | Lazy-loaded hero atmospheric lattice only; React 19 compatible; full SVG/CSS fallback |

**Explicit Exclusions:** No backend server, no database, no authentication system, no `react-helmet-async` (avoid React 19 peer friction), no redundant animation libraries alongside GSAP.

---

## 2. Routing & Static SEO Architecture

### Routes (Phased Delivery)
- **Homepage Prototype Phase:**
  - `/` → `HomePage` (Hero, Selected Projects `01`–`04`, About, Technical Skills, Contact, Footer)
  - `*` → `NotFoundPage` / clean redirect or recovery view back to `/`
- **Case Study Phase (Implemented after Homepage owner approval):**
  - `/projects/:slug` → `ProjectDetailPage` (reusable case-study view resolved via `getProjectBySlug(slug)`)

### Scroll Restoration & ScrollTrigger Coordination
1. Disable implicit native scroll restoration on route transitions and manage scroll via `useScrollRestoration` in the root layout.
2. Navigating to `/projects/:slug` resets scroll to `(0, 0)` before ScrollTriggers mount.
3. Navigating back to `/` from a case study supports hash/section targeting (`/#projects`) and triggers `ScrollTrigger.refresh()` after `document.fonts.ready` and image dimension load events so trigger bounds remain accurate.

### Static SEO & OpenGraph Strategy (Vite SPA)
Client-side `<title>` updates do not execute for social link scrapers (LinkedIn, X, Discord). To ensure clean static SEO without SSR:
- **Runtime:** Update document metadata cleanly per route via React 19 metadata tags.
- **Post-build static metadata script (`scripts/prerender-meta.mjs`):** Executed via Node 24 native TypeScript support (`node scripts/prerender-meta.mjs` against `src/data/projects/` or an emitted JSON manifest) after `vite build` to generate:
  - Route-specific HTML shells (`dist/projects/<slug>/index.html`) with per-project `<title>`, `<meta name="description">`, `og:title`, `og:description`, `og:image` (using `public/og-default.png` or project cover), and `<link rel="canonical">` (when domain is configured).
  - `dist/sitemap.xml` and `dist/robots.txt`.
  - `dist/404.html` fallback for static hosts.

---

## 3. Directory Structure & Dependency Boundaries

Enforce a strict unidirectional dependency flow:
`styles/` & `types/` → `data/` → `lib/` & `hooks/` → `animations/` → `components/` → `sections/` → `pages/` → `app/`

```text
public/
  favicon.svg
  og-default.png
  images/                    # Optimized AVIF/WebP project screenshots & diagrams
  resume/                    # Real CV PDF (only when provided by owner)
scripts/
  prerender-meta.mjs         # Build-time static OG, sitemap, robots.txt generator
src/
  main.tsx
  app/
    App.tsx
    routes.tsx
  styles/
    tokens.css               # Primitive, semantic, and component design tokens
    globals.css              # Tailwind v4 @import, @theme mapping, base & reduced-motion rules
  types/
    portfolio.ts             # Project, CaseStudySections, SkillCategory, SocialLink types
  data/                      # Pure framework-agnostic TypeScript (NO React/JSX/GSAP imports)
    profile.ts               # Owner identity, tagline, intro, about philosophy
    projects/
      index.ts               # Ordered project registry + getProjectBySlug + adjacency helpers
      aats.ts
      supply-management-system.ts
      tradex.ts
      vat-fuel-tax-invoice-generator.ts
    skills.ts                # 7 exact skill categories + project cross-references
    social-links.ts          # Contact & social link slots (nullable/unconfigured safe)
  lib/
    cn.ts
    webgl.ts                 # WebGL availability & context checks
    seo.ts                   # Canonical & JSON-LD metadata builders
  hooks/
    useIntersectionMount.ts  # Defers offscreen/heavy mounts
    useReducedMotion.ts      # Reactive prefers-reduced-motion hook
    useScrollSpy.ts          # Active navbar section indicator
    useScrollRestoration.ts  # Route scroll reset + ScrollTrigger sync
  animations/
    gsap-config.ts           # Single place calling gsap.registerPlugin(ScrollTrigger, useGSAP)
    hero-animations.ts       # Coordinated Hero entrance + pointer quickTo
    scroll-animations.ts     # Section reveals, bounded parallax, case-study TOC sync
  components/
    layout/                  # Navbar, MobileDrawer, Footer, Container, SkipLink (includes active section indicator)
    shared/                  # StatusBadge, TechTag, ActionButton, ResponsiveImage, DiagramFrame, SectionHeader
    three/                   # Strictly isolated lazy WebGL boundary (NEVER re-exported in barrels)
      HeroSceneCanvas.tsx    # Suspense + CanvasErrorBoundary + WebGL/reduced-motion gate
      HeroScene.tsx          # Lightweight R3F wireframe lattice (lazy chunk)
      HeroFallback.tsx       # Immediate SVG/CSS atmospheric fallback
    case-study/              # CaseStudyRenderer + section blocks + StickyTOC
  sections/
    HeroSection.tsx
    ProjectsSection.tsx      # Renders varied layouts driven by project.homeLayout
    AboutSection.tsx
    SkillsSection.tsx          # Interactive category tabs + project cross-links (no % bars)
    ContactSection.tsx
  pages/
    HomePage.tsx
    ProjectDetailPage.tsx
    NotFoundPage.tsx
```

---

## 4. Typed Data Architecture (`src/types/portfolio.ts`)

### Project & Partial-Completion Modeling
Status is modeled explicitly so multi-stage projects like **TradeX** (`Backend Completed` + `Frontend In Progress`) never blur into "Completed":

- `ProjectStatusKey`: `'completed' | 'production-ready' | 'backend-completed' | 'frontend-in-progress'`
- `ProjectStatus`:
  - `label`: Display string (e.g., `"Completed — Production Ready"`, `"Backend Complete · Frontend In Progress"`)
  - `badges`: Array of `ProjectStatusKey`
  - `breakdown?`: Optional array of `{ area: string; state: 'completed' | 'in-progress'; summary: string }`
- `Project`:
  - `slug`, `projectNumber` (`"01"`, `"02"`, `"03"`, `"04"`), `name`, `category`, `shortDescription`
  - `homeLayout`: `'flagship-split' | 'editorial-feature' | 'architectural-panel' | 'utility-spotlight'`
  - `status`: `ProjectStatus`
  - `technologies`: `string[]`
  - `coverImage?`: `MediaAsset` (optional until real screenshots arrive; when omitted, showcases render a clearly labeled `"Architectural Concept Visual — Screenshot Pending"` schematic—never fabricated UI screenshots)
  - `screenshots`: `MediaAsset[]`
  - `links`: `{ repositoryUrl?: string; liveDemoUrl?: string; repositoryNote?: string; liveDemoNote?: string }`
  - `caseStudy`: Optional structured blocks for the 11 supported sections (`overview`, `motivation`, `objectives`, `technicalArchitecture`, `technologyStack`, `coreImplementation`, `engineeringChallenges`, `solutionsAndDecisions`, `mediaAndDiagrams`, `outcomesAndLessons`, `links` + optional `disclaimers` for TradeX non-advisory note / VAT regulatory scope note).

`CaseStudyRenderer` iterates over an ordered section registry and renders **only** sections populated for that project, automatically constructing the sticky Table of Contents from present sections.

---

## 5. Performance & Hardware Strategy (GTX 1650 4GB + 16GB RAM)

1. **Manual Chunk Splitting (`vite.config.ts`):** Isolate `three` + `@react-three/fiber` into a lazy async chunk so case-study routes and non-WebGL browsers never download WebGL code.
2. **WebGL Discipline:**
   - Cap `<Canvas dpr={[1, 1.5]}>` to reduce fragment fill-rate load by 44–75% on high-DPI screens.
   - Keep scene geometry minimal (`< 1,500` vertices, no dynamic shadows, no bloom/post-processing composer).
   - Pause rendering via `IntersectionObserver` when scrolled past the Hero and disable entirely on `< 768px` or `prefers-reduced-motion: reduce`.
   - Dispose geometries/materials on unmount and handle `webglcontextlost` cleanly by swapping to `HeroFallback`.
3. **Media Optimization:** Serve AVIF/WebP with explicit `width` and `height` + CSS `aspect-ratio` to lock layout geometry (`CLS = 0`). Use `loading="lazy" decoding="async"` below the fold.
4. **Type & Data Integrity:** Enable `strict: true` and `noUncheckedIndexedAccess: true` in `tsconfig.json`. Enforce unique project slugs and valid skill-to-project cross-references at build/test time.
