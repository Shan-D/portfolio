# PORTFOLIO BRIEF — Shanaka Dilsara

> **Source of Truth:** Derived directly from the Master Project Brief. All copy, project statuses, technical claims, and design constraints in this repository must conform strictly to this document.

---

## 1. Project Identity & Objectives

- **Owner:** Shanaka Dilsara
- **Project Type:** Personal Developer Portfolio
- **Primary Tagline / Headline:** `I Build Things That Matter.`
- **Hero Supporting Text:** `Developing software systems, engineering digital solutions and exploring the technologies shaping tomorrow.`
- **Professional Descriptor:** `Software Developer | Technology Enthusiast | Content Creator`
- **Design Direction:** Modern, premium, dark editorial technology-focused portfolio combining sophisticated typography, restrained motion, subtle atmospheric lighting, and deep technical case studies.

### Core Objectives
1. Establish Shanaka Dilsara's identity as a software developer and technology enthusiast.
2. Showcase completed software applications and ongoing development projects with complete status accuracy.
3. Demonstrate practical experience across full-stack web development, backend engineering, desktop application development, and software architecture.
4. Highlight knowledge of programming languages, frameworks, databases, and cloud infrastructure without arbitrary proficiency metrics.
5. Communicate an active interest in cybersecurity and secure software development.
6. Provide structured, detailed technical case studies explaining engineering decisions, challenges, and system architecture.
7. Offer frictionless exploration and reliable contact paths for recruiters, developers, and collaborators.

---

## 2. Personal Brand & Tone Guidelines

### Official Introduction
> "I'm a software developer interested in designing and building practical software systems, web applications and interactive digital experiences. My work spans full-stack development, backend engineering, desktop applications and software architecture. I enjoy understanding complex problems, exploring emerging technologies and developing solutions with a focus on functionality, maintainability and user experience."

### Editorial Voice
- **Use:** Formal yet approachable language, concise technical descriptions, clear engineering rationale, accurate progress reporting, and precise technical terminology.
- **Avoid:** Excessive slang, overly casual expressions, exaggerated or unverified claims, generic motivational filler, corporate buzzwords without context, and **any NEXORA branding**.

### Strict Integrity Constraints
- **Do not invent:** Employment history, academic qualifications/dates, client names, user counts, performance benchmarks, certifications, or unverified achievements.
- **Do not fabricate:** Email addresses, social profile URLs, repository links, live demo URLs, CV downloads, or fake contact forms.
- **Do not misrepresent project status:**
  - `AATS` (`01`) → **Completed** and **Production Ready** (display both status badges; do not portray as a prototype).
  - `Supply Management System` (`02`) → **Completed**.
  - `TradeX` (`03`) → **Backend Completed — Frontend Partially Completed** (visibly marked `"Backend Complete · Frontend In Progress"`; clearly distinguish completed backend from in-progress frontend; do not imply financial advice or guaranteed predictions).
  - `VAT Fuel Tax Invoice Generator` (`04`) → **Completed** (do not claim official government certification or regulatory approval).

---

## 3. Website Scope & Structure

### Primary Sections (Home View)
1. **Navigation:** Personal logo / `SD` monogram, Home, Projects, About, Skills, Contact. Sticky/floating with active section tracking, smooth scroll/route transitions, responsive mobile drawer, and full keyboard accessibility.
2. **Hero Section:** Name, professional descriptor, primary headline (`I Build Things That Matter.`), concise supporting statement (`Developing software systems, engineering digital solutions and exploring the technologies shaping tomorrow.`), primary CTA (`Explore My Work`), secondary CTA (`Get In Touch`), optional CV download (hidden/marked unavailable until a real CV asset is supplied), and a lightweight architectural lattice visual (immediate SVG/CSS fallback + optional lazy R3F enhancement). Keep Hero copy concise—do not repeat the full About introduction paragraph inside the Hero.
3. **Selected Projects:** Varied editorial showcase layouts (not uniform small cards) presenting the 4 initial projects (`01`–`04`) with genuine screenshots or clearly labeled architectural concept visuals (never fabricated screenshots), technology tags, distinct status badges, and case-study navigation (enabled once individual case-study pages are approved).
4. **About:** Official professional introduction, development interests, technical background, engineering philosophy, cybersecurity/architecture focus, and current learning direction.
5. **Technical Skills:** Organized interactive, keyboard-accessible category presentation across 7 defined domains with icons, text labels, visible focus states, and clean hover states—no percentage bars.
6. **Contact:** Placeholder/verified slots for professional email, GitHub, LinkedIn, and relevant profiles. Functional `mailto:` or verified provider only—no non-functional dummy form.
7. **Footer:** Personal branding (`SD` / Shanaka Dilsara), social links, dynamic copyright year (`new Date().getFullYear()`), minimal navigation, and subtle finishing detail.

### Secondary Views
- **Project Case Study Detail Pages (`/projects/:slug`):** Reusable data-driven layout supporting up to 11 structured sections, rendering only sections backed by real project data.
- **404 / Fallback Route:** Clean editorial recovery page guiding visitors back to Home or Projects.

---

## 4. Non-Functional Requirements

- **Performance:** Smooth operation on GTX 1650 (4GB VRAM) / 16GB RAM hardware and mid-range mobile devices; WebP/AVIF imagery; lazy-loaded below-the-fold media and 3D scenes; zero layout shifts (CLS < 0.1).
- **Accessibility:** WCAG 2.2 AA compliance, semantic HTML5, single `<h1>` per view, keyboard navigation, visible `:focus-visible` states, `>= 4.5:1` text contrast, and full `prefers-reduced-motion` support.
- **SEO:** Unique titles, meta descriptions, Open Graph metadata, social preview image, favicon, `sitemap.xml`, `robots.txt`, and canonical URL support (once domain is provided).
- **Architecture:** Static frontend (React 19 + Vite + TypeScript + Tailwind CSS v4 + React Router v7 + GSAP + ScrollTrigger + `@gsap/react` + Lucide + optional lazy-loaded Three.js / `@react-three/fiber` v9). No unnecessary database, authentication, or backend server.

---

## 5. Implementation Workflow & Approval Checkpoints

1. **Checkpoint 1 — Documentation & Plan Approval (Pre-Code):** Audit and approve all 7 source-of-truth documents plus proposed layout, typography, palette, showcase approach, and animation plan before scaffolding.
2. **Checkpoint 2 — Homepage Prototype & Review:** Initialize toolchain, 3-layer tokens, pure TypeScript data modules (`src/data/*`), and implement the Homepage prototype (Navbar, Hero, Selected Projects `01`–`04`, About, Technical Skills, Contact, Footer). Verify live in Playwright across `1440px`, `1280px`, `768px`, `390px`, `320px` + reduced motion, inspect screenshots with `ui-ux-designer`, and obtain owner approval before building case-study pages.
3. **Checkpoint 3 — Case Study Pages & Static SEO:** Implement reusable `/projects/:slug` case-study views, `CaseStudyRenderer`, sticky TOC, and static SEO prerender script.
4. **Checkpoint 4 — Final QA, Security & Owner Sign-Off:** Complete full `QA_CHECKLIST.md` gates and security review before deployment.
