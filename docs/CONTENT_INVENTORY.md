# CONTENT INVENTORY — Shanaka Dilsara Portfolio

> **Integrity Rule:** Every string, project attribute, and status below comes from the Master Project Brief. Missing items are explicitly flagged in **Section 5 (Missing Content Requiring Owner Input)** and must NOT be fabricated during implementation.

---

## 1. Personal Identity & Core Copy

| Slot | Content | Status |
|---|---|---|
| Name | `Shanaka Dilsara` | Verified |
| Primary Headline (`h1`) | `I Build Things That Matter.` | Verified |
| Hero Supporting Text | `Developing software systems, engineering digital solutions and exploring the technologies shaping tomorrow.` | Verified |
| Professional Descriptor | `Software Developer \| Technology Enthusiast \| Content Creator` | Verified |
| Professional Introduction | `"I'm a software developer interested in designing and building practical software systems, web applications and interactive digital experiences. My work spans full-stack development, backend engineering, desktop applications and software architecture. I enjoy understanding complex problems, exploring emerging technologies and developing solutions with a focus on functionality, maintainability and user experience."` | Verified |
| About — Engineering Philosophy & Direction | Synthesized strictly from brief objectives: focus on practicality, maintainability, security-conscious design (cybersecurity & secure software development), clean architecture, and UX—without inventing dates, degrees, jobs, or metrics. | Verified (copy to be reviewed by owner) |
| Primary CTA | `Explore My Work` | Verified |
| Secondary CTA | `Get In Touch` | Verified |
| Hero Visual Note | Concise copy only in Hero (`Name`, `Descriptor`, `Headline`, `Supporting Text`, `CTAs`); the longer `Professional Introduction` lives in the **About** section so information is never duplicated across Hero and About. | Verified |
| Optional CV Download | **Pending asset** (`public/resume/...`) — omitted or marked unavailable until real PDF is provided. | **Missing** |

---

## 2. Technical Skills Inventory (7 Categories — No Proficiency Bars)

| Category | Technologies & Competencies |
|---|---|
| **Programming Languages** | `C#`, `JavaScript`, `Python`, `Lua`, `C`, `C++` |
| **Frontend Development** | `React`, `Vite`, `HTML`, `CSS`, `JavaScript`, `Tailwind CSS` |
| **Backend Development** | `Node.js`, `ASP.NET Core Web API`, `Python`, `FastAPI`, `REST API development` |
| **Desktop Application Development** | `C#`, `.NET`, `Avalonia UI` |
| **Game Development and Interactive Technologies** | `Unity`, `Unreal Engine 5`, `Lua` |
| **Databases and Cloud Infrastructure** | `PostgreSQL`, `Supabase`, `Cloudflare R2`, `LocalStorage`, `Railway` |
| **Development and Engineering** | `Git`, `GitHub`, `API architecture`, `Authentication and authorization`, `Role-based access control`, `Software architecture`, `Application security`, `Responsive interface development`, `Offline-first application architecture` |

---

## 3. Initial Project Portfolio (Data-Driven Schema)

> Note on project numbering: Standardized sequentially to **`01`–`04`** (`projectNumber: "01" | "02" | "03" | "04"`) while remaining extensible for future project additions without renumbering.

### Project 01 — AATS
- **Slug:** `aats`
- **Project Number:** `01`
- **Category:** `Desktop Application / Audit Management`
- **Status Badges:** `Completed`, `Production Ready` (both badges must be visibly rendered)
- **Short Description:** `A desktop audit management application focused on structured audit workflows, secure data handling and practical application architecture.`
- **Technologies:** `C#`, `ASP.NET Core Web API`, `Avalonia UI`, `Supabase`, `Cloudflare R2`
- **Case Study Topics:**
  - Application architecture and system design
  - Desktop application development using Avalonia UI
  - Backend API development using ASP.NET Core
  - Authentication and authorization
  - Data storage and file management
  - Local-first design considerations
  - Security implementation and activity logging
  - Integration between desktop and backend services
  - Cloud object storage integration
- **Presentation Rules:** Present as completed and production-ready; distinguish implemented features from future architectural improvements; communicate desktop ↔ API ↔ database ↔ R2 relationships.
- **Media & Links Status:** Screenshots, architecture diagram, repo URL, and demo URL **Missing** (needs owner input or fallback visual schematic).

### Project 02 — Supply Management System
- **Slug:** `supply-management-system`
- **Project Number:** `02`
- **Category:** `Full-Stack Web Application / Inventory and Logistics`
- **Status Badges:** `Completed`
- **Short Description:** `A full-stack web application designed to track importer and supplier inventory transactions, incorporating role-based access control and cloud document storage.`
- **Technologies:** `React`, `Vite`, `Node.js`, `Supabase`, `Cloudflare R2`, `Railway`
- **Case Study Topics:**
  - Role-based access control (RBAC) implementation
  - Relational database modelling for inventory tracking
  - Full-stack API design
  - Application architecture
  - Deployment pipelines and hosting
  - Cloud object storage integration for transaction records
  - State management in data-heavy web interfaces
  - Frontend and backend integration
- **Presentation Rules:** Present as completed full-stack system; highlight inventory ↔ supplier/importer transactions ↔ authorization ↔ document storage relationships.
- **Media & Links Status:** Screenshots, architecture diagram, repo URL, and live URL **Missing**.

### Project 03 — TradeX
- **Slug:** `tradex`
- **Project Number:** `03`
- **Category:** `Web Application / Financial Analytics and Simulation`
- **Status:** `Backend Completed — Frontend Partially Completed`
- **Status Badges:** `Backend Completed`, `Frontend In Progress` (Display indicator: `Backend Complete · Frontend In Progress`)
- **Short Description:** `An interactive financial analytics dashboard combining real-time market charting, probabilistic income modelling and live incident feeds.`
- **Technologies:** `React`, `FastAPI`, `Python`, `TradingView Lightweight Charts`
- **Case Study Topics:**
  - Monte Carlo simulation implementation using Python and FastAPI
  - Financial projection and deposit outcome modelling
  - Real-time data visualization and charting integration
  - TradingView Lightweight Charts integration
  - Asynchronous backend API development
  - Integration of live news and incident feeds into analytical interfaces
  - Frontend and backend integration
- **Presentation Rules:** Clearly distinguish completed backend from partially completed frontend; must NOT appear as a finished product; explain financial modelling concepts without implying guaranteed predictions or investment advice.
- **Media & Links Status:** Design preview / screenshots, repo URL, and live URL **Missing**.

### Project 04 — VAT Fuel Tax Invoice Generator
- **Slug:** `vat-fuel-tax-invoice-generator`
- **Project Number:** `04`
- **Category:** `Progressive Web Application / Billing and Tax Compliance`
- **Status Badges:** `Completed`
- **Short Description:** `A mobile-first, offline-capable web application designed to generate compliant VAT fuel tax invoices with configurable monthly pricing, bi-directional 18% tax calculations and persistent local profile storage.`
- **Technologies:** `React`, `Node.js`, `LocalStorage`, `Offline PWA Architecture`, `Client-Side PDF Generation`, `A4 Standard PDF Layout`
- **Case Study Topics:**
  - Offline-first Progressive Web Application architecture
  - Local state persistence
  - Sequential invoice numbering without a central database
  - Bi-directional VAT calculation logic (18%)
  - Tax calculation precision and rounding
  - Client-side A4 PDF generation
  - Print formatting and document layout
  - Mobile-first interface design for rapid data entry
  - Compliance-driven form validation for supplier and purchaser records
- **Presentation Rules:** Present as completed; emphasize offline functionality, calculation accuracy, PDF generation, and persistence; do NOT claim official government certification or regulatory approval.
- **Media & Links Status:** Invoice preview / app screenshots, repo URL, and live URL **Missing**.

---

## 4. Contact & Social Links Inventory

| Item | Current State | Handling Rule |
|---|---|---|
| Professional Email | **Missing** | Render explicit placeholder / configurable `social-links.ts` slot (`Not configured` state if omitted; never invent `shanaka@...`). |
| GitHub Profile URL | **Missing** | Render unavailable/pending indicator until real URL is supplied. |
| LinkedIn Profile URL | **Missing** | Render unavailable/pending indicator until real URL is supplied. |
| Other Profiles (e.g., X/YouTube for Content Creator) | **Missing** | Optional slots in `social-links.ts`. |

---

## 5. Missing Content Checklist (Requires User Input Before Final Launch)

1. **Application Screenshots & Invoice Previews:** Genuine PNG/WebP screenshots for AATS, Supply Management System, TradeX (preview/WIP UI), and VAT Fuel Tax Invoice Generator (UI + sample A4 PDF preview). *(Until supplied, render clearly labeled `"Architectural Concept Visual — Screenshot Pending"` schematics; never fabricate application screenshots or fake product metrics.)*
2. **Repository & Live Demo URLs:** Public GitHub repo links and live demo URLs for each of the 4 projects (or confirmation of which are private/closed-source).
3. **Contact & Social Links:** Real professional email address, GitHub URL, LinkedIn URL, and any content-creator profile links.
4. **CV / Resume PDF:** Real PDF file for `public/resume/` if the optional CV download button should be active.
5. **Production Domain & Social Preview Image:** Canonical domain URL for `sitemap.xml`, `robots.txt`, and `<link rel="canonical">`, plus any preferred personal logo/OG artwork.
6. **Detailed Case-Study Copy Confirmation:** Any specific problem statements, architecture nuances, or outcomes/lessons-learned paragraphs Shanaka wants included beyond the brief's topic bullets.
