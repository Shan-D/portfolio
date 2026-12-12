# DESIGN SYSTEM — Shanaka Dilsara Portfolio

> **Aesthetic Direction:** Dark Architectural Editorial — obsidian surfaces, hairline structural borders, crisp geometric-technical typography, restrained electric-blue and violet atmospheric accents, and disciplined whitespace.

---

## 1. Design Principles

1. **Editorial Authority over Template Symmetry:** Break away from uniform SaaS card grids. Pair asymmetric hero framing and varied project showcase compositions with generous vertical breathing room.
2. **Layered Depth via Luminance & Hairline Borders:** Establish hierarchy using subtle dark surface elevation steps and `1px` translucent borders rather than heavy drop shadows or noisy glassmorphism.
3. **Restrained Atmospheric Lighting:** Use electric blue (`#4F8BFF`) and architectural violet (`#7C5CFF`) strictly for focal illumination, interactive indicators, and controlled gradient accents—never as overwhelming neon washes.
4. **Precision Typography:** Combine wide-set geometric display lettering with engineered humanist body copy and tabular monospace technical metadata.
5. **Meaningful Status Encoding:** Status badges always pair color with explicit text and a subtle status indicator—never color alone.

---

## 2. Color Palette & Three-Layer Token Architecture

Tokens follow a **Primitive → Semantic → Component** hierarchy implemented via CSS Custom Properties and Tailwind CSS v4 `@theme` variables.

### Layer 1: Primitive Tokens

| Token | Hex / Value | Role |
|---|---|---|
| `--primitive-obsidian-950` | `#07080C` | Deepest canvas base |
| `--primitive-charcoal-900` | `#0E1118` | Secondary section surface |
| `--primitive-graphite-850` | `#151924` | Card / panel surface |
| `--primitive-slate-800` | `#1C2230` | Elevated hover / active surface |
| `--primitive-snow-50` | `#F2F4F8` | Off-white primary ink |
| `--primitive-silver-300` | `#A0A8B8` | Secondary readable ink |
| `--primitive-steel-400` | `#8D97AB` | Muted metadata ink (adjusted for >= 5.4:1 AA across all dark surfaces) |
| `--primitive-blue-500` | `#4F8BFF` | Primary electric blue |
| `--primitive-blue-400` | `#7AA7FF` | Hover / focus blue highlight |
| `--primitive-violet-500` | `#7C5CFF` | Architectural violet accent |
| `--primitive-emerald-400` | `#34D399` | Production-ready status indicator |
| `--primitive-amber-400` | `#FBBF24` | In-progress status indicator |
| `--primitive-rose-400` | `#FB7185` | Error / alert indicator |

### Layer 2: Semantic Tokens

| Semantic Token | Maps To | Contrast / Usage Notes |
|---|---|---|
| `--color-bg-canvas` | `--primitive-obsidian-950` (`#07080C`) | Page root background |
| `--color-bg-surface` | `--primitive-charcoal-900` (`#0E1118`) | Alternating sections, footer, code/diagram frames |
| `--color-bg-card` | `--primitive-graphite-850` (`#151924`) | Project showcases, skill panels, callouts |
| `--color-bg-elevated` | `--primitive-slate-800` (`#1C2230`) | Dropdowns, hover states, active category pills |
| `--color-text-primary` | `--primitive-snow-50` (`#F2F4F8`) | Headings, primary copy (`14.44:1`–`18.18:1` across surfaces) |
| `--color-text-secondary` | `--primitive-silver-300` (`#A0A8B8`) | Lead paragraphs, descriptions (`6.65:1`–`8.38:1` across surfaces) |
| `--color-text-muted` | `--primitive-steel-400` (`#8D97AB`) | Captions, indices, timestamps (`5.41:1`–`6.81:1` across surfaces, AA verified) |
| `--color-accent-primary` | `--primitive-blue-500` (`#4F8BFF`) | Primary interactive highlights, active nav, CTAs |
| `--color-accent-secondary` | `--primitive-violet-500` (`#7C5CFF`) | Secondary accent stops, architectural tags |
| `--color-border-subtle` | `rgba(242, 244, 248, 0.08)` | Section dividers, subtle grid lines |
| `--color-border-default` | `rgba(242, 244, 248, 0.14)` | Card frames, skill pills, interactive outlines |
| `--color-border-accent` | `rgba(79, 139, 255, 0.40)` | Hover/focus container emphasis |
| `--color-focus-ring` | `--primitive-blue-400` (`#7AA7FF`) | High-visibility keyboard `:focus-visible` outline (`2px`, `2px` offset) |

### Layer 3: Component Tokens (Selected Examples)

| Component | Token | Value |
|---|---|---|
| Primary CTA Button | `--btn-primary-bg` / `--btn-primary-text` | `#F2F4F8` / `#07080C` (high-contrast editorial invert) |
| Primary CTA Hover | `--btn-primary-hover-bg` / `--btn-primary-hover-text` | `#4F8BFF` / `#07080C` (~6.0:1 verified WCAG AA contrast) |
| Secondary CTA Button | `--btn-secondary-bg` / `--btn-secondary-border` | `transparent` / `var(--color-border-default)` |
| Status Pill (`Production Ready`) | `--status-prod-text` / `--status-prod-bg` | `#34D399` / `rgba(52, 211, 153, 0.10)` |
| Status Pill (`Completed`) | `--status-done-text` / `--status-done-bg` | `#7AA7FF` / `rgba(79, 139, 255, 0.12)` |
| Status Pill (`Backend Completed`) | `--status-backend-text` / `--status-backend-bg` | `#A78BFA` / `rgba(124, 92, 255, 0.14)` |
| Status Pill (`Frontend In Progress`) | `--status-wip-text` / `--status-wip-bg` | `#FBBF24` / `rgba(251, 191, 36, 0.12)` |

### Controlled Gradients
- **Atmospheric Hero Glow:** Radial gradient `radial-gradient(ellipse 60% 50% at 65% 30%, rgba(79, 139, 255, 0.12), rgba(124, 92, 255, 0.06) 45%, transparent 75%)`.
- **Hairline Accent Rule:** `linear-gradient(90deg, rgba(79, 139, 255, 0.5), rgba(124, 92, 255, 0.35), transparent)`.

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
