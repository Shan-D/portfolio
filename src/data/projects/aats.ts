import type { Project } from "../../types/portfolio";

export const aatsProject: Project = {
  slug: "aats",
  projectNumber: "01",
  name: "AATS",
  category: "Enterprise Audit, Tax & Secretarial Practice Management System",
  shortDescription:
    "A cross-layered multi-branch desktop and REST API platform unifying Audit & Assurance, Tax Filing, and Corporate Secretarial practice workflows with 6-stage engagement tracking, OTP step-up authorization, and immutable audit logging.",
  homeLayout: "flagship-split",
  status: {
    summaryLabel: "Completed · Production Ready",
    badges: [
      { key: "completed", label: "Completed" },
      { key: "production-ready", label: "Production Ready" },
    ],
    parts: [
      {
        area: ".NET 10 Avalonia UI Desktop Client",
        state: "completed",
        summary:
          "~95% complete — 84 MVVM views across 24 practice modules, 6-stage engagement stepper, LiveCharts telemetry, QuestPDF & PdfiumViewer.",
      },
      {
        area: "ASP.NET Core Web API, OTP & Storage",
        state: "completed",
        summary:
          "~88% complete — 30 REST endpoints, 11-table PostgreSQL schema, 6-digit SMTP OTP step-up, Cloudflare R2 + local fallback, 15/15 xUnit tests.",
      },
    ],
  },
  technologies: [
    "C#",
    ".NET 10",
    "Avalonia UI",
    "ASP.NET Core Web API",
    "EF Core",
    "PostgreSQL",
    "Supabase",
    "Cloudflare R2",
    "QuestPDF",
    "JWT + SMTP OTP",
    "SignalR",
    "xUnit",
  ],
  keyContributions: [
    "84 Avalonia MVVM views across 24 practice modules (Accounts & Audit, Tax Filing, Secretarial & Advisory)",
    "6-stage engagement lifecycle with email 6-digit OTP step-up verification and immutable activity logging",
    "Clean Architecture ASP.NET Core Web API, Cloudflare R2 / local storage fallback & QuestPDF statements",
  ],
  screenshot: {
    src: "/images/projects/aats/aats-dashboard-1440.png",
    alt: "AATS 1440x900 dark-mode Avalonia UI executive practice dashboard showing KPI cards, custom vector donut charts, branch activity bars, and global date/branch filters",
    width: 1440,
    height: 900,
    caption:
      "Executive Practice Dashboard (1440x900) — Practice-wide KPIs, global date/status/branch filters, custom vector donut charts, and 4-branch activity bars.",
  },
  screenshots: [
    {
      src: "/images/projects/aats/aats-dashboard-1440.png",
      alt: "AATS 1440x900 dark-mode Avalonia UI executive practice dashboard showing KPI cards, custom vector donut charts, branch activity bars, and global date/branch filters",
      width: 1440,
      height: 900,
      caption:
        "Executive Practice Dashboard (1440x900) — Displays practice-wide KPIs, global date/status/branch filter bar, quick-action shortcuts, custom vector donut charts for Payment Status and Client Categories, and Branch Activity distribution bars across 4 branches.",
    },
    {
      src: "/images/projects/aats/aats-audit-workflow-1440.png",
      alt: "AATS 1440x900 Audit & Assurance engagement lifecycle view showing partial payment breakdown, QuestPDF/print controls, 6-stage workflow stepper, and stage working paper upload zone",
      width: 1440,
      height: 900,
      caption:
        "6-Stage Audit & Assurance Engagement Lifecycle (1440x900) — Corporate engagement detail view featuring partial payment breakdown, PDF download/print controls, sequential 6-stage stepper (Bookkeep → Draft Account → Finalize → Handover → Submit → Return), and Draft Account document upload.",
    },
    {
      src: "/images/projects/aats/aats-activity-logs-1440.png",
      alt: "AATS 1440x900 immutable authorization and activity audit log viewer showing filterable action badges, user attribution, timestamps, and branch tags across practice modules",
      width: 1440,
      height: 900,
      caption:
        "Immutable Authorization & Activity Audit Log (1440x900) — Cross-module auditing across Auth (step-up OTP verification challenges), Audit & Assurance, CIT, Registration, and Team modules with multi-axis filtering by Action, Module, Branch, search query, and Date Range.",
    },
    {
      src: "/images/projects/aats/aats-team-rbac-1440.png",
      alt: "AATS 1440x900 Role-Based Access Control team directory showing color-coded department role badges, branch assignments, and role/branch/date filters",
      width: 1440,
      height: 900,
      caption:
        "Role-Based Access Control (RBAC) Team Directory (1440x900) — Multi-branch user administration with color-coded department role badges (Admin, Audit and Assurance, Tax Filing, Secretarial and Advisory, Staff, All), branch assignments, and role/branch/date filtering.",
    },
  ],
  conceptVisual: {
    badgeLabel: "Desktop ↔ API ↔ Cloud Storage Architecture",
    title: "Avalonia Desktop ↔ ASP.NET Core ↔ R2",
    subtitle:
      "84 MVVM views across 24 practice modules backed by ASP.NET Core Web API, PostgreSQL, and Cloudflare R2.",
    nodes: [
      {
        id: "desktop",
        label: ".NET 10 Avalonia UI [~95%]",
        shortLabel: "84 MVVM Views · 24 Modules",
        detail: "6-stage lifecycle, OTP step-up & QuestPDF export",
        tone: "blue",
      },
      {
        id: "api",
        label: "ASP.NET Core Web API [~88%]",
        shortLabel: "30 Endpoints · JWT + OTP",
        detail: "RBAC, 30-day soft-delete & immutable activity_logs",
        tone: "violet",
      },
      {
        id: "storage",
        label: "Supabase PostgreSQL + R2",
        shortLabel: "11 Tables + R2 / Local Disk",
        detail: "EF Core Npgsql + AWSSDK.S3 working paper storage",
        tone: "emerald",
      },
    ],
    footerNote:
      "Completed · Production Ready (~92%) — sanitized 1440×900 desktop captures below.",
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
        "Cross-layered multi-branch desktop and REST API platform unifying Audit & Assurance, Tax Filing, and Corporate Secretarial practice workflows (~92% complete).",
      paragraphs: [
        "Built to centralize operations for multi-branch accounting, audit, tax, and corporate secretarial practices, this Enterprise Audit & Practice Management System pairs a dark-themed .NET 10 Avalonia UI desktop client with a clean-architecture ASP.NET Core Web API and Supabase PostgreSQL backend. It manages 24 specialized engagement workflows across three practice departments (Accounts & Audit, Tax Filing, and Secretarial & Advisory), enforcing department- and branch-scoped Role-Based Access Control (RBAC) alongside role-specific theme variants.",
        "Sensitive record modifications and workflow stage changes are gated behind an email-delivered 6-digit OTP step-up authorization challenge, while create, update, delete, print, and export events are persisted to a filterable audit trail. Supporting client KYC files and stage-level working papers upload seamlessly to Cloudflare R2 object storage (with automatic local disk fallback) and export as structured PDF statements via QuestPDF.",
      ],
      scopeMetadata: [
        { label: "Overall Completion", value: "Completed · Production Ready (~92%)" },
        { label: "Desktop Client (.NET 10)", value: "~95% (84 Views · 24 Modules)" },
        { label: "Backend & Storage", value: "~88% (30 Endpoints · 11 Tables)" },
        { label: "Tests & CI", value: "15/15 xUnit · Dual-OS GitHub CI" },
      ],
    },
    objectives: [
      "Unify 24 engagement workflows across Accounts & Audit (7 modules), Tax Filing (6 modules), and Secretarial & Advisory (11 modules) inside an 84-view Avalonia MVVM desktop client.",
      "Enforce department- and branch-scoped RBAC (Admin, Staff, Manager, Audit, Tax, Secretarial) with 30-day soft-delete retention and dynamic role-specific UI themes.",
      "Gate sensitive record edits and workflow stage transitions behind an expiring email-delivered 6-digit OTP step-up verification challenge.",
      "Persist immutable activity logs and store KYC / working papers in S3-compatible Cloudflare R2 buckets (with local disk fallback) alongside QuestPDF statement export.",
    ],
    architecture: {
      heading: "Clean Architecture .NET 10 Desktop, ASP.NET Core API & Hybrid Storage",
      summary:
        "AATS isolates presentation (84 Avalonia `.axaml` MVVM views) from Clean Architecture API layers (Domain, Application, Infrastructure, API, Server, AppHost), EF Core + PostgreSQL persistence, and S3-compatible Cloudflare R2 document storage with automatic local disk fallback.",
      flowTitle: "ENGAGEMENT LIFECYCLE, OTP STEP-UP & STORAGE PIPELINE",
      layers: [
        {
          id: "desktop",
          layer: "01 · Desktop Client (.NET 10 Avalonia UI) [~95%]",
          technology: "C# · .NET 10 · Avalonia UI 11 · CommunityToolkit.Mvvm",
          responsibility:
            "Renders 84 MVVM views across 24 practice modules with 6-stage engagement steppers, LiveChartsCore telemetry, SignalR updates, QuestPDF statement compilation, and PdfiumViewer desktop printing.",
          connectsTo: "Calls 30 ASP.NET Core REST endpoints via typed HTTP services",
          tone: "blue",
        },
        {
          id: "api",
          layer: "02 · ASP.NET Core Web API & Auth/OTP [~88%]",
          technology: "ASP.NET Core (.NET 10) · JWT · BCrypt · SMTP OTP",
          responsibility:
            "Coordinates 9 controllers (30 route endpoints), enforces branch-scoped queries and 30-day soft-delete/restore in BaseApiController, issues JWT Bearer sessions, and validates 6-digit SMTP OTP step-up challenges.",
          connectsTo: "Writes relational state to Supabase PostgreSQL & activity_logs",
          tone: "violet",
        },
        {
          id: "db",
          layer: "03 · Relational Persistence (11 Tables)",
          technology: "Supabase · PostgreSQL · EF Core 9 · Npgsql",
          responsibility:
            "Stores client profiles, multi-department engagement states, team RBAC assignments, outstanding balances, and immutable `activity_logs` with `IsDeleted` / `DeletedAt` retention.",
          connectsTo: "Pairs structured engagement records with uploaded document keys",
          tone: "emerald",
        },
        {
          id: "storage",
          layer: "04 · Cloudflare R2 + Local Fallback",
          technology: "Cloudflare R2 (`AWSSDK.S3`) · Local Disk Fallback",
          responsibility:
            "Routes client KYC attachments (`BR`, `TIN`, `Form 01`, `Article of Association`) and stage working papers through `UploadController` + `R2StorageService` to R2 or local disk.",
          connectsTo: "Keeps binary working papers decoupled from relational tables",
          tone: "neutral",
        },
      ],
      dataFlowSteps: [
        "Practice user authenticates into the Avalonia desktop client via JWT Bearer session and receives department/branch-scoped sidebar navigation and theme variant.",
        "Advancing or reversing an engagement stage (`Bookkeep` → `Draft Account` → `Finalize` → `Handover` → `Submit` → `Return`) or editing a sensitive record triggers an expiring 6-digit SMTP OTP challenge (`ExecuteAuthorizedAction` / `AuthController`).",
        "API verifies the OTP, applies the relational mutation in Supabase PostgreSQL via EF Core, and writes an immutable entry to `activity_logs`.",
        "Stage working papers and KYC files upload via `UploadController` to Cloudflare R2 (falling back to local disk when offline/unconfigured), while `QuestPDF` compiles engagement PDFs.",
      ],
    },
    technologyStack: [
      {
        name: "C# & .NET 10",
        category: "Desktop & API Runtime",
        role: "Powers both the `net10.0-windows` Avalonia desktop client and the Clean Architecture ASP.NET Core Web API.",
      },
      {
        name: "Avalonia UI & CommunityToolkit.Mvvm",
        category: "Desktop UI (~95% · 84 Views)",
        role: "Renders 24 practice modules, LiveChartsCore analytics, SignalR live updates, and dynamic role-based theme variants.",
      },
      {
        name: "ASP.NET Core Web API & EF Core",
        category: "Backend & Persistence (~88%)",
        role: "Exposes 30 route endpoints across 9 controllers with AutoMapper, FluentValidation, Swashbuckle Swagger, and Npgsql.",
      },
      {
        name: "Supabase & PostgreSQL (11 Tables)",
        category: "Relational Database",
        role: "Stores engagements, branches, RBAC roles, soft-delete metadata (30-day purge), and `activity_logs`.",
      },
      {
        name: "JWT + BCrypt + SMTP OTP",
        category: "Auth & Step-Up Security",
        role: "Provides hashed credentials, JWT sessions, and expiring 6-digit email OTP verification before sensitive record edits.",
      },
      {
        name: "Cloudflare R2, QuestPDF & xUnit",
        category: "Storage, Reports & CI",
        role: "Handles S3-compatible document storage with local fallback, QuestPDF/PdfiumViewer reporting, and 15/15 passing xUnit tests on dual-OS GitHub Actions CI.",
      },
    ],
    coreImplementation: {
      heading: "Core Implemented Practice Modules & Security Architecture",
      areas: [
        {
          id: "lifecycle-pipeline",
          title: "6-Stage Engagement Lifecycle Pipeline (24 Modules)",
          summary:
            "Sequential workflow stepper across Accounts & Audit (7), Tax Filing (6), and Secretarial & Advisory (11) modules.",
          details: [
            "Guides engagements sequentially through `Bookkeep` → `Draft Account` → `Finalize` → `Handover` → `Submit` → `Return`.",
            "Pairs each stage transition with contextual document upload dropzones and confirmation dialogs (`DetailViewModelBase`).",
          ],
        },
        {
          id: "otp-stepup",
          title: "OTP Step-Up Verification & Immutable Activity Trail",
          summary:
            "Expiring 6-digit email OTP verification (`ExecuteAuthorizedAction` / `AuthController`) paired with server-persisted `activity_logs`.",
          details: [
            "Gates sensitive record modifications and backward workflow transitions behind an asynchronous SMTP OTP challenge.",
            "Logs `Create`, `Update`, `Delete`, `Print`, and `Export` events into a paginated desktop viewer filterable by Action, Module, Branch, search query, and Date Range.",
          ],
        },
        {
          id: "multi-branch-rbac",
          title: "Multi-Branch & Department-Scoped RBAC",
          summary:
            "Role-scoped navigation, branch query filtering, and 30-day soft-delete/restore in `BaseApiController`.",
          details: [
            "Supports `Admin`, `Staff`, `Manager`, `Audit`, `Tax`, and `Secretarial` roles with department-filtered modules and role theme variants.",
            "Enforces server-side branch scoping and recoverable 30-day soft-delete retention.",
          ],
        },
        {
          id: "r2-questpdf",
          title: "Cloudflare R2 Storage Fallback & QuestPDF Reporting",
          summary:
            "Multipart KYC/working-paper uploads (`UploadController` + `R2StorageService`) and `QuestPDF` / `PdfiumViewer` output.",
          details: [
            "Organizes client KYC documents (`BR`, `TIN`, `Form 01`, `Article of Association`) and stage files in Cloudflare R2 with automatic local disk fallback.",
            "Compiles engagement statements via `RecordReportDocument` (`QuestPDF`) with direct desktop printing (`PdfiumViewer`).",
          ],
        },
      ],
    },
    challengesAndDecisions: {
      heading: "Architectural Trade-Offs & Technical Decisions",
      items: [
        {
          challenge:
            "Preventing thick-client credential exposure while integrating Supabase PostgreSQL and Cloudflare R2.",
          decision:
            "Route all database persistence and R2 uploads exclusively through the ASP.NET Core Web API rather than embedding storage keys in the Avalonia client.",
          rationale:
            "Centralizes authorization, OTP validation, and `activity_logs` recording in one server boundary.",
        },
        {
          challenge:
            "Adding step-up accountability to high-impact audit record edits without blocking routine read workflows.",
          decision:
            "Require a 5-minute expiring 6-digit email OTP (`ExecuteAuthorizedAction`) specifically for sensitive edits and stage changes.",
          rationale:
            "Balances everyday practice speed with verifiable human-in-the-loop authorization on critical mutations.",
        },
        {
          challenge:
            "Maintaining document upload availability when cloud object storage is unreachable or running in local test environments.",
          decision:
            "Implement automatic local disk fallback inside `R2StorageService` behind the unified `UploadController` contract.",
          rationale:
            "Keeps working-paper attachments functional across both cloud production and air-gapped/local verification runs.",
        },
      ],
    },
    scopeMaturity: {
      tocLabel: "Completion (~92%)",
      eyebrow: "COMPLETION BREAKDOWN (~92% OVERALL)",
      heading: "Production-Ready Scope (~92%) vs. Optional Phase-2 Hardening (~8%)",
      implementedTitle: "COMPLETED & PRODUCTION READY (~92%)",
      futureTitle: "OPTIONAL PHASE-2 HARDENING (~8%)",
      futureTone: "blue",
      implemented: [
        "Avalonia Desktop UI (~95%): 84 MVVM views across 24 Audit, Tax & Secretarial modules with 6-stage lifecycle, LiveCharts & QuestPDF/PdfiumViewer",
        "ASP.NET Core Web API (~88%): 9 controllers (30 endpoints), Clean Architecture layers, 11-table PostgreSQL schema & 30-day soft-delete/restore",
        "Security & Auditing: JWT + BCrypt auth, 6-digit SMTP OTP step-up verification, multi-branch RBAC & filterable immutable activity_logs",
        "Storage & Verification: Cloudflare R2 (`AWSSDK.S3`) with local fallback, 15/15 xUnit tests passing & dual-OS GitHub Actions CI",
      ],
      futureImprovements: [
        "Consistent ASP.NET Core `[Authorize]` and role-policy attributes across all resource controllers",
        "Persistent Redis/PostgreSQL OTP challenge store with rate limiting and hardened response handling",
        "Versioned EF Core migrations, package advisory updates, and Avalonia headless UI/E2E tests",
      ],
    },
    workflowSchematic: {
      label: "Desktop Engagement Lifecycle, OTP Step-Up & R2 Pipeline",
      tag: "AUDIT FLOW",
      stages: [
        {
          step: "01",
          title: "Branch & Role Login",
          desc: "JWT session loads department-scoped views across 24 modules",
        },
        {
          step: "02",
          title: "6-Stage Stepper",
          desc: "Sequential lifecycle with contextual working paper uploads",
        },
        {
          step: "03",
          title: "6-Digit OTP Guard",
          desc: "Email step-up challenge authorizes edits & logs activity",
        },
        {
          step: "04",
          title: "R2 + QuestPDF",
          desc: "Cloudflare R2 / local disk storage & PDF statement export",
        },
      ],
    },
    visualsNote:
      "All four 1440×900 captures below were taken directly from the running Avalonia Desktop UI in a sanitized demo state (zero private client branding, personal contact details, or live credentials), showcasing the Executive Dashboard, 6-Stage Audit Workflow, Immutable Activity Logs, and Team RBAC Directory.",
  },
};
