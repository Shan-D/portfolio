import type { Project } from "../../types/portfolio";

export const supplyManagementProject: Project = {
  slug: "supply-management-system",
  projectNumber: "02",
  name: "Supply Management System",
  category: "Full-Stack Web Application / Inventory and Logistics",
  shortDescription:
    "A role-governed supply chain ledger and inventory reconciliation platform for tracking cross-border imports, downstream supplier distributions, and cloud-hosted compliance invoices.",
  homeLayout: "editorial-feature",
  status: {
    summaryLabel: "Completed · Deployed (~90%)",
    badges: [{ key: "completed", label: "Completed · Deployed (~90%)" }],
    parts: [
      {
        area: "React 19 + Tailwind CSS v4 Interface",
        state: "completed",
        summary:
          "~92% complete — KPI reconciliation dashboard, Registry CRUD directory, R2 invoice uploads, light/dark themes, and sandbox demo mode.",
      },
      {
        area: "Supabase PostgreSQL RLS, PL/pgSQL & Cloudflare R2",
        state: "completed",
        summary:
          "~88% complete — 7 RLS-protected tables, 3 SECURITY DEFINER audit triggers, and S3-compatible Cloudflare R2 document storage.",
      },
    ],
  },
  technologies: [
    "React 19",
    "Vite",
    "Tailwind CSS v4",
    "Supabase",
    "PostgreSQL RLS",
    "PL/pgSQL",
    "Cloudflare R2",
    "AWS SDK v3",
    "Railway",
  ],
  keyContributions: [
    "Three-tier RBAC (staff, admin, super_admin) enforced via PostgreSQL RLS across 7 tables",
    "Three SECURITY DEFINER PL/pgSQL triggers writing JSONB audit snapshots on mutations & role changes",
    "Real-time stock reconciliation (kg) with pre-dispatch validation & Cloudflare R2 invoice storage",
  ],
  screenshot: {
    src: "/images/projects/supply-management/sms-dashboard-1440.png",
    alt: "Supply Management System 1440x900 desktop dashboard showing sourced vs distributed stock balance KPIs (kg), importer reconciliation breakdown, and recent ledger activity",
    width: 1440,
    height: 900,
    caption:
      "Primary Inventory Reconciliation Dashboard (1440x900) — Real-time sourced, distributed, and net available stock balances (kg) with role-governed navigation.",
  },
  screenshots: [
    {
      src: "/images/projects/supply-management/sms-dashboard-1440.png",
      alt: "Supply Management System 1440x900 desktop dashboard showing sourced vs distributed stock balance KPIs (kg), importer reconciliation breakdown, and recent ledger activity",
      width: 1440,
      height: 900,
      caption:
        "Inventory Reconciliation Dashboard (1440x900) — Aggregate sourced volume, downstream distributions, and net available warehouse stock (kg) across importers and SKUs.",
    },
    {
      src: "/images/projects/supply-management/sms-transactions-1440.png",
      alt: "Supply Management System 1440x900 imports and distributions ledger view showing pre-dispatch stock validation, Cloudflare R2 PDF/image invoice attachments, and entity filters",
      width: 1440,
      height: 900,
      caption:
        "Transaction Ledger & R2 Invoice Pipeline (1440x900) — Import sourcing and supplier dispatch records with pre-dispatch negative-stock validation and Cloudflare R2 invoice links.",
    },
    {
      src: "/images/projects/supply-management/sms-mobile-390.png",
      alt: "Supply Management System 390x844 mobile responsive layout showing stacked stock KPIs, mobile navigation drawer trigger, and responsive transaction cards",
      width: 390,
      height: 844,
      caption:
        "Mobile Responsive View (390x844) — Vertically stacked KPI summary, slide-over navigation drawer support, and persistent Light/Dark theme controls.",
    },
  ],
  conceptVisual: {
    badgeLabel: "Direct BaaS + Cloudflare R2 Architecture",
    title: "React 19 Client ↔ Supabase RLS ↔ R2",
    subtitle:
      "Client-to-BaaS ledger enforced by PostgreSQL RLS, PL/pgSQL triggers, and S3-compatible R2 storage.",
    nodes: [
      {
        id: "client",
        label: "React 19 + Vite UI [~92%]",
        shortLabel: "React 19 + Tailwind v4",
        detail: "RBAC views, Registry CRUD & R2 invoice uploads",
        tone: "blue",
      },
      {
        id: "supabase",
        label: "Supabase PostgreSQL RLS + PL/pgSQL",
        shortLabel: "7 RLS Tables + 3 Triggers",
        detail: "staff/admin/super_admin enforcement & JSONB audit logs",
        tone: "emerald",
      },
      {
        id: "r2",
        label: "Cloudflare R2 + Railway",
        shortLabel: "R2 Invoice Objects (AWS SDK)",
        detail: "PDF & image compliance invoices linked to ledger rows",
        tone: "neutral",
      },
    ],
    footerNote:
      "Completed · Deployed (~90%) — real application screenshots captured below.",
  },
  links: {
    repositoryUrl: undefined,
    liveDemoUrl: undefined,
    repositoryStatusNote: "Repository link not yet published",
    caseStudyReady: true,
    caseStudyStatusNote: "Explore Case Study",
  },
  caseStudy: {
    presentationVariant: "fullstack-logistics",
    overview: {
      headline:
        "Role-governed supply chain ledger and inventory reconciliation platform built directly on React 19, Supabase PostgreSQL RLS, and Cloudflare R2.",
      paragraphs: [
        "The Supply Management System is a full-stack web application engineered to track raw material imports, reconcile warehouse stock balances in kilograms, and trace downstream dispatches to manufacturing suppliers. Built on React, Vite, and Supabase PostgreSQL, the platform enforces three-tier Role-Based Access Control (staff, admin, super_admin) at both the interface layer and database layer via Row-Level Security (RLS) policies.",
        "Every ledger mutation and privilege change is captured automatically by PostgreSQL SECURITY DEFINER triggers into a structured JSONB audit trail, while supporting PDF and image invoices are uploaded to S3-compatible Cloudflare R2 object storage and linked directly to transaction records.",
      ],
      scopeMetadata: [
        { label: "Overall Completion", value: "Completed · Deployed (~90%)" },
        { label: "Frontend & UI", value: "~92% (React 19 · Tailwind v4)" },
        { label: "Backend & Storage", value: "~88% (PostgreSQL RLS · R2)" },
        { label: "RBAC Tiers", value: "staff · admin · super_admin" },
      ],
    },
    objectives: [
      "Compute aggregate sourced volume, distributed volume, and net available warehouse stock (kg) per importer and SKU with strict pre-dispatch negative-stock validation.",
      "Enforce three-tier Role-Based Access Control (staff, admin, super_admin) consistently across UI controls and PostgreSQL RLS policies over 7 relational tables.",
      "Capture every INSERT, UPDATE, DELETE, and ROLE_CHANGE mutation automatically via SECURITY DEFINER PL/pgSQL triggers into a JSONB audit trail.",
      "Attach S3-compatible Cloudflare R2 compliance invoices (PDF and image files) directly to sourcing and dispatch ledger records.",
    ],
    architecture: {
      heading: "Direct Client-to-BaaS Architecture: React 19, PostgreSQL RLS & Cloudflare R2",
      summary:
        "Rather than introducing a redundant middleware server, the platform uses a direct client-to-BaaS architecture where Supabase PostgreSQL Row-Level Security and PL/pgSQL triggers act as the authoritative authorization, stock-integrity, and audit boundary alongside Cloudflare R2 object storage.",
      flowTitle: "LEDGER MUTATION, RLS ENFORCEMENT & R2 INVOICE FLOW",
      layers: [
        {
          id: "client",
          layer: "01 · React 19 + Vite Interface [~92%]",
          technology: "React 19 · Vite · Tailwind CSS v4",
          responsibility:
            "Renders KPI stock reconciliation dashboards, searchable Importer/Supplier Registry CRUD views (`Registry.jsx`), Light/Dark theme controls, mobile drawer, and `localStorage` sandbox demo mode.",
          connectsTo: "Issues authenticated Supabase queries & R2 invoice uploads",
          tone: "blue",
        },
        {
          id: "rls-db",
          layer: "02 · Supabase PostgreSQL & RLS [7 Tables]",
          technology: "Supabase · PostgreSQL RLS",
          responsibility:
            "Governs `profiles`, `importers`, `suppliers`, `goods`, `imports`, `distributions`, and `audit_logs`, enforcing `ON DELETE RESTRICT` referential integrity and protecting `super_admin` accounts from non-Super Admins.",
          connectsTo: "Executes PL/pgSQL audit triggers on every row mutation",
          tone: "emerald",
        },
        {
          id: "triggers",
          layer: "03 · PL/pgSQL Audit Matrix [3 Triggers]",
          technology: "PL/pgSQL · SECURITY DEFINER",
          responsibility:
            "Automatically fires `handle_new_user()`, `log_database_adjustment()`, and `log_profile_role_change()` to persist JSONB parameter snapshots for every `INSERT`, `UPDATE`, `DELETE`, and `ROLE_CHANGE`.",
          connectsTo: "Exposes searchable audit logs in Administrative Control",
          tone: "violet",
        },
        {
          id: "storage",
          layer: "04 · Cloudflare R2 & Railway Hosting",
          technology: "Cloudflare R2 · AWS SDK v3 (`r2Client.js`) · Railway",
          responsibility:
            "Uploads PDF and image sourcing/dispatch invoices via `@aws-sdk/client-s3` directly inside shipment forms, linking retrievable object keys to transaction rows while serving the app on Railway.",
          connectsTo: "Pairs relational ledger rows with durable compliance documents",
          tone: "neutral",
        },
      ],
      dataFlowSteps: [
        "Authenticated user (`staff`, `admin`, or `super_admin`) submits an import or supplier dispatch form alongside an optional PDF/image compliance invoice.",
        "Pre-dispatch client validation computes net available stock (kg) per importer and SKU, blocking outbound dispatches or import edits that would push balances negative.",
        "`r2Client.js` uploads the invoice document to Cloudflare R2 via `@aws-sdk/client-s3` and attaches the resulting document link to the transaction payload.",
        "Supabase PostgreSQL evaluates RLS policies across the 7 relational tables and fires `SECURITY DEFINER` triggers to write JSONB snapshots into `audit_logs`.",
      ],
    },
    relationalSchema: {
      title: "RELATIONAL LEDGER & AUDIT SCHEMA (7 RLS TABLES)",
      subtitle:
        "PostgreSQL tables governed by Row-Level Security, ON DELETE RESTRICT foreign keys, and three SECURITY DEFINER PL/pgSQL triggers.",
      entities: [
        {
          entity: "profiles & audit_logs",
          role: "Three-tier RBAC (`staff`, `admin`, `super_admin`) + JSONB mutation & role-change audit matrix.",
          keyFields: ["role", "user_id", "action_type", "jsonb_snapshot"],
          linksTo: "Triggered by log_database_adjustment() & log_profile_role_change()",
          tone: "violet",
        },
        {
          entity: "importers, suppliers & goods",
          role: "Master entity registry (`Registry.jsx`) with ON DELETE RESTRICT referential checks.",
          keyFields: ["importer_id", "supplier_id", "sku_id", "unit_kg"],
          linksTo: "Referenced by imports & distributions",
          tone: "blue",
        },
        {
          entity: "imports & distributions",
          role: "Sourced import intake & downstream supplier dispatch ledger with R2 invoice links.",
          keyFields: ["quantity_kg", "r2_document_key", "net_stock_kg", "created_by"],
          linksTo: "Reconciles warehouse stock (kg) & R2 compliance documents",
          tone: "emerald",
        },
      ],
    },
    technologyStack: [
      {
        name: "React 19 & Vite",
        category: "Frontend Application (~92%)",
        role: "Drives the KPI reconciliation dashboard, Registry CRUD views, shipment forms, and `localStorage` sandbox demo mode.",
      },
      {
        name: "Tailwind CSS v4",
        category: "Responsive & Multi-Theme UI",
        role: "Provides persistent Light/Dark theming, mobile slide-over navigation drawer, and high-density tabular layouts.",
      },
      {
        name: "Supabase & PostgreSQL RLS",
        category: "Relational Database & Auth (~88%)",
        role: "Enforces three-tier RBAC across 7 relational tables (`profiles`, `importers`, `suppliers`, `goods`, `imports`, `distributions`, `audit_logs`).",
      },
      {
        name: "PL/pgSQL (`SECURITY DEFINER`)",
        category: "Automated Audit Triggers",
        role: "Runs `handle_new_user()`, `log_database_adjustment()`, and `log_profile_role_change()` to capture JSONB audit snapshots.",
      },
      {
        name: "Cloudflare R2 & AWS SDK v3",
        category: "Object Storage (`r2Client.js`)",
        role: "Uploads PDF and image invoices via `@aws-sdk/client-s3` and attaches retrievable document links to ledger rows.",
      },
      {
        name: "Railway",
        category: "Production Hosting",
        role: "Hosts the deployed Supply Management System build alongside managed environment configuration.",
      },
    ],
    coreImplementation: {
      heading: "Core Implemented Engineering Modules (~90% Complete)",
      areas: [
        {
          id: "stock-reconciliation",
          title: "Real-Time Stock Balance & Pre-Dispatch Validation",
          summary:
            "Computes aggregate sourced, distributed, and net available warehouse stock (kg) per importer and SKU.",
          details: [
            "Blocks outbound distribution entries or import edits that would result in negative warehouse stock balances.",
            "Surfaces net stock KPIs and importer/SKU breakdowns on the primary dashboard.",
          ],
        },
        {
          id: "three-tier-rbac",
          title: "Three-Tier RBAC & PostgreSQL RLS Enforcement",
          summary:
            "Separates operational entry (`staff`), analytical oversight (`admin`), and system overrides (`super_admin`).",
          details: [
            "Enforced at both the UI layer and PostgreSQL RLS layer across 7 tables.",
            "Prevents non-Super Admins from creating, modifying, or deleting Super Admin accounts.",
          ],
        },
        {
          id: "plpgsql-audit",
          title: "Automated PL/pgSQL Audit Trail Matrix & Registry CRUD",
          summary:
            "Three `SECURITY DEFINER` database triggers capture `INSERT`, `UPDATE`, `DELETE`, and `ROLE_CHANGE` JSONB snapshots.",
          details: [
            "`handle_new_user()`, `log_database_adjustment()`, and `log_profile_role_change()` feed the Administrative Control audit inspector.",
            "`Registry.jsx` provides searchable Importer/Supplier directories with live drill-downs, inline editing, and `ON DELETE RESTRICT` dependency checks.",
          ],
        },
        {
          id: "r2-invoice-pipeline",
          title: "Cloudflare R2 Invoice Pipeline & Responsive Multi-Theme UI",
          summary:
            "S3-compatible `@aws-sdk/client-s3` invoice uploads (`r2Client.js`), Light/Dark themes, and sandbox demo mode.",
          details: [
            "Uploads PDF and image invoices directly inside shipment forms and links them to ledger rows.",
            "Includes a mobile slide-over drawer and automatic `localStorage`-backed sandbox mode for credential-free walkthroughs.",
          ],
        },
      ],
    },
    challengesAndDecisions: {
      heading: "Engineering Challenges & Technical Decisions",
      items: [
        {
          challenge:
            "Preventing privilege escalation or unauthorized ledger edits in a direct client-to-Supabase architecture.",
          decision:
            "Enforce three-tier RBAC (`staff`, `admin`, `super_admin`) in PostgreSQL Row-Level Security across all 7 tables and protect `super_admin` rows explicitly.",
          rationale:
            "Makes the database itself the authoritative security boundary rather than relying on client UI hiding.",
        },
        {
          challenge:
            "Maintaining an immutable audit trail without relying on fragile client-side logging calls.",
          decision:
            "Attach three `SECURITY DEFINER` PL/pgSQL triggers to capture every `INSERT`, `UPDATE`, `DELETE`, and `ROLE_CHANGE` with full JSONB snapshots.",
          rationale:
            "Guarantees every data mutation and role adjustment is recorded atomically inside the database transaction.",
        },
        {
          challenge:
            "Avoiding deletion of importers or suppliers that already have historical stock ledger transactions.",
          decision:
            "Enforce `ON DELETE RESTRICT` foreign keys paired with pre-delete dependency checks in `Registry.jsx`.",
          rationale:
            "Preserves historical kilogram reconciliation integrity while giving operators clear feedback.",
        },
      ],
    },
    scopeMaturity: {
      tocLabel: "Completion (~90%)",
      eyebrow: "COMPLETION BREAKDOWN (~90% OVERALL)",
      heading: "Completed Production Scope vs. Optional Phase-2 Hardening (~10%)",
      implementedTitle: "COMPLETED & DEPLOYED (~90%)",
      futureTitle: "OPTIONAL PHASE-2 HARDENING (~10%)",
      futureTone: "blue",
      implemented: [
        "Real-time stock balance reconciliation (kg) with pre-dispatch negative-stock validation",
        "Three-tier RBAC (`staff`, `admin`, `super_admin`) enforced via PostgreSQL RLS across 7 tables",
        "Automated PL/pgSQL audit trail (`handle_new_user`, `log_database_adjustment`, `log_profile_role_change`) with JSONB snapshots",
        "Cloudflare R2 S3-compatible PDF/image invoice uploads (`r2Client.js`), `Registry.jsx` CRUD, Light/Dark themes & sandbox demo mode",
      ],
      futureImprovements: [
        "Server-side presigned Cloudflare R2 PUT URLs via Supabase Edge Function (moving R2 credentials off client env vars)",
        "Database-level atomic stock locking via PostgreSQL RPC/trigger to prevent race conditions under concurrent dispatches",
        "Ledger CSV/PDF export, server-side pagination, and automated unit/E2E regression tests",
      ],
    },
    workflowSchematic: {
      label: "Client-to-BaaS Ledger, RLS Audit & R2 Storage Pipeline",
      tag: "SYSTEM FLOW",
      stages: [
        {
          step: "01",
          title: "Role Check",
          desc: "staff / admin / super_admin UI + PostgreSQL RLS enforcement",
        },
        {
          step: "02",
          title: "Stock Validation",
          desc: "Pre-dispatch kg balance check blocks negative inventory",
        },
        {
          step: "03",
          title: "R2 Invoice Upload",
          desc: "PDF & image compliance files uploaded via AWS SDK v3",
        },
        {
          step: "04",
          title: "PL/pgSQL Audit",
          desc: "SECURITY DEFINER triggers persist JSONB audit snapshots",
        },
      ],
    },
    visualsNote:
      "All three captures below were taken against the Supply Management System UI, illustrating the 1440×900 inventory reconciliation dashboard, the transactions & Cloudflare R2 invoice ledger, and the 390×844 mobile responsive layout.",
  },
};
