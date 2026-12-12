# ANIMATION SPECIFICATION — Shanaka Dilsara Portfolio

> **Engine:** GSAP (`gsap`) + `ScrollTrigger` + `@gsap/react` (`useGSAP`).  
> **Philosophy:** Motion serves hierarchy, spatial continuity, and interactive feedback—never distraction, scroll hijacking, or layout shift.

---

## 1. Core Architectural Rules

1. **Lifecycle & Cleanup:** Every component using GSAP must wrap animations inside `useGSAP(() => { ... }, { scope: containerRef })` so `gsap.Context` automatically reverts all tweens, timelines, and `ScrollTrigger` instances on unmount or route transition.
2. **Plugin Registration:** Register `ScrollTrigger` and `useGSAP` once in `src/animations/gsap-config.ts`.
3. **Reduced Motion (`prefers-reduced-motion`):** Wrap scroll and entrance sequences in `gsap.matchMedia()`. When `(prefers-reduced-motion: reduce)` matches, skip movement/staggered timelines and ensure elements remain immediately visible at `opacity: 1, transform: none`.
4. **GPU-Composited Properties Only:** Animate only `transform` (`x`, `y`, `scale`, `rotate`) and `opacity` (or SVG `strokeDashoffset`). Never animate `width`, `height`, `top`, `left`, or `margin` to guarantee zero layout thrashing and CLS = 0.
5. **No Invisible Content Trap:** Do not pre-hide elements in CSS at `opacity: 0`. Use `gsap.from(...)` inside `useGSAP` + `gsap.matchMedia()` so if JS is delayed or reduced motion is active, all content remains visible immediately.
6. **StrictMode & ScrollTrigger Sync:** `useGSAP({ scope })` safely handles React 19 StrictMode double-mounts; run `ScrollTrigger.refresh()` after `document.fonts.ready` and image dimension loads.
7. **Mobile & Mid-Tier GPU Budget (GTX 1650 4GB):** Disable scrubbed parallax and optional WebGL rendering on `< 768px` viewports and pause off-screen.

---

## 2. Hero Entrance Sequence (`src/animations/hero-animations.ts`)

**Trigger:** Immediate mount on `/` (only when `prefers-reduced-motion: no-preference`).  
**Duration:** ~`0.95s` total orchestrated timeline (fast enough to never block reading).

| Step | Target | Properties | Timing | Ease |
|---|---|---|---|---|
| 1 | Navigation subtle hairline | `scaleX: 0 → 1` on bottom border rule (nav landmark stays immediately visible at `opacity: 1`) | `0.00s`, `dur: 0.45s` | `power3.out` |
| 2 | Descriptor / Identity line | `opacity: 0 → 1`, `y: 14 → 0` | `0.10s`, `dur: 0.50s` | `power3.out` |
| 3 | Headline (`I Build Things That Matter.`) | Staggered line/word reveal (`y: 22 → 0`, `opacity: 0 → 1`) | `0.18s`, `stagger: 0.08s`, `dur: 0.65s` | `power3.out` |
| 4 | Supporting text + CTAs | `opacity: 0 → 1`, `y: 16 → 0` | `0.38s`, `dur: 0.55s` | `power2.out` |
| 5 | Hero visual / Atmospheric lattice | `opacity: 0 → 1`, `scale: 0.96 → 1` | `0.30s`, `dur: 0.80s` | `power2.out` |

**Pointer Interaction (Desktop only, `pointer: fine`):**
- Subtle, damped parallax shift (`±8px` max) on the hero atmospheric backdrop/visual via `gsap.quickTo` for `60fps` performance without React re-renders.

---

## 3. Scroll-Triggered Choreography (`src/animations/scroll-animations.ts`)

| Section / Element | Animation | ScrollTrigger Config | Notes |
|---|---|---|---|
| **Section Headers** | `opacity: 0 → 1`, `y: 14 → 0` (`0.45s`, `power2.out`) | `start: "top 86%"`, `once: true` | `once: true` keeps reading smooth on scroll-back |
| **Project Showcase Blocks** | Container reveal (`y: 18 → 0`, `opacity: 0 → 1`) + subtle inner image scale (`1.04 → 1.0`, `0.7s`) | `start: "top 82%"`, `once: true` | Distinct pacing per showcase block; avoids identical card cascade |
| **Project Media Parallax (Desktop)** | Gentle `yPercent: -4` to `4` on media frame wrapper (`overflow-hidden`) | `scrub: 0.6`, `start: "top bottom"`, `end: "bottom top"` | Disabled on `< 768px` and `reduced-motion` |
| **About & Philosophy Grid** | Staggered column reveal (`stagger: 0.1s`, `y: 14 → 0`) | `start: "top 84%"`, `once: true` | Max 4 staggered groups |
| **Skill Category Panels** | Subtle fade-up (`y: 12 → 0`, `stagger: 0.06s`) | `start: "top 85%"`, `once: true` | Category tab switching uses crisp CSS/GSAP height-safe crossfade (`0.22s`) |
| **Case Study Sections** | Progressive section reveal + sticky TOC active-section highlight | `start: "top 85%"` / `start: "top 35%"` | Syncs active TOC item smoothly |

---

## 4. Micro-Interactions & Route Transitions

- **Buttons & Links:** CSS hardware-accelerated transitions (`180ms–240ms cubic-bezier(0.2, 0, 0, 1)`) for subtle border illumination, icon nudge (`translateX(3px)`), and active press scale (`scale(0.98)`).
- **Project Hover States:** Controlled image zoom (`scale(1.03)`, `500ms`) inside `overflow-hidden` frame + border accent shift (`rgba(79, 139, 255, 0.4)`).
- **Mobile Navigation Drawer:** Smooth slide/fade reveal (`0.28s power3.out`) with focus trap and `Escape` dismissal.
- **Route Change ScrollTrigger Refresh:** On navigation between `/` and `/projects/:slug`, scroll position resets (or restores anchor), and `ScrollTrigger.refresh()` runs after layout/image dimensions settle.

---

## 5. Optional 3D Visual Element Budget

- **Implementation:** Immediate SVG/CSS architectural lattice fallback (`HeroFallback`) rendered on first paint, with optional lazy-loaded Three.js / React Three Fiber lightweight wireframe lattice (`< 1,500` vertices, no post-processing bloom) enhanced only on capable desktop viewports (`>= 768px`, WebGL available, `prefers-reduced-motion: no-preference`).
- **Guardrails:**
  - Rendered inside `React.Suspense` + WebGL `ErrorBoundary` so failure or mobile constraints never block content.
  - `dpr` capped at `[1, 1.5]` to protect GTX 1650 4GB VRAM and battery life.
  - Frameloop paused (`IntersectionObserver`) whenever hero scrolls out of the viewport.
  - WebGL and scroll parallax are strictly optional progressive enhancements—never functional dependencies.
