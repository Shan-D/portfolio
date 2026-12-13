# DESIGN SYSTEM — Shanaka Dilsara Portfolio

> **Aesthetic Direction:** Monochrome Obsidian & Cool Ice-Platinum — neutral obsidian/graphite luminance layers, restrained ice-platinum metallic accents, hairline structural borders, crisp geometric-technical typography, and disciplined whitespace.

---

## 1. Design Principles

1. **Editorial Authority over Template Symmetry:** Break away from uniform SaaS card grids. Pair asymmetric hero framing and varied project showcase compositions with generous vertical breathing room.
2. **Layered Depth via Luminance & Hairline Borders:** Establish hierarchy using neutral dark surface elevation steps (`#050506` → `#0C0C0E` → `#131316` → `#1A1A1F`) and `1px` translucent borders (`rgba(220, 228, 238, 0.09)` / `0.22`) rather than heavy drop shadows or noisy glassmorphism.
3. **Restrained Cool Ice-Platinum Accents:** Use cool ice-platinum (`#DCE4EE`), bright hover platinum (`#EFF4FA`), and muted metallic steel (`#8E9BAE`) for focal illumination, interactive indicators, and primary CTAs—avoiding stark-white glare or saturated neon washes.
4. **Precision Typography:** Combine wide-set geometric display lettering with engineered humanist body copy and tabular monospace technical metadata.
5. **Meaningful Status Encoding:** Status badges always pair color with explicit text and a subtle status indicator—never color alone.

---

## 2. Color Palette & Three-Layer Token Architecture

Tokens follow a **Primitive → Semantic → Component** hierarchy implemented via CSS Custom Properties and Tailwind CSS v4 `@theme` variables.

### Layer 1: Primitive Tokens

| Token | Hex / Value | Role |
|---|---|---|
| `--primitive-obsidian-950` | `#050506` | Deepest obsidian canvas base |
| `--primitive-charcoal-900` | `#0C0C0E` | Secondary section surface |
| `--primitive-graphite-850` | `#131316` | Card / panel surface |
| `--primitive-slate-800` | `#1A1A1F` | Elevated hover / active surface |
| `--primitive-snow-50` | `#F2F4F8` | Soft off-white primary ink |
| `--primitive-silver-300` | `#A4ACB8` | Secondary readable ink |
| `--primitive-steel-400` | `#8E9BAE` | Muted metallic platinum & metadata ink (`6.07:1`–`7.24:1` AA across all surfaces) |
| `--primitive-platinum-200` | `#DCE4EE` | Primary Cool Ice-Platinum accent |
| `--primitive-platinum-100` | `#EFF4FA` | Hover / focus Ice-Platinum highlight |
| `--primitive-platinum-300` | `#C8D3E0` | Soft steel-platinum backend indicator |
| `--primitive-emerald-400` | `#34D399` | Production-ready status indicator |
| `--primitive-amber-400` | `#FBBF24` | In-progress status indicator |
| `--primitive-rose-400` | `#FB7185` | Error / alert indicator |

### Layer 2: Semantic Tokens

| Semantic Token | Maps To | Contrast / Usage Notes |
|---|---|---|
| `--color-bg-canvas` | `--primitive-obsidian-950` (`#050506`) | Page root background |
| `--color-bg-surface` | `--primitive-charcoal-900` (`#0C0C0E`) | Alternating sections, footer, code/diagram frames |
| `--color-bg-card` | `--primitive-graphite-850` (`#131316`) | Project showcases, skill panels, callouts |
| `--color-bg-elevated` | `--primitive-slate-800` (`#1A1A1F`) | Dropdowns, hover states, active category pills |
| `--color-text-primary` | `--primitive-snow-50` (`#F2F4F8`) | Headings, primary copy (`15.1:1`–`18.5:1` across surfaces) |
| `--color-text-secondary` | `--primitive-silver-300` (`#A4ACB8`) | Lead paragraphs, descriptions (`7.2:1`–`8.9:1` across surfaces) |
| `--color-text-muted` | `--primitive-steel-400` (`#8E9BAE`) | Captions, indices, timestamps (`6.07:1`–`7.24:1` across surfaces, AA verified) |
| `--color-accent-primary` | `--primitive-platinum-200` (`#DCE4EE`) | Primary interactive highlights, active nav, filled CTAs (`13.4:1`–`16.0:1`) |
| `--color-accent-primary-hover` | `--primitive-platinum-100` (`#EFF4FA`) | Hover/focus interactive accent (`~17.8:1` with `#050506` ink) |
| `--color-accent-secondary` | `--primitive-steel-400` (`#8E9BAE`) | Secondary metallic accent stops, architectural tags |
| `--color-border-subtle` | `rgba(220, 228, 238, 0.09)` | Section dividers, subtle structural hairlines |
| `--color-border-default` | `rgba(220, 228, 238, 0.14)` | Card frames, skill pills, interactive outlines |
| `--color-border-accent` | `rgba(220, 228, 238, 0.22)` | Hover/focus container emphasis |
| `--color-focus-ring` | `--primitive-platinum-100` (`#EFF4FA`) | High-visibility keyboard `:focus-visible` outline (`2px`, `3px` offset) |

### Layer 3: Component Tokens (Selected Examples)

| Component | Token | Value |
|---|---|---|
| Primary CTA Button | `--btn-primary-bg` / `--btn-primary-text` | `#DCE4EE` / `#050506` (`16.0:1` WCAG AAA/AA contrast) |
| Primary CTA Hover | `--btn-primary-hover-bg` / `--btn-primary-hover-text` | `#EFF4FA` / `#050506` (`~17.8:1` contrast) |
| Secondary CTA Button | `--btn-secondary-bg` / `--btn-secondary-border` | `transparent` / `var(--color-border-default)` |
| Status Pill (`Production Ready`) | `--status-prod-text` / `--status-prod-bg` | `#34D399` / `rgba(52, 211, 153, 0.10)` |
| Status Pill (`Completed`) | `--status-done-text` / `--status-done-bg` | `#DCE4EE` / `rgba(220, 228, 238, 0.10)` |
| Status Pill (`Backend Completed`) | `--status-backend-text` / `--status-backend-bg` | `#C8D3E0` / `rgba(142, 155, 174, 0.14)` |
| Status Pill (`Frontend In Progress`) | `--status-wip-text` / `--status-wip-bg` | `#FBBF24` / `rgba(251, 191, 36, 0.10)` |

### Controlled Gradients
- **Atmospheric Hero Glow:** Radial gradient `radial-gradient(ellipse 60% 52% at 68% 28%, rgba(220, 228, 238, 0.06), rgba(142, 155, 174, 0.03) 45%, transparent 76%)`.
- **Hairline Accent Rule:** `linear-gradient(90deg, rgba(220, 228, 238, 0.35), rgba(142, 155, 174, 0.2), transparent)`.

---

## 3. Typography System

### Font Pairing
- **Display & Headings (`--font-display`):** `Sora` (Weights: `500, 600, 700`) — geometric, architectural, balanced negative tracking at display sizes.
- **Body & UI (`--font-sans`):** `IBM Plex Sans` (Weights: `400, 500, 600`) — high legibility, technical credibility, crisp tabular figures.
- **Metadata & Code (`--font-mono`):** `JetBrains Mono` (Weights: `400, 500`) — project numbers (`01`–`04`), status tags, architectural stack labels, and route/code references.

### Type Scale (Responsive `clamp()`)

| Role | Variable / Class | Size Range | Line Height | Tracking |
|---|---|---|---|---|
| Hero Display (`h1`) | `--text-display` | `clamp(2.5rem, 5.5vw, 4.75rem)` | `1.04` | `-0.03em` |
| Page Title (Case Study `h1`) | `--text-title` | `clamp(2rem, 4vw, 3.5rem)` | `1.08` | `-0.025em` |
| Section Heading (`h2`) | `--text-h2` | `clamp(1.625rem, 2.8vw, 2.5rem)` | `1.15` | `-0.02em` |
| Subsection / Card Title (`h3`) | `--text-h3` | `clamp(1.25rem, 1.8vw, 1.625rem)` | `1.25` | `-0.015em` |
| Lead Paragraph | `--text-lead` | `clamp(1.0625rem, 1.25vw, 1.25rem)` | `1.6` | `-0.005em` |
| Body Copy | `--text-body` | `1rem` (`16px` base) | `1.65` | `0` |
| Metadata / Labels | `--text-meta` | `0.8125rem` (`13px`) | `1.4` | `0.04em` |
| Micro / Tech Tag | `--text-tag` | `0.75rem` (`12px`) | `1.3` | `0.02em` |

**Readability Constraints:** Body prose constrained to `max-width: 68ch` (`< 80ch`). Minimum font size is `12px` (`0.75rem`) for secondary tags only.

---

## 4. Layout, Grid & Spacing Scale

- **Container Max Width:** `1280px` (`max-w-7xl`) for primary content; `1440px` max bleed for full-width atmospheric dividers; `960px` optimal reading column for case-study prose.
- **Horizontal Padding:** `20px` (`320px–639px`), `32px` (`640px–1023px`), `48px` (`1024px+`).
- **Section Rhythm:** `96px–144px` vertical padding on desktop; `64px–80px` on mobile.
- **8px Base Spacing Scale:** `4, 8, 12, 16, 24, 32, 48, 64, 96, 128`.
- **Border Radii:**
  - `rounded-md` (`6px` / `--radius-sm`) for inline badges & code chips.
  - `rounded-xl` (`12px`) for interactive buttons & skill panels.
  - `rounded-2xl` (`16px`) for project showcase frames and screenshot viewports.
  - `rounded-full` for pill navigation and status dots.

### Responsive Breakpoints
- `320px` (Small Mobile — single column, compact nav trigger, zero horizontal overflow)
- `390px` (Standard Mobile — intentional vertical stacking, `44x44px` touch targets)
- `768px` (Tablet — 2-column grids, expanded metadata header)
- `1280px` (Laptop — full editorial split layouts)
- `1440px` (Desktop — expansive showcase pacing, sticky case-study table of contents)

---

## 5. Component Specifications

### Navigation Bar
- Floating / sticky glassmorphic charcoal bar (`backdrop-blur-md`, `rgba(14, 17, 24, 0.82)`, `1px` bottom border `--color-border-subtle`).
- Left: `SD` geometric monogram + `Shanaka Dilsara` wordmark (links to `/`).
- Center/Right: `Home`, `Projects`, `About`, `Skills`, `Contact` with active section indicator.
- Mobile (`< 768px`): Accessible drawer/menu button (`44x44px` target, `aria-expanded`, `Escape` to close, focus trap).

### Project Showcase Variants (Non-Uniform Presentation)
1. **Flagship Wide Feature (Project 01 — AATS):** Full-width asymmetric split (`7/5` columns) highlighting desktop architecture, concept/screenshot frame, and dual `Completed` + `Production Ready` status badges.
2. **Architectural Pair Row (Project 02 — Supply Management System & Project 03 — TradeX):** Two staggered editorial panels with distinct proportions (`7/5` or `6/6` visual weight), clearly contrasting `Completed` vs `Backend Complete · Frontend In Progress`.
3. **Interactive Utility Spotlight (Project 04 — VAT Fuel Tax Invoice Generator):** Focused horizontal showcase highlighting mobile-first PWA engineering and A4 invoice architecture concept/preview framing (`Completed`).

### Accessibility Standards (WCAG 2.2 AA)
- Visible `:focus-visible` rings (`2px solid #7AA7FF`, `2px` offset) on every link, button, and tab.
- Minimum `44x44px` interactive hit areas on mobile.
- Skip-to-content link as first focusable DOM node.
- Zero reliance on color alone for status or interactive state.
