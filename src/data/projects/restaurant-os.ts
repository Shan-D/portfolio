import type { Project } from "../../types/portfolio";

export const restaurantOsProject: Project = {
  slug: "restaurant-os",
  projectNumber: "05",
  name: "All-in-One Restaurant Operating System (ROS)",
  category: "Multi-Tenant SaaS / Hospitality Operations & AI",
  shortDescription:
    "Multi-tenant, multi-branch Restaurant Operating System unifying QR table ordering, real-time Kitchen Display (KDS), allergen-safe AI assistance, loyalty/CRM automation, and SaaS governance.",
  homeLayout: "flagship-split",
  status: {
    summaryLabel: "Staging Live · Multi-Tenant SaaS (~95%)",
    badges: [
      {
        key: "production-ready",
        label: "Staging Live · Multi-Tenant SaaS (~95%)",
      },
    ],
    parts: [
      {
        area: "Next.js 15.3 Web & PWA Surfaces",
        state: "completed",
        summary:
          "Customer QR storefront (/r/.../menu), Allergens AI drawer, loyalty wallet, and Admin/KDS/Waiter/Platform governance consoles.",
      },
      {
        area: "NestJS 11 API & PostgreSQL 16 FORCE RLS",
        state: "completed",
        summary:
          "Three-role RLS isolation (ros_admin, ros_app, ros_platform), Redis-backed Socket.IO /ws, shared @ros/shared contracts, and Jest + Supertest CI.",
      },
    ],
  },
  technologies: [
    "NestJS 11",
    "Next.js 15",
    "PostgreSQL RLS",
    "Redis",
    "Prisma 6",
    "TypeScript",
  ],
  keyContributions: [
    "Three-role PostgreSQL FORCE ROW LEVEL SECURITY isolation (ros_app, ros_platform, ros_admin) with SQLSTATE 42501 immutability triggers",
    "Multi-branch RBAC, 256-bit X-Device-Token shared KDS/waiter PIN switching, and Socket.IO /ws Redis-adapter live order routing",
    "Deterministic 4-state Big-14 allergen safety engine, loyalty/CRM automation, executive analytics, and /platform/tenants governance",
  ],
  disclaimer:
    "Staging runs with mock external providers (AI, SMS, email, billing). Production cutover requires live Gemini, Twilio, Resend, Stripe, and Cloudflare R2 keys plus reverse-proxy log redaction for /q/* routes.",
  screenshot: {
    src: "/images/projects/ros/ros-login-and-role-portal-1440.png",
    alt: "Restaurant OS 1440x900 Tenant Operations Dashboard for Atlas Kitchen Downtown showing OWNER role with 36 permissions and live Pro plan quotas",
    width: 1440,
    height: 900,
    caption:
      "Tenant Operations Dashboard (Atlas Kitchen — Downtown, OWNER role with 36 permissions, live Pro plan quotas).",
  },
  screenshots: [
    {
      src: "/images/projects/ros/ros-login-and-role-portal-1440.png",
      alt: "Restaurant OS 1440x900 Tenant Operations Dashboard for Atlas Kitchen Downtown showing OWNER role with 36 permissions and live Pro plan quotas",
      width: 1440,
      height: 900,
      caption:
        "Tenant Operations Dashboard (Atlas Kitchen — Downtown, OWNER role with 36 permissions, live Pro plan quotas).",
    },
    {
      src: "/images/projects/ros/ros-menu-and-stations-1440.png",
      alt: "Restaurant OS 1440x900 Menu and Kitchen Stations console showing effective branch pricing, modifiers, Mark 86 toggles, and canonical catalog tabs",
      width: 1440,
      height: 900,
      caption:
        "Menu & Kitchen Stations console (effective branch pricing, modifiers, Mark 86 toggles, and canonical catalog tabs).",
    },
    {
      src: "/images/projects/ros/ros-kds-or-orders-1440.png",
      alt: "Restaurant OS 1440x900 Live Kitchen Display System (/kds) with active Socket.IO /ws connection and NEW, ACCEPTED, PREPARING, and READY ticket lanes",
      width: 1440,
      height: 900,
      caption:
        "Live Kitchen Display System (/kds) with active Socket.IO /ws connection and NEW/ACCEPTED/PREPARING/READY ticket lanes.",
    },
    {
      src: "/images/projects/ros/ros-guest-storefront-390.png",
      alt: "Restaurant OS 390x844 mobile-first QR guest menu storefront (/r/atlas-downtown/menu) with real-time order status, rewards, and Allergens AI drawer",
      width: 390,
      height: 844,
      caption:
        "Mobile-first QR guest menu storefront (/r/atlas-downtown/menu) with real-time order status, rewards, and Allergens AI drawer.",
    },
    {
      src: "/images/projects/ros/ros-platform-directory-1440.png",
      alt: "Restaurant OS 1440x900 Interactive Platform Governance Tenant Directory (/platform/tenants) for PLATFORM_SUPER_ADMIN with live provisioning, edit, and suspend controls",
      width: 1440,
      height: 900,
      caption:
        "Interactive Platform Governance Tenant Directory (/platform/tenants) for PLATFORM_SUPER_ADMIN with live provisioning, edit, and suspend controls.",
    },
  ],
  conceptVisual: {
    badgeLabel: "Multi-Tenant SaaS Modular Monolith",
    title: "Next.js 15.3 ↔ NestJS 11 ↔ PostgreSQL FORCE RLS",
    subtitle:
      "Three-role PostgreSQL RLS (ros_admin, ros_app, ros_platform), Redis-backed Socket.IO /ws, and shared @ros/shared contracts.",
    nodes: [
      {
        id: "web",
        label: "Next.js 15.3 + React 19",
        shortLabel: "QR Menu · KDS · Platform",
        detail: "Guest storefront, live /kds & /platform/tenants",
        tone: "blue",
      },
      {
        id: "api",
        label: "NestJS 11 + @ros/shared",
        shortLabel: "Socket.IO /ws · Argon2id · Zod",
        detail: "BigInt cent pricing & 4-state allergen engine",
        tone: "violet",
      },
      {
        id: "data",
        label: "PostgreSQL 16 + Redis",
        shortLabel: "3-Role FORCE RLS",
        detail: "ros_app, ros_platform, ros_admin & SQLSTATE 42501",
        tone: "emerald",
      },
    ],
    footerNote:
      "Staging Live · Multi-Tenant SaaS (~95%) — real staging captures below.",
  },
  links: {
    repositoryUrl:
      "https://github.com/Shan-D/All-in-One-Restaurant-Operating-System-ROS-",
    liveDemoUrl: "https://all-in-one-restaurant-operating-sys-green.vercel.app",
    apiHealthUrl: "https://ros-api-un7x.onrender.com/api/v1/health/live",
    repositoryStatusNote: "pnpm Monorepo (@ros/api, @ros/web, @ros/shared)",
    liveDemoStatusNote: "Live Demo (Staging)",
    caseStudyReady: true,
    caseStudyStatusNote: "Explore Case Study",
  },
  caseStudy: {
    presentationVariant: "fullstack-logistics",
    disclaimer:
      "Staging runs with mock external providers (AI, SMS, email, billing). Production cutover requires live Gemini, Twilio, Resend, Stripe, and Cloudflare R2 keys plus reverse-proxy log redaction for /q/* routes.",
    overview: {
      headline:
        "Full-stack, multi-tenant hospitality SaaS built in a pnpm TypeScript monorepo (@ros/api, @ros/web, @ros/shared).",
      paragraphs: [
        "Restaurant OS is a full-stack, multi-tenant SaaS platform built in a pnpm TypeScript monorepo (@ros/api, @ros/web, @ros/shared) for single- and multi-branch hospitality groups. It enforces strict tenant and branch isolation at the database layer using PostgreSQL Row-Level Security (FORCE ROW LEVEL SECURITY) with three separated database roles (ros_admin, ros_app, ros_platform) and distinct JWT authentication surfaces for tenant staff, platform administrators, shared KDS/waiter devices, and QR guest sessions.",
        "Real-time kitchen routing, waiter floor operations, and guest order tracking are powered by database-first PostgreSQL transactions paired with Socket.IO (/ws) over a Redis adapter, while deterministic shared contracts in @ros/shared guarantee consistent BigInt integer-cent pricing, tax/service-charge snapshots, and 4-state allergen safety classification across backend and frontend.",
      ],
      scopeMetadata: [
        { label: "Status", value: "Staging Live · Multi-Tenant SaaS (~95%)" },
        { label: "Monorepo", value: "@ros/api · @ros/web · @ros/shared" },
        { label: "DB Security", value: "3-Role PostgreSQL FORCE RLS" },
        { label: "Staging Cloud", value: "Vercel + Render Singapore + Redis" },
      ],
    },
    objectives: [
      "Enforce strict tenant and branch isolation at the database layer via PostgreSQL FORCE ROW LEVEL SECURITY across three separated database roles (ros_admin, ros_app, ros_platform).",
      "Support distinct JWT authentication surfaces for tenant staff, platform administrators, 256-bit X-Device-Token shared KDS/waiter tablets, and revocable SHA-256 QR guest sessions.",
      "Guarantee deterministic BigInt integer-cent pricing, tax/service-charge snapshots, and 4-state Big-14 allergen safety classification through shared @ros/shared contracts.",
      "Power real-time KDS station routing, loyalty/CRM automation, timezone-bucketed analytics, and /platform/tenants SaaS governance in a single modular monolith.",
    ],
    architecture: {
      heading: "Three-Role PostgreSQL RLS, @ros/shared Contracts & Socket.IO /ws",
      summary:
        "Restaurant OS pairs a Next.js 15.3 App Router frontend with a NestJS 11 modular monolith and shared @ros/shared package, backed by PostgreSQL 16 (FORCE ROW LEVEL SECURITY), Redis, and Socket.IO (/ws).",
      flowTitle: "RLS ISOLATION, ORDER PIPELINE & REAL-TIME SYNC",
      layers: [
        {
          id: "web",
          layer: "01 · Next.js 15.3 (App Router) & React 19",
          technology: "Next.js 15.3 · React 19 · Tailwind CSS 4 · socket.io-client · qrcode",
          responsibility:
            "Renders the QR guest storefront (/r/.../menu), Allergens AI drawer, live /kds ticket lanes, Waiter Floor, Tenant Operations Dashboard, and /platform/tenants governance console.",
          connectsTo: "Consumes NestJS REST endpoints & subscribes to Socket.IO /ws",
          tone: "blue",
        },
        {
          id: "api",
          layer: "02 · NestJS 11 API & @ros/shared Contracts",
          technology: "NestJS 11 · TypeScript 5.8 · Zod · Argon2id · jsonwebtoken · Helmet",
          responsibility:
            "Coordinates multi-surface auth, idempotent guest checkout (Idempotency-Key), BigInt integer-cent pricing, 4-state allergen evaluation, and formula-safe CSV exports.",
          connectsTo: "Executes transaction-local set_config under ros_app or ros_platform",
          tone: "violet",
        },
        {
          id: "db",
          layer: "03 · PostgreSQL 16 (Three-Role FORCE RLS)",
          technology: "PostgreSQL 16 · Prisma 6.19.3 · ros_app · ros_platform · ros_admin",
          responsibility:
            "Separates tenant-scoped queries (ros_app), column-restricted governance (ros_platform), and migrations (ros_admin) with SQLSTATE 42501 immutability triggers on audit and ledger tables.",
          connectsTo: "Commits atomic order numbers & triggers post-settlement loyalty accrual",
          tone: "emerald",
        },
        {
          id: "cache",
          layer: "04 · Redis, Socket.IO Adapter & Cloud Staging",
          technology: "Redis (ioredis, @socket.io/redis-adapter) · Vercel · Render Singapore · R2 SDK",
          responsibility:
            "Provides fail-closed PIN lockout, multi-instance Socket.IO /ws room sync, and containerized staging across Vercel (apps/web) and Render Singapore (apps/api, PostgreSQL, Redis).",
          connectsTo: "Syncs NEW/ACCEPTED/PREPARING/READY kitchen lanes in real time",
          tone: "neutral",
        },
      ],
      dataFlowSteps: [
        "Guest scans an opaque, revocable SHA-256-hashed QR token to open `/r/.../menu`, check Big-14 allergen classifications, and submit an idempotent order (`Idempotency-Key`).",
        "NestJS runs a transaction-local `set_config` under `ros_app` in PostgreSQL 16 (`FORCE ROW LEVEL SECURITY`), computes `BigInt` integer-cent totals, and commits an atomic order number.",
        "Post-commit events publish through Redis (`@socket.io/redis-adapter`) onto Socket.IO `/ws` to update KDS station lanes (`NEW` → `ACCEPTED` → `PREPARING` → `READY`), Waiter Floor, and guest tracking.",
        "Settlement triggers loyalty point accrual (`ROS-XXXX-XXXX`), while `/platform/tenants` and `/platform/plans` manage tenant provisioning, suspension, and tier quotas under `ros_platform`.",
      ],
    },
    technologyStack: [
      {
        name: "Backend: NestJS 11 & TypeScript 5.8",
        category: "API & Security",
        role: "Zod validation, Argon2id password/PIN hashing, jsonwebtoken auth surfaces, and Helmet security headers.",
      },
      {
        name: "Database & Cache: PostgreSQL 16 & Redis",
        category: "FORCE RLS & Real-Time",
        role: "PostgreSQL 16 (FORCE ROW LEVEL SECURITY), Prisma 6.19.3, and Redis (ioredis, @socket.io/redis-adapter).",
      },
      {
        name: "Frontend: Next.js 15.3 & React 19",
        category: "App Router & UI",
        role: "Tailwind CSS 4, lucide-react, socket.io-client live updates, and qrcode generation.",
      },
      {
        name: "Tooling & Testing: pnpm Monorepo",
        category: "Quality & CI",
        role: "pnpm workspace (@ros/shared), Jest + Supertest, node:test, ESLint 9, and GitHub Actions CI.",
      },
      {
        name: "Cloud (Staging): Vercel & Render Singapore",
        category: "Deployment & Storage SDK",
        role: "Vercel (apps/web), Render Singapore (apps/api, PostgreSQL, Redis), and Cloudflare R2 SDK.",
      },
    ],
    coreImplementation: {
      heading: "Core Implemented Subsystems (Security First)",
      areas: [
        {
          id: "three-role-rls",
          title: "1. Three-Role PostgreSQL RLS Isolation",
          summary:
            "Strict database-layer tenant and platform isolation via ros_app, ros_platform, and ros_admin.",
          details: [
            "ros_app scopes all tenant queries via transaction-local set_config, ros_platform enforces column-restricted platform governance, and ros_admin is reserved for migrations.",
            "Protected by SQLSTATE 42501 immutability triggers on audit and ledger tables.",
          ],
        },
        {
          id: "multi-branch-rbac",
          title: "2. Multi-Branch RBAC & Shared-Device PIN Switching",
          summary:
            "Per-branch role assignments, permission overrides, and paired KDS/Waiter tablet sessions.",
          details: [
            "Supports 256-bit X-Device-Token KDS/Waiter tablet pairing with Argon2id PIN switching.",
            "Backed by fail-closed Redis lockout protection against brute-force PIN attempts.",
          ],
        },
        {
          id: "qr-realtime",
          title: "3. QR Table Lifecycle & Real-Time Ordering Pipeline",
          summary:
            "Revocable SHA-256 QR tokens, idempotent guest checkout, and Socket.IO /ws station routing.",
          details: [
            "Enforces Idempotency-Key guest checkout, atomic order numbering, and KDS station routing.",
            "Syncs NEW / ACCEPTED / PREPARING / READY ticket lanes in real time over Socket.IO /ws.",
          ],
        },
        {
          id: "allergen-engine",
          title: "4. Deterministic 4-State Allergen Engine & AI Assistant",
          summary:
            "Evaluates Big-14 allergens from verified recipe records with anti-hallucination guardrails.",
          details: [
            "Classifies dishes into CONTAINS, FREE_FROM_VERIFIED, MAY_CONTAIN_CROSS_CONTACT, or UNKNOWN_UNVERIFIED.",
            "Prevents ungrounded LLM guesses on guest dietary and allergen questions.",
          ],
        },
        {
          id: "loyalty-crm-analytics",
          title: "5. Loyalty, CRM, Campaigns & Executive Analytics",
          summary:
            "Settlement-triggered loyalty accrual, consent-separated campaigns, and timezone-bucketed analytics.",
          details: [
            "Includes consent-separated SMS/email segmentation with public unsubscribe and formula-safe CSV exports.",
            "Handles subscription billing and usage quotas across tenant tiers.",
          ],
        },
        {
          id: "platform-governance",
          title: "6. Platform Governance Console",
          summary:
            "Interactive /platform/tenants and /platform/plans consoles for PLATFORM_SUPER_ADMIN.",
          details: [
            "Supports atomic tenant provisioning, suspension/reactivation, and live tier entitlement/quota customization.",
          ],
        },
      ],
    },
    challengesAndDecisions: {
      heading: "Architectural Trade-Offs & Technical Decisions",
      items: [
        {
          challenge:
            "Preventing cross-tenant data leaks and accidental privilege escalation across staff, platform admins, and guest sessions.",
          decision:
            "Enforce PostgreSQL FORCE ROW LEVEL SECURITY across three separated database roles (ros_app, ros_platform, ros_admin) with transaction-local set_config and SQLSTATE 42501 immutability triggers.",
          rationale:
            "Moves tenant isolation and audit immutability into the database engine rather than relying solely on application-layer WHERE clauses.",
        },
        {
          challenge:
            "Keeping integer-cent pricing, tax snapshots, and allergen safety states identical between NestJS and Next.js.",
          decision:
            "Centralize BigInt integer-cent pricing math and the 4-state Big-14 allergen classifier inside the shared @ros/shared workspace package.",
          rationale:
            "Eliminates drift between backend validation and frontend cart/allergen previews.",
        },
        {
          challenge:
            "Supporting shared kitchen and floor tablets without exposing full owner credentials or allowing brute-force PIN guessing.",
          decision:
            "Use 256-bit X-Device-Token tablet pairing with Argon2id PIN switching and fail-closed Redis lockout.",
          rationale:
            "Balances fast shift handoffs on shared devices with strong cryptographic device binding.",
        },
      ],
    },
    scopeMaturity: {
      tocLabel: "Staging & Readiness",
      eyebrow: "STAGING DEPLOYMENT & PRE-PRODUCTION CHECKLIST",
      heading: "Staging Live (~95%) vs. Production Cutover Requirements",
      implementedTitle: "STAGING LIVE (~95%)",
      futureTitle: "PRODUCTION CUTOVER REQUIREMENTS",
      futureTone: "blue",
      implemented: [
        "pnpm monorepo (@ros/api, @ros/web, @ros/shared) deployed on Vercel (apps/web) and Render Singapore (apps/api, PostgreSQL 16, Redis)",
        "Three-role PostgreSQL FORCE RLS (ros_app, ros_platform, ros_admin) + SQLSTATE 42501 immutability triggers",
        "256-bit X-Device-Token KDS/Waiter PIN switching, QR guest storefront (/r/.../menu), Socket.IO /ws & 4-state Big-14 allergen engine",
        "Loyalty, consent-separated CRM, executive analytics with formula-safe CSV exports & /platform/tenants governance",
      ],
      futureImprovements: [
        "Swap mock external providers for live Gemini, Twilio, Resend, Stripe, and Cloudflare R2 production keys",
        "Configure reverse-proxy log redaction for /q/* QR token routes",
      ],
    },
    workflowSchematic: {
      label: "Three-Role RLS, Real-Time Ordering & Platform Governance Pipeline",
      tag: "STAGING LIVE",
      stages: [
        {
          step: "01",
          title: "QR & Allergens",
          desc: "SHA-256 QR session & 4-state Big-14 allergen safety check",
        },
        {
          step: "02",
          title: "3-Role FORCE RLS",
          desc: "ros_app transaction-local set_config & BigInt cent commit",
        },
        {
          step: "03",
          title: "Socket.IO /ws",
          desc: "Redis-adapter live sync to /kds lanes & Waiter Floor",
        },
        {
          step: "04",
          title: "CRM & Governance",
          desc: "Loyalty accrual, analytics & /platform/tenants controls",
        },
      ],
    },
    visualsNote:
      "All five captures below were taken from the live Restaurant OS staging environment using synthetic tenant data (Atlas Kitchen — Downtown).",
  },
};
