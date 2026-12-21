import type { Project } from "../../types/portfolio";

export const restaurantOsProject: Project = {
  slug: "restaurant-os",
  projectNumber: "05",
  name: "Restaurant OS",
  category: "Multi-Tenant SaaS / Hospitality Operations & AI",
  shortDescription:
    "A commercial multi-tenant SaaS operating system unifying zero-app QR table ordering, real-time Socket.IO kitchen & waiter consoles, grounded AI allergen guidance, loyalty rewards, and consent-first CRM automation.",
  homeLayout: "flagship-split",
  status: {
    summaryLabel: "Completed · Phases 1–6",
    badges: [
      { key: "completed", label: "Completed" },
      { key: "production-ready", label: "Phases 1–6 Merged" },
    ],
    parts: [
      {
        area: "Next.js 15 App Router Web & PWA Surfaces",
        state: "completed",
        summary:
          "Customer QR ordering, grounded AI allergen chat, loyalty wallet, and Admin/KDS/Waiter/Platform consoles built with React 19, TypeScript, Tailwind CSS v4, and shadcn/ui.",
      },
      {
        area: "NestJS 11 Modular Monolith & PostgreSQL RLS",
        state: "completed",
        summary:
          "53 public tables (48 with FORCE ROW LEVEL SECURITY), 16 Prisma migrations, Socket.IO /ws Redis adapter, BullMQ campaigns, and Stripe/mock billing.",
      },
    ],
  },
  technologies: [
    "Next.js 15",
    "React 19",
    "TypeScript",
    "Tailwind CSS v4",
    "NestJS 11",
    "PostgreSQL RLS",
    "Prisma",
    "Socket.IO",
    "Redis",
    "BullMQ",
    "Cloudflare R2",
    "Docker",
  ],
  keyContributions: [
    "Multi-tenant modular monolith across 53 PostgreSQL tables (48 FORCE RLS) with Argon2id + JWT rotating refresh auth and staff RBAC",
    "Zero-app QR table ordering, INT4 server-side pricing, and Socket.IO /ws Redis-backed KDS & Waiter real-time synchronization",
    "Grounded Big-14 AI allergen assistant, ROS-XXXX-XXXX loyalty rewards, BullMQ consent-first CRM campaigns, and Stripe webhook billing",
  ],
  conceptVisual: {
    badgeLabel: "Multi-Tenant SaaS Modular Monolith",
    title: "Next.js 15 ↔ NestJS 11 ↔ PostgreSQL FORCE RLS",
    subtitle:
      "53 PostgreSQL tables (48 FORCE RLS), Socket.IO /ws Redis adapter, BullMQ workers, and Cloudflare R2 media verification.",
    nodes: [
      {
        id: "web",
        label: "Next.js 15 + React 19 PWA",
        shortLabel: "QR Ordering · KDS · Waiter · Admin",
        detail: "Zero-app guest ordering, AI chat & live consoles",
        tone: "blue",
      },
      {
        id: "api",
        label: "NestJS 11 Modular Monolith",
        shortLabel: "Socket.IO /ws · BullMQ · Prisma",
        detail: "Argon2id auth, INT4 pricing & allergen classifier",
        tone: "violet",
      },
      {
        id: "data",
        label: "PostgreSQL + Redis + R2",
        shortLabel: "53 Tables · 48 FORCE RLS",
        detail: "3-role DB isolation, queues & verified uploads",
        tone: "emerald",
      },
    ],
    footerNote:
      "Concept Architecture Schematic — Phases 1–6 Complete (Screenshots Pending).",
  },
  links: {
    repositoryUrl:
      "https://github.com/Shan-D/All-in-One-Restaurant-Operating-System-ROS-",
    liveDemoUrl: undefined,
    repositoryStatusNote: "Full-Stack Monorepo (Phases 1–6 Merged)",
    caseStudyReady: true,
    caseStudyStatusNote: "Explore Case Study",
  },
  caseStudy: {
    presentationVariant: "fullstack-logistics",
    overview: {
      headline:
        "Commercial multi-tenant restaurant SaaS unifying QR ordering, real-time KDS/waiter dispatch, grounded AI allergen safety, loyalty, and CRM.",
      paragraphs: [
        "Restaurant OS is a solo-engineered, multi-tenant Software-as-a-Service platform built as a NestJS 11 + Next.js 15 modular monolith. Instead of stitching together separate QR menus, kitchen tablets, loyalty apps, and marketing tools, it brings guest table ordering, station-routed Kitchen Display Systems (KDS), waiter service coordination, grounded AI food and allergen assistance, loyalty rewards, and consent-first CRM automation into one tenant-isolated system.",
        "Across Phases 1–6 (P1-01 through P6-05 plus P1-05 and P1-08 security hardening), the platform establishes a 53-table PostgreSQL schema with 48 FORCE ROW LEVEL SECURITY tables, 16 Prisma migrations, database-first order persistence before Socket.IO dispatch, deterministic Big-14 allergen classification, BullMQ background campaigns, and timezone-aware executive analytics with Stripe billing.",
      ],
      scopeMetadata: [
        { label: "Completion", value: "Phases 1–6 Complete (Merged on main)" },
        { label: "Database", value: "53 Tables · 48 FORCE RLS · 16 Migrations" },
        { label: "Architecture", value: "Next.js 15 + NestJS 11 Modular Monolith" },
        { label: "Development", value: "Solo Developer · Docker + VPS Ready" },
      ],
    },
    objectives: [
      "Guarantee strict multi-tenant data isolation via PostgreSQL 3-role FORCE ROW LEVEL SECURITY alongside Argon2id + JWT rotating refresh authentication and staff RBAC.",
      "Deliver zero-app QR table ordering with INT4 server-side pricing, idempotent order submission, cancellation windows, and Socket.IO /ws Redis-backed KDS & Waiter sync.",
      "Provide a grounded Guest AI Food Assistant backed by Big-14 ingredient catalogs, branch cross-contact overrides, and a deterministic 4-state allergen safety classifier.",
      "Integrate post-order loyalty rewards (ROS-XXXX-XXXX), consent-first BullMQ SMS/Email campaigns with HMAC STOP/START webhooks, and timezone-aware analytics with Stripe billing.",
    ],
    architecture: {
      heading: "Modular Monolith, 3-Role PostgreSQL RLS & Real-Time Redis Bus",
      summary:
        "Restaurant OS avoids premature microservice overhead by structuring NestJS 11 into clear domain modules sharing a Prisma + PostgreSQL transactional store (53 tables, 48 FORCE RLS), Redis-backed Socket.IO /ws rooms, BullMQ job queues, and Cloudflare R2 media verification.",
      flowTitle: "QR ORDERING, KDS DISPATCH, AI SAFETY & CRM PIPELINE",
      layers: [
        {
          id: "web",
          layer: "01 · Next.js 15 App Router & PWA Surfaces",
          technology: "Next.js 15 · React 19 · TypeScript · Tailwind CSS v4 · shadcn/ui",
          responsibility:
            "Serves zero-app guest QR menus, AI allergen chat, loyalty wallet, shared-device PIN switching, and real-time KDS, Waiter, Admin, and Platform consoles.",
          connectsTo: "Calls NestJS REST endpoints & subscribes to Socket.IO /ws",
          tone: "blue",
        },
        {
          id: "api",
          layer: "02 · NestJS 11 Modular Monolith & Real-Time Gateway",
          technology: "NestJS 11 · Prisma 6 · Socket.IO · Argon2id · Zod",
          responsibility:
            "Enforces tenant/station scopes, INT4 pricing, idempotent order submission, deterministic 4-state allergen safety classification, and formula-safe CSV exports.",
          connectsTo: "Persists transactions in PostgreSQL & publishes events via Redis",
          tone: "violet",
        },
        {
          id: "db",
          layer: "03 · PostgreSQL (53 Tables · 48 FORCE RLS)",
          technology: "PostgreSQL 16 · 3-Role FORCE RLS · 16 Migrations",
          responsibility:
            "Isolates menus, tables, staff, orders, Big-14 allergen catalogs, loyalty grants, CRM consent records, audit logs, and BigInt analytics per tenant.",
          connectsTo: "Acts as system-of-record prior to any Socket.IO or BullMQ dispatch",
          tone: "emerald",
        },
        {
          id: "infra",
          layer: "04 · Redis, BullMQ, Cloudflare R2 & Stripe",
          technology: "Redis 7 · BullMQ · Cloudflare R2 (AWS SDK) · Stripe",
          responsibility:
            "Coordinates multi-instance Socket.IO rooms, consent-first SMS/email campaign workers, HMAC STOP/START webhooks, verified R2 image uploads, and Stripe billing sync.",
          connectsTo: "Hardened with Cache-Control: no-store & strict TRUST_PROXY CIDR parsing",
          tone: "neutral",
        },
      ],
      dataFlowSteps: [
        "Guest scans a table QR code to open a scoped session in Next.js 15, browse the menu, or query the grounded AI Food Assistant (`POST /api/v1/guest/ai/chat`) backed by Big-14 allergen records.",
        "Submitting an order runs server-side INT4 pricing and idempotency checks, persisting the order in PostgreSQL under tenant FORCE RLS before emitting Socket.IO `/ws` events.",
        "Station-routed Kitchen Display Systems (KDS) and Waiter consoles receive live updates via the Redis adapter with full state recovery on reconnect.",
        "Post-order settlement triggers loyalty reward issuance (`ROS-XXXX-XXXX`), while BullMQ dispatches consent-verified CRM campaigns and Stripe webhooks sync subscription state.",
      ],
    },
    technologyStack: [
      {
        name: "Next.js 15, React 19 & TypeScript",
        category: "Frontend & PWA Surfaces",
        role: "Powers customer QR ordering, KDS, Waiter, Admin, and Platform portals with Tailwind CSS v4 and shadcn/ui.",
      },
      {
        name: "NestJS 11 & Prisma 6",
        category: "Modular Monolith API",
        role: "Enforces domain module boundaries, Zod validation, INT4 pricing, and type-safe PostgreSQL access.",
      },
      {
        name: "PostgreSQL 16 (53 Tables · 48 FORCE RLS)",
        category: "Multi-Tenant Persistence",
        role: "Provides 3-role Row-Level Security defense-in-depth, 16 migrations, and 14 canonical Big-14 allergen seeds.",
      },
      {
        name: "Socket.IO, Redis 7 & BullMQ",
        category: "Real-Time & Background Jobs",
        role: "Handles tenant/station `/ws` rooms, reconnect recovery, and consent-compliant SMS/email campaign workers.",
      },
      {
        name: "Cloudflare R2 & Stripe",
        category: "Media Storage & Billing",
        role: "Stores verified menu/QR assets (`ON DELETE RESTRICT`) and handles idempotent subscription webhooks.",
      },
      {
        name: "Docker, Jest & Supertest",
        category: "Testing & Deployment",
        role: "Runs unit, RLS integration (`test:integration`), and fresh-DB verification (`db:verify:fresh`) in containerized CI.",
      },
    ],
    coreImplementation: {
      heading: "Core Implemented Subsystems (Phases 1–6)",
      areas: [
        {
          id: "rls-auth",
          title: "3-Role PostgreSQL FORCE RLS & Auth Hardening",
          summary:
            "Database-enforced tenant isolation across 48 FORCE RLS tables paired with Argon2id + rotating JWT refresh auth.",
          details: [
            "Implements Platform Admin provisioning, plan entitlements, Staff RBAC, shared-device PIN switching, and immutable audit logs.",
            "Hardened with `Cache-Control: no-store` on signed URLs, strict `TRUST_PROXY` CIDR parsing, and QR log-redaction guides.",
          ],
        },
        {
          id: "qr-kds",
          title: "Zero-App QR Ordering & Real-Time KDS / Waiter Consoles",
          summary:
            "Database-first order persistence with INT4 server-side pricing and Socket.IO `/ws` Redis-backed live dispatch.",
          details: [
            "Supports QR session issuance, idempotent guest ordering, timed cancellation windows, and waiter service requests.",
            "Routes order tickets to station-scoped KDS displays and waiter dashboards with automatic state recovery.",
          ],
        },
        {
          id: "ai-allergen",
          title: "Grounded Guest AI Food & Allergen Assistant",
          summary:
            "Safety-first LLM chat (`POST /api/v1/guest/ai/chat`) constrained to verified Big-14 ingredient and cross-contact data.",
          details: [
            "Combines branch-level cross-contact overrides with a deterministic 4-state allergen safety classifier.",
            "Prevents ungrounded hallucinations on dietary and allergen queries.",
          ],
        },
        {
          id: "loyalty-crm",
          title: "Loyalty Rewards, BullMQ CRM & Executive Analytics",
          summary:
            "End-to-end retention engine, consent-first SMS/email automation, and timezone-aware `BigInt` revenue analytics.",
          details: [
            "Issues `ROS-XXXX-XXXX` loyalty rewards on settlement, manages `/unsubscribe/[token]`, and verifies HMAC SMS `STOP`/`START` webhooks.",
            "Exports formula-safe CSV reports and syncs `mock` / `stripe` billing via idempotent Stripe webhooks.",
          ],
        },
      ],
    },
    challengesAndDecisions: {
      heading: "Architectural Trade-Offs & Technical Decisions",
      items: [
        {
          challenge:
            "Shipping a 6-phase multi-tenant SaaS as a solo developer without microservice deployment and network-hop overhead.",
          decision:
            "Adopt a NestJS 11 modular monolith backed by PostgreSQL 3-role `FORCE ROW LEVEL SECURITY` across 48 tenant tables.",
          rationale:
            "Preserves strict module boundaries and database-level tenant isolation while keeping builds, tests, and Docker deployments fast.",
        },
        {
          challenge:
            "Preventing unsafe or hallucinated allergen guidance when integrating conversational AI into guest menu ordering.",
          decision:
            "Run a deterministic 4-state allergen safety classifier over Big-14 ingredient catalogs and branch cross-contact overrides before formatting AI responses.",
          rationale:
            "Ensures safety-critical dietary decisions come from structured restaurant records rather than probabilistic LLM guesses.",
        },
        {
          challenge:
            "Keeping live KDS/Waiter screens synchronized without losing orders during socket reconnects or server restarts.",
          decision:
            "Commit orders to PostgreSQL first under idempotency keys, then broadcast via the Redis-backed Socket.IO `/ws` adapter.",
          rationale:
            "Guarantees zero lost orders and deterministic state recovery when kitchen tablets reconnect.",
        },
      ],
    },
    scopeMaturity: {
      tocLabel: "Phases 1–6 Scope",
      eyebrow: "PROJECT COMPLETION & PRE-PRODUCTION CHECKLIST",
      heading: "Phases 1–6 Complete (Merged on main) vs. Pre-Production Ops",
      implementedTitle: "COMPLETED PHASES (P1-01 — P6-05 + HARDENING)",
      futureTitle: "PRE-PRODUCTION OPS PENDING",
      futureTone: "blue",
      implemented: [
        "Phase 1 & 2: 53-table PostgreSQL schema (48 FORCE RLS), Argon2id/JWT auth, RBAC, QR ordering, INT4 pricing, KDS/Waiter consoles & Socket.IO `/ws`",
        "Phase 3 & 4: Big-14 allergen catalog, deterministic 4-state classifier, grounded Guest AI chat & `ROS-XXXX-XXXX` loyalty wallet",
        "Phase 5 & 6: Consent-first BullMQ SMS/email campaigns, HMAC `STOP`/`START` webhooks, `BigInt` analytics, formula-safe CSV & Stripe billing",
        "Hardening (P1-05 & P1-08): `Cache-Control: no-store`, out-of-transaction `verifyUploadedImage`, `ON DELETE RESTRICT` media FK & strict `TRUST_PROXY` CIDR parsing",
      ],
      futureImprovements: [
        "Execute live staging Cloudflare R2 presigned upload smoke test (`P1-05`)",
        "Configure production reverse-proxy `TRUST_PROXY` headers & QR log-redaction rules (`P1-08`)",
        "Capture live staging UI screenshots for the portfolio gallery",
      ],
    },
    workflowSchematic: {
      label: "QR Ordering, KDS Dispatch, AI Safety & Retention Pipeline",
      tag: "MODULAR MONOLITH",
      stages: [
        {
          step: "01",
          title: "QR Session & AI",
          desc: "Zero-app menu & Big-14 deterministic allergen chat",
        },
        {
          step: "02",
          title: "PostgreSQL RLS",
          desc: "INT4 pricing & 48 FORCE RLS tenant-isolated commit",
        },
        {
          step: "03",
          title: "Socket.IO /ws",
          desc: "Redis-backed live dispatch to KDS & Waiter consoles",
        },
        {
          step: "04",
          title: "Loyalty & CRM",
          desc: "ROS rewards, BullMQ campaigns & Stripe billing",
        },
      ],
    },
    visualsNote:
      "Concept architecture schematic shown above; live staging UI screenshots will be added after pre-production R2 and proxy deployment checks.",
  },
};
