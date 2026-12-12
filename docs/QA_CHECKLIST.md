# QA & VERIFICATION CHECKLIST — Shanaka Dilsara Portfolio

> All checks below must be executed against the built/running application before declaring completion. Never claim a pass without direct verification output.

---

## 1. Content & Accuracy Verification

- [ ] **No NEXORA branding** anywhere in source, metadata, comments, or assets.
- [ ] **Exact owner identity & copy:** `Shanaka Dilsara`, `"I Build Things That Matter."`, descriptor, concise Hero supporting line (no duplicate intro paragraph in Hero), and About intro match `docs/PORTFOLIO_BRIEF.md`.
- [ ] **Zero invented claims or fake screenshots:** No fabricated employment dates, degrees, client names, user counts, benchmarks, certifications, email addresses, social URLs, or fake application screenshots (pending screenshots use clearly labeled concept schematics).
- [ ] **Project Numbering & Status Accuracy (`01`–`04`):**
  - [ ] Project `01` (`AATS`) visibly displays both `Completed` and `Production Ready` (not a prototype).
  - [ ] Project `02` (`Supply Management System`) clearly presented as `Completed`.
  - [ ] Project `03` (`TradeX`) visibly displays `"Backend Complete · Frontend In Progress"`, distinguishes completed backend from unfinished frontend, and includes non-advisory context.
  - [ ] Project `04` (`VAT Fuel Tax Invoice Generator`) clearly presented as `Completed` without claiming official government certification or regulatory approval.
- [ ] **Skills Section:** Displays all 7 categories cleanly; **zero** percentage bars or arbitrary proficiency scores.
- [ ] **Contact & Links:** Functional `mailto:` / real links only, or clearly labeled unavailable/pending placeholders—no fake form submissions.
- [ ] **Footer:** Dynamic `new Date().getFullYear()` copyright year rendered cleanly.

---

## 2. Build, Type Safety & Static Quality

- [ ] `npm run typecheck` (`tsc --noEmit` with `strict: true`) passes with 0 errors.
- [ ] `npm run lint` passes with 0 errors.
- [ ] **Build & Chunk Discipline:** `npm run build` succeeds cleanly; chunk report confirms Three.js/R3F is isolated in an async lazy chunk (not in main entry bundle).
- [ ] **Runtime GPU & WebGL Budget:** Hero 3D lattice caps `dpr <= 1.5`, pauses when scrolled out of viewport, and runs smoothly without frame drops on GTX 1650 class hardware.
- [ ] **SEO Artifacts:** Generated `dist/` includes `sitemap.xml`, `robots.txt`, `404.html`, valid `og:image` asset, and per-project static metadata pages (`dist/projects/<slug>/index.html`).
- [ ] **Security & Dependency Hygiene:** Secret & dependency scan clean (no exposed keys/tokens, `npm audit` reviewed).

---

## 3. Responsive Layout & Visual Verification (Playwright / Chrome DevTools)

Test live rendered app across all 5 required viewports:
- [ ] **1440px** Desktop (`1440x900`) — full-page screenshot captured & visually reviewed.
- [ ] **1280px** Laptop (`1280x800`) — spacing, split layouts, and typography verified.
- [ ] **768px** Tablet (`768x1024`) — grid transitions and tablet nav verified.
- [ ] **390px** Mobile (`390x844`) — full-page screenshot captured & visually reviewed; touch targets `>= 44x44px`.
- [ ] **320px** Small Mobile (`320x568`) — zero text clipping, zero horizontal overflow (`document.documentElement.scrollWidth <= window.innerWidth`).

Visual & Runtime Checks:
- [ ] Zero browser console errors or uncaught page errors.
- [ ] Zero failed critical network requests (fonts, scripts, images, icons).
- [ ] No broken `<img>` elements (`naturalWidth > 0` for all loaded images).
- [ ] No overlapping elements, awkward line wraps, or animation-induced layout shifts (CLS < 0.1).

---

## 4. Accessibility (WCAG 2.2 AA) & Motion Verification

- [ ] Single `<h1>` per route; sequential heading levels (`h1` → `h2` → `h3`).
- [ ] Skip-to-content link works on first `Tab` press.
- [ ] Full keyboard navigation works across navbar, mobile drawer (`Escape` closes & restores focus), 7-category skills tablist (`ArrowLeft`/`ArrowRight`/`Home`/`End`, visible `:focus-visible`, explicit text labels), project controls, and case-study TOC (when implemented); active navigation items convey state via `aria-current`.
- [ ] Route transitions reset scroll/focus cleanly (moving focus to page `<main>` or `<h1>` on route navigation).
- [ ] High-contrast `:focus-visible` outlines visible on all interactive elements; sticky navbar does not obscure focused elements.
- [ ] **WCAG 2.2 AA Contrast:** All text/surface pairs verified `>= 4.5:1` (including muted metadata `#8D97AB` across `#07080C`, `#0E1118`, `#151924`, `#1C2230`) and UI/focus states `>= 3:1`.
- [ ] All decorative icons/SVGs marked `aria-hidden="true"`; icon-only buttons carry explicit `aria-label`.
- [ ] **Reduced Motion:** Emulating `prefers-reduced-motion: reduce` disables GSAP entrances/parallax and skips WebGL 3D rendering while keeping all content immediately visible at `opacity: 1`.
- [ ] **WebGL Fallback:** Blocking/disabling WebGL renders `HeroFallback` gracefully with zero crashes.

---

## 5. End-to-End Navigation & Links

- [ ] **Homepage Prototype Scope:** Smooth navigation across `#home`, `#projects`, `#about`, `#skills`, `#contact`, mobile menu toggle, and clearly labeled pending/next-phase case-study indicators (no broken 404 clicks).
- [ ] **Case Study Phase (Post-Homepage Approval):** Navigating `/` → `/projects/aats` → `/projects/supply-management-system` → `/projects/tradex` → `/projects/vat-fuel-tax-invoice-generator` → `/` works seamlessly with proper scroll reset and ScrollTrigger cleanup; unknown routes render 404 recovery cleanly.
- [ ] All external/internal links either resolve or are explicitly marked unavailable.
