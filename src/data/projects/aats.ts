import type { Project } from "../../types/portfolio";

export const aatsProject: Project = {
  slug: "aats",
  projectNumber: "01",
  name: "AATS",
  category: "Desktop Application / Audit Management",
  shortDescription:
    "A desktop audit management application focused on structured audit workflows, secure data handling and practical application architecture.",
  homeLayout: "flagship-split",
  status: {
    summaryLabel: "Completed · Production Ready",
    badges: [
      { key: "completed", label: "Completed" },
      { key: "production-ready", label: "Production Ready" },
    ],
  },
  technologies: [
    "C#",
    "ASP.NET Core Web API",
    "Avalonia UI",
    "Supabase",
    "Cloudflare R2",
  ],
  keyContributions: [
    "Avalonia UI desktop workflows paired with ASP.NET Core Web API",
    "Role-scoped authorization, validation, and audit activity logging",
    "Local-first responsiveness backed by Supabase and Cloudflare R2",
  ],
  conceptVisual: {
    badgeLabel: "Concept Visual — Screenshot Pending",
    title: "Desktop Client ↔ API & Cloud Storage",
    subtitle: "Layered desktop architecture separating UI, API boundary, relational records, and R2 files.",
    nodes: [
      {
        id: "client",
        label: "Avalonia UI Desktop Client (C# / .NET)",
        shortLabel: "Avalonia UI Desktop",
        detail: "Structured audit workflows & local-first state",
        tone: "emerald",
      },
      {
        id: "api",
        label: "ASP.NET Core Web API",
        shortLabel: "ASP.NET Core API",
        detail: "Auth, validation & activity logging",
        tone: "blue",
      },
      {
        id: "storage",
        label: "Supabase + Cloudflare R2",
        shortLabel: "Supabase + R2 Storage",
        detail: "Relational records & cloud object files",
        tone: "violet",
      },
    ],
    footerNote: "Concept schematic shown until genuine desktop screenshots are supplied.",
  },
  links: {
    repositoryUrl: undefined,
    liveDemoUrl: undefined,
    repositoryStatusNote: "Private / repository link not yet published",
    caseStudyReady: true,
    caseStudyStatusNote: "Explore Case Study",
  },
  caseStudy: {
    presentationVariant: "desktop-architecture",
    overview: {
      headline:
        "Production-ready desktop audit management built around clear architectural boundaries and secure data handling.",
      paragraphs: [
        "AATS is a completed, production-ready desktop audit management application designed to bring structure, traceability, and dependable operational flow to audit execution.",
        "Rather than embedding database or cloud storage credentials inside a thick desktop client, the system establishes a clean boundary between the Avalonia UI desktop application, an ASP.NET Core Web API service layer, Supabase relational persistence, and Cloudflare R2 cloud object storage.",
      ],
      scopeMetadata: [
        { label: "Project Type", value: "Desktop Application / Audit Management" },
        { label: "Delivery Status", value: "Completed & Production Ready" },
        { label: "Client Platform", value: "C# / .NET / Avalonia UI" },
        { label: "Backend & Storage", value: "ASP.NET Core · Supabase · Cloudflare R2" },
      ],
    },
    objectives: [
      "Structure multi-stage audit workflows into a predictable, responsive desktop experience.",
      "Enforce centralized authentication, authorization, and input validation behind a dedicated backend API.",
      "Maintain traceable activity logging for operational accountability and security hygiene.",
      "Separate relational audit metadata from binary evidence files using dedicated cloud object storage.",
      "Account for local-first desktop responsiveness without sacrificing backend data integrity.",
    ],
    architecture: {
      heading: "Desktop, Backend API, Database & Object Storage",
      summary:
        "AATS follows a four-tier separation of concerns where the desktop client communicates exclusively with the ASP.NET Core Web API, which coordinates authorization, activity logging, relational writes to Supabase, and object operations on Cloudflare R2.",
      flowTitle: "END-TO-END REQUEST & STORAGE FLOW",
      layers: [
        {
          id: "desktop",
          layer: "01 · Desktop Client",
          technology: "C# · .NET · Avalonia UI",
          responsibility:
            "Renders structured audit workspaces, manages local UI state, validates user input before dispatch, and maintains responsive interaction under local-first considerations.",
          connectsTo: "Communicates via HTTPS REST endpoints with ASP.NET Core Web API",
          tone: "emerald",
        },
        {
          id: "api",
          layer: "02 · Backend Service",
          technology: "ASP.NET Core Web API",
          responsibility:
            "Acts as the single security and domain boundary: authenticates callers, enforces authorization policies, logs audit activity, and coordinates persistence and file access.",
          connectsTo: "Queries Supabase and issues mediated object operations to Cloudflare R2",
          tone: "blue",
        },
        {
          id: "db",
          layer: "03 · Relational Data",
          technology: "Supabase (PostgreSQL)",
          responsibility:
            "Stores structured audit entities, workflow state transitions, user access metadata, activity logs, and references to external object keys.",
          connectsTo: "Accessed exclusively through controlled backend data contracts",
          tone: "violet",
        },
        {
          id: "object-storage",
          layer: "04 · Object Storage",
          technology: "Cloudflare R2",
          responsibility:
            "Persists audit files, evidence attachments, and supporting documents separately from relational rows to keep database payloads lean.",
          connectsTo: "Key metadata tracked in Supabase; access mediated by backend API",
          tone: "neutral",
        },
      ],
      dataFlowSteps: [
        "User executes an audit step or attaches supporting files inside the Avalonia UI desktop client.",
        "Desktop client dispatches authenticated requests to the ASP.NET Core Web API over typed DTO contracts.",
        "API verifies identity and permissions, records an activity log entry, and persists structured state to Supabase.",
        "Attached files are routed to Cloudflare R2 object storage with object metadata linked back to the audit record.",
      ],
    },
    technologyStack: [
      {
        name: "C# & .NET",
        category: "Core Language & Runtime",
        role: "Provides unified strong typing, predictable concurrency, and shared domain validation patterns across desktop and API layers.",
      },
      {
        name: "Avalonia UI",
        category: "Desktop UI Framework",
        role: "Powers the cross-platform desktop interface, structured audit views, and responsive client-side workflow state.",
      },
      {
        name: "ASP.NET Core Web API",
        category: "Backend API Service",
        role: "Enforces authentication, authorization, request validation, activity logging, and storage orchestration.",
      },
      {
        name: "Supabase",
        category: "Relational Database",
        role: "Stores structured audit workflows, relational references, and audit activity records.",
      },
      {
        name: "Cloudflare R2",
        category: "Cloud Object Storage",
        role: "Handles scalable binary file storage for audit documents and attachments without inflating relational tables.",
      },
    ],
    coreImplementation: {
      heading: "Workflow, Security & Storage Engineering",
      areas: [
        {
          id: "desktop-workflows",
          title: "Desktop Application & Structured Audit Workflows",
          summary:
            "Built with Avalonia UI in C# to organize audit execution into clear, repeatable stages.",
          details: [
            "Separates presentation views from workflow logic so audit states remain predictable and maintainable.",
            "Supports local-first desktop ergonomics, keeping form entry and navigation responsive rather than blocking every UI interaction on round-trip network latency.",
          ],
        },
        {
          id: "api-integration",
          title: "ASP.NET Core API & Desktop-to-Backend Integration",
          summary:
            "Dedicated REST API boundary coordinating all persistent actions between the desktop client and cloud services.",
          details: [
            "Typed request/response contracts isolate desktop UI changes from internal database schema evolution.",
            "Server-side validation ensures malformed or unauthorized state transitions are rejected consistently at the API perimeter.",
          ],
        },
        {
          id: "security-logging",
          title: "Authentication, Authorization & Activity Logging",
          summary:
            "Security-focused design treating access enforcement and audit trail visibility as first-class primitives.",
          details: [
            "Authentication and authorization checks gate API endpoints before audit records or storage objects can be read or mutated.",
            "Activity logging captures operational events alongside audit progression so changes remain traceable.",
          ],
        },
        {
          id: "storage-r2",
          title: "Data Persistence & Cloud Object Storage Integration",
          summary:
            "Coordinated hybrid storage separating relational state in Supabase from document files in Cloudflare R2.",
          details: [
            "Structured audit data and file references live in relational storage while binary files reside in Cloudflare R2.",
            "Desktop clients never embed raw storage bucket master credentials; file operations are mediated through the backend service.",
          ],
        },
      ],
    },
    challengesAndDecisions: {
      heading: "Architectural Trade-Offs & Solutions",
      items: [
        {
          challenge:
            "Preventing thick-client credential exposure while integrating cloud databases and object storage.",
          decision:
            "Route all sensitive persistence and Cloudflare R2 operations through the ASP.NET Core Web API instead of connecting Avalonia UI directly to storage providers.",
          rationale:
            "Centralizes authorization, input validation, and activity logging in a single trusted server boundary and keeps storage secrets off user workstations.",
        },
        {
          challenge:
            "Managing audit document attachments without degrading relational database performance or backup simplicity.",
          decision:
            "Store structured metadata and object keys in Supabase while offloading document payloads to Cloudflare R2.",
          rationale:
            "Keeps relational queries fast and predictable while allowing attachment storage to scale independently.",
        },
        {
          challenge:
            "Maintaining desktop responsiveness alongside server-enforced audit consistency.",
          decision:
            "Adopt local-first UI design considerations for client interaction while keeping authoritative state transitions and activity logs synchronized through explicit API boundaries.",
          rationale:
            "Delivers smooth desktop usability during audit work without sacrificing traceability or server-side validation.",
        },
      ],
    },
    scopeMaturity: {
      tocLabel: "Production Readiness",
      eyebrow: "PRODUCTION READINESS",
      heading: "Implemented Scope vs. Future Architectural Improvements",
      implementedTitle: "IMPLEMENTED · PRODUCTION READY",
      futureTitle: "FUTURE ARCHITECTURAL EVOLUTION",
      futureTone: "blue",
      implemented: [
        "Structured desktop audit workflows in Avalonia UI (C# / .NET)",
        "ASP.NET Core Web API service layer with typed client-server integration",
        "Authentication, authorization, and audit activity logging",
        "Supabase relational data persistence for audit workflows",
        "Cloudflare R2 cloud object storage integration for audit files",
        "Local-first desktop workflow design considerations",
      ],
      futureImprovements: [
        "Expanded background sync queuing for prolonged disconnected field sessions",
        "Automated reporting and batch export refinements built on the existing data model",
        "Extended operational telemetry and diagnostics hooks as deployment footprint grows",
      ],
    },
    workflowSchematic: {
      label: "Concept Workflow Schematic — Genuine UI Screenshots Pending",
      tag: "AUDIT FLOW",
      stages: [
        {
          step: "01",
          title: "Audit Setup",
          desc: "Structured workflow initialization in Avalonia UI",
        },
        {
          step: "02",
          title: "Execution & Evidence",
          desc: "Field entries & file attachments queued safely",
        },
        {
          step: "03",
          title: "API & Auth Gate",
          desc: "ASP.NET Core validation & activity logging",
        },
        {
          step: "04",
          title: "Cloud Persistence",
          desc: "Records in Supabase, files stored in R2",
        },
      ],
    },
    visualsNote:
      "Genuine desktop interface screenshots for AATS have not yet been supplied. The architectural diagrams and workflow schematics on this page represent the implemented system structure without fabricating UI screenshots.",
  },
};
