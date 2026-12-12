import type { Project } from "../../types/portfolio";

export const supplyManagementProject: Project = {
  slug: "supply-management-system",
  projectNumber: "02",
  name: "Supply Management System",
  category: "Full-Stack Web Application / Inventory and Logistics",
  shortDescription:
    "A full-stack web application designed to track importer and supplier inventory transactions, incorporating role-based access control and cloud document storage.",
  homeLayout: "editorial-feature",
  status: {
    summaryLabel: "Completed",
    badges: [{ key: "completed", label: "Completed" }],
  },
  technologies: [
    "React",
    "Vite",
    "Node.js",
    "Supabase",
    "Cloudflare R2",
    "Railway",
  ],
  keyContributions: [
    "Role-based access control across importer and supplier workflows",
    "Relational inventory ledger on Supabase with Node.js API",
    "Cloudflare R2 transaction document storage deployed via Railway",
  ],
  conceptVisual: {
    badgeLabel: "Concept Visual — Screenshot Pending",
    title: "RBAC Inventory & Document Pipeline",
    subtitle: "Full-stack inventory tracking across client, API, relational DB, and R2 documents.",
    nodes: [
      {
        id: "ui",
        label: "React + Vite Interface",
        shortLabel: "React + Vite Client",
        detail: "Role-gated inventory & transaction views",
        tone: "blue",
      },
      {
        id: "backend",
        label: "Node.js API (Railway)",
        shortLabel: "Node.js RBAC API",
        detail: "Access control & transaction endpoints",
        tone: "violet",
      },
      {
        id: "data",
        label: "Supabase + Cloudflare R2",
        shortLabel: "Supabase + R2 Docs",
        detail: "Inventory ledger & document buckets",
        tone: "neutral",
      },
    ],
    footerNote: "Concept schematic shown until genuine interface screenshots are supplied.",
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
        "Full-stack inventory and transaction coordination linking importer workflows, supplier records, role-based authorization, and cloud document storage.",
      paragraphs: [
        "Supply Management System is a completed full-stack web application built to track inventory movements and commercial transactions between importers and suppliers.",
        "Because logistics and inventory records involve distinct operational responsibilities and supporting documentation, the architecture pairs a responsive React + Vite client with a Node.js REST API hosted on Railway, relational inventory modeling in Supabase, and Cloudflare R2 object storage for transaction records.",
      ],
      scopeMetadata: [
        { label: "Project Type", value: "Full-Stack Web Application / Inventory & Logistics" },
        { label: "Delivery Status", value: "Completed" },
        { label: "Frontend Stack", value: "React · Vite" },
        { label: "Backend & Cloud", value: "Node.js · Supabase · Cloudflare R2 · Railway" },
      ],
    },
    objectives: [
      "Track inventory stock and transactions cleanly between importer and supplier entities.",
      "Enforce Role-Based Access Control (RBAC) so operational actions match each user's assigned permissions.",
      "Model relational inventory, party, and transaction records consistently without duplicating document blobs inside SQL tables.",
      "Attach and retrieve supporting transaction documents securely through Cloudflare R2 cloud object storage.",
      "Maintain predictable client-side state across data-heavy tables, filters, and transaction entry forms.",
    ],
    architecture: {
      heading: "Full-Stack Web, RBAC API, Relational Ledger & Cloud Storage",
      summary:
        "The platform separates presentation, authorization, relational state, and binary document storage across three coordinated operational planes hosted via Railway, Supabase, and Cloudflare R2.",
      flowTitle: "RBAC & TRANSACTION DATA FLOW",
      layers: [
        {
          id: "frontend",
          layer: "01 · Web Interface & State",
          technology: "React · Vite",
          responsibility:
            "Presents data-heavy inventory tables, transaction forms, and role-scoped navigation with synchronized client state and optimistic feedback.",
          connectsTo: "Submits authenticated REST requests to the Node.js API on Railway",
          tone: "blue",
        },
        {
          id: "api",
          layer: "02 · API & RBAC Enforcement",
          technology: "Node.js REST API (Railway)",
          responsibility:
            "Evaluates role permissions on every endpoint, validates importer/supplier transaction payloads, and orchestrates database writes and R2 document operations.",
          connectsTo: "Reads/writes Supabase relational models & coordinates R2 object keys",
          tone: "violet",
        },
        {
          id: "persistence",
          layer: "03 · Relational Ledger & Document Store",
          technology: "Supabase + Cloudflare R2",
          responsibility:
            "Supabase maintains normalized inventory and transaction records while Cloudflare R2 stores uploaded invoices, manifests, and supporting transaction documents.",
          connectsTo: "Object keys stored alongside transaction metadata for deterministic retrieval",
          tone: "emerald",
        },
      ],
      dataFlowSteps: [
        "User signs in and loads role-scoped views in the React + Vite frontend.",
        "Frontend submits an inventory update or importer/supplier transaction to the Node.js REST API hosted on Railway.",
        "Node.js middleware enforces RBAC policies and validates relational references before mutating state.",
        "Transaction and stock adjustments commit to Supabase while attached documents upload to Cloudflare R2 with object references saved back to the transaction record.",
      ],
    },
    relationalSchema: {
      title: "CONCEPTUAL RELATIONAL INVENTORY & DOCUMENT SCHEMA",
      subtitle:
        "Normalized data relationships connecting role-authorized users, importers, suppliers, inventory items, transactions, and R2 object references.",
      entities: [
        {
          entity: "users_roles",
          role: "Identity & RBAC policy mapping",
          keyFields: ["id (PK)", "role_scope", "account_status"],
          linksTo: "Authorizes actions on inventory_transactions",
          tone: "violet",
        },
        {
          entity: "suppliers_importers",
          role: "Trading partner & party records",
          keyFields: ["partner_id (PK)", "partner_type", "profile_metadata"],
          linksTo: "Referenced by inbound & outbound transactions",
          tone: "blue",
        },
        {
          entity: "inventory_items",
          role: "Catalog & current stock tracking",
          keyFields: ["item_id (PK)", "sku_ref", "quantity_on_hand"],
          linksTo: "Updated deterministically via transaction entries",
          tone: "emerald",
        },
        {
          entity: "transactions_documents",
          role: "Transaction ledger & R2 object keys",
          keyFields: ["tx_id (PK)", "partner_id (FK)", "item_id (FK)", "r2_object_key"],
          linksTo: "Links relational transaction rows to Cloudflare R2 files",
          tone: "neutral",
        },
      ],
    },
    technologyStack: [
      {
        name: "React",
        category: "Frontend UI Library",
        role: "Builds modular, role-aware views for inventory catalogs, supplier/importer ledgers, and transaction history.",
      },
      {
        name: "Vite",
        category: "Frontend Build & Dev Toolchain",
        role: "Provides fast modular bundling and clean ESM asset output for production web delivery.",
      },
      {
        name: "Node.js",
        category: "Backend REST API Runtime",
        role: "Implements REST endpoints, RBAC authorization middleware, transaction validation, and R2 storage integration.",
      },
      {
        name: "Supabase",
        category: "Relational Database Platform",
        role: "Persists structured inventory items, importer/supplier entities, role assignments, and transaction records.",
      },
      {
        name: "Cloudflare R2",
        category: "Cloud Object Storage",
        role: "Stores transaction documents and supporting files outside relational tables via backend-mediated access.",
      },
      {
        name: "Railway",
        category: "Deployment & Hosting Platform",
        role: "Hosts and runs the Node.js backend service with automated build and deployment pipelines.",
      },
    ],
    coreImplementation: {
      heading: "RBAC, Relational Modeling, State & Cloud Integration",
      areas: [
        {
          id: "rbac",
          title: "Role-Based Access Control (RBAC)",
          summary:
            "Centralized permission enforcement governing what actions each operational role can view or execute.",
          details: [
            "Backend API endpoints verify user identity and role authorization before permitting inventory mutations or transaction document access.",
            "Frontend routes and controls mirror role permissions for usability while relying on server-side checks as the authoritative gate.",
          ],
        },
        {
          id: "relational-modeling",
          title: "Relational Database Modeling for Inventory & Transactions",
          summary:
            "Structured relational tables linking suppliers, importers, stock items, and historical transaction entries.",
          details: [
            "Separates master partner/item entities from individual transaction rows so inventory movements remain auditable over time.",
            "Stores cloud document object keys alongside transaction metadata rather than embedding binary files inside relational columns.",
          ],
        },
        {
          id: "api-storage",
          title: "Full-Stack REST API & Cloudflare R2 Document Storage",
          summary:
            "Coordinated REST API endpoints linking transactional database updates with Cloudflare R2 file operations.",
          details: [
            "Node.js API handles request validation, structured error responses, and mediated Cloudflare R2 uploads/downloads.",
            "Keeps R2 storage credentials confined to the Railway-hosted backend environment.",
          ],
        },
        {
          id: "frontend-state",
          title: "State Management & Railway Deployment Pipeline",
          summary:
            "Predictable UI state handling for data-dense inventory views paired with streamlined hosting.",
          details: [
            "Manages loading, filtering, pagination/selection, and mutation states cleanly across data-heavy transaction tables.",
            "Hosted on Railway for reliable continuous deployment of the Node.js backend service.",
          ],
        },
      ],
    },
    challengesAndDecisions: {
      heading: "Engineering Challenges & Architectural Decisions",
      items: [
        {
          challenge:
            "Preventing unauthorized cross-role access in shared importer and supplier workflows.",
          decision:
            "Enforce Role-Based Access Control inside Node.js API middleware rather than relying on frontend UI hiding alone.",
          rationale:
            "Ensures API consumers cannot bypass role boundaries via direct HTTP requests while keeping UI state aligned.",
        },
        {
          challenge:
            "Keeping inventory transaction tables fast while supporting attached transaction documents.",
          decision:
            "Persist only relational metadata and object references in Supabase, routing binary files to Cloudflare R2 through the Node.js backend.",
          rationale:
            "Avoids database bloat and keeps relational inventory queries predictable as document volume grows.",
        },
        {
          challenge:
            "Maintaining responsive UX across data-heavy inventory tables and multi-step transaction updates.",
          decision:
            "Structure explicit request lifecycles and synchronized client state updates in React after confirmed API responses.",
          rationale:
            "Prevents stale stock displays between concurrent views without introducing unnecessary client complexity.",
        },
      ],
    },
    workflowSchematic: {
      label: "Concept Document Storage & Transaction Schematic — Screenshots Pending",
      tag: "LOGISTICS FLOW",
      stages: [
        {
          step: "01",
          title: "Role Verification",
          desc: "RBAC scope validated at Node.js API entry",
        },
        {
          step: "02",
          title: "Transaction Dispatch",
          desc: "Importer/supplier payload submitted from React UI",
        },
        {
          step: "03",
          title: "Relational Commit",
          desc: "Inventory & transaction rows written to Supabase",
        },
        {
          step: "04",
          title: "R2 Document Sync",
          desc: "Supporting files stored in R2 & linked via object key",
        },
      ],
    },
    visualsNote:
      "Genuine application interface screenshots for Supply Management System have not yet been supplied. The diagrams below represent the implemented RBAC, relational inventory, and document storage architecture without fabricating UI screenshots.",
  },
};
