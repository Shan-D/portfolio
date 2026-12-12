# AGENTS.md — Shanaka Dilsara Personal Developer Portfolio

## Project Overview
Personal developer portfolio for **Shanaka Dilsara** (`"I Build Things That Matter."`).
Static React + Vite + TypeScript + Tailwind CSS v4 + GSAP (ScrollTrigger) + optional lazy-loaded Three.js/R3F web application.

## Source-of-Truth Documentation
Read these before modifying design, copy, animations, or architecture:
- `docs/PORTFOLIO_BRIEF.md` — Identity, tone, project definitions, status rules, strict anti-fabrication rules.
- `docs/DESIGN_SYSTEM.md` — Dark architectural editorial tokens, typography (`Sora`, `IBM Plex Sans`, `JetBrains Mono`), spacing, and WCAG contrast.
- `docs/CONTENT_INVENTORY.md` — Verified copy, 7 skill categories, 4 projects (`01`, `02`, `03`, `04`), and missing-content checklist.
- `docs/ANIMATION_SPEC.md` — GSAP `useGSAP` + `ScrollTrigger` + `gsap.matchMedia()` choreography and 3D performance guardrails.
- `docs/TECHNICAL_ARCHITECTURE.md` — Module boundaries, typed schemas, static SEO metadata generation, and GTX 1650 performance budget.
- `docs/QA_CHECKLIST.md` — Build, accessibility, responsive viewport (`1440`, `1280`, `768`, `390`, `320`), and runtime verification gates.

## Non-Negotiable Integrity Rules
1. **No NEXORA branding** anywhere in the repository.
2. **Do not invent facts:** Never fabricate employment history, degrees, client names, user metrics, benchmarks, certifications, emails, URLs, or fake contact form submissions.
3. **Accurate project statuses:**
   - `AATS` (`01`): Displays both `Completed` and `Production Ready` (not a prototype).
   - `Supply Management System` (`02`): `Completed`.
   - `TradeX` (`03`): `Backend Complete · Frontend In Progress` (must visibly show WIP frontend; no investment advice/guaranteed prediction claims).
   - `VAT Fuel Tax Invoice Generator` (`04`): `Completed` (no unsupported claims of official government certification).
4. **No skill percentages:** Never render arbitrary proficiency bars or percentage ratings.

## Architecture & Engineering Conventions
- **Module Boundaries:** `src/data/` must remain pure TypeScript (no React, JSX, Lucide, or GSAP imports). Never re-export `components/three/` through barrel files.
- **GSAP Lifecycle:** Register plugins once in `src/animations/gsap-config.ts`. Use `useGSAP` with `{ scope }` and `gsap.matchMedia()` so `prefers-reduced-motion` is always respected and ScrollTriggers revert cleanly on unmount.
- **3D Guardrails:** Lazy-load R3F/Three.js behind `IntersectionObserver`, `Suspense`, and `ErrorBoundary` with `dpr={[1, 1.5]}` and an immediate SVG/CSS fallback (`HeroFallback`). Pause when off-screen.
- **Accessibility:** WCAG 2.2 AA (`>= 4.5:1` text contrast, visible `:focus-visible`, `44x44px` mobile targets, single `<h1>` per route).

## Verification Requirements
Before reporting work complete:
- Run `npm run typecheck`, `npm run lint`, and `npm run build`.
- Inspect the live rendered site in Playwright / Chrome DevTools across `1440px`, `1280px`, `768px`, `390px`, and `320px` (plus `prefers-reduced-motion: reduce`), checking console errors, overflow, broken images, and visual alignment.

## Agent Responsibilities & Permissions
- **Main Coordinator:** Owns planning, consistency across docs/code, integration, and owner communication.
- **`software-architect` (Read-Only):** Reviews architecture, schema boundaries, and technical trade-offs; remains read-only unless explicitly authorized.
- **`ui-ux-designer`:** Owns design tokens, visual hierarchy, responsive UI implementation, and mandatory live browser visual review.
- **`backend-engineer`:** Invoked *only* if a genuine backend/API requirement is later introduced (static portfolio needs none).
- **`qa-debugging-engineer`:** Executes build/type/lint gates, Playwright E2E/responsive checks, console/network audits, and regression verification.
- **`security-engineer` (Read-Only):** Audits dependencies, secrets, static headers/config, and external integration safety.

## Implementation Workflow & Approval Checkpoints
1. **Checkpoint 1 — Documentation & Plan Approval:** Complete and audit all 7 docs; obtain explicit owner approval before writing application code.
2. **Checkpoint 2 — Homepage Prototype & Review:** Scaffold Vite + React 19 + TypeScript + Tailwind v4 + pure `src/data/*` modules, build Homepage sections (Navigation, Hero, Selected Projects `01`–`04`, About, Technical Skills, Contact, Footer), verify in Playwright across all 5 viewports + `ui-ux-designer` screenshot audit, and obtain owner approval before case-study pages.
3. **Checkpoint 3 — Case Studies & Static SEO:** Implement `/projects/:slug` views, sticky TOC, and static SEO prerendering (`prerender-meta.mjs`).
4. **Checkpoint 4 — Final QA, Security & Sign-Off:** Complete `docs/QA_CHECKLIST.md` across all 5 viewports and reduced-motion mode before final delivery.
