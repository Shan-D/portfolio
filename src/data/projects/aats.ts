import type { Project } from "../../types/portfolio";

export const aatsProject: Project = {
  slug: "aats",
  projectNumber: "01",
  name: "Audit Practice Management System",
  category: "Desktop Application / Audit, Tax & Secretarial Practice",
  shortDescription:
    "A production desktop system that runs the day-to-day work of a multi-branch accounting firm: audit engagements, tax filings, and corporate secretarial services in one role-adaptive workspace.",
  homeLayout: "flagship-split",
  status: {
    summaryLabel: "In Production",
    badges: [{ key: "production-ready", label: "In Production" }],
    parts: [
      {
        area: "Avalonia UI 11.3 Desktop Client (.NET 10)",
        state: "completed",
        summary:
          "89 AXAML screens powered by shared CommunityToolkit.Mvvm base ViewModels, role-adaptive navigation/themes, LiveCharts2 analytics, and client-side QuestPDF + PDFium reporting.",
      },
      {
        area: "ASP.NET Core Web API & Supabase PostgreSQL",
        state: "completed",
        summary:
          "~30 service modules built on a generic base controller, 30-day soft-delete lifecycle, branch-scoped RBAC, SMTP OTP edit approval, and Cloudflare R2 with local disk fallback.",
      },
    ],
  },
  technologies: [
    "C#",
    ".NET 10",
    "Avalonia UI 11.3",
    "ASP.NET Core Web API",
    "EF Core",
    "PostgreSQL (Supabase)",
    "QuestPDF",
    "PDFium",
    "Cloudflare R2",
    "JWT + BCrypt + SMTP OTP",
    "LiveCharts2",
    "xUnit & Moq",
  ],
  keyContributions: [
    "~30 service modules and 89 Avalonia UI 11.3 (.NET 10) screens built with shared MVVM and generic API base classes",
    "Role-adaptive workspace (Admin, Audit, Tax, Secretarial, Staff) with branch-scoped filtering and 30-day soft-delete retention",
    "One-time email code (OTP) edit approval, Cloudflare R2 storage with local fallback, and client-side QuestPDF + PDFium reporting",
  ],
  screenshot: {
    src: "/images/projects/aats/aats-dashboard-1440.png",
    alt: "Audit Practice Management System 1440x900 dark-mode Avalonia UI executive practice dashboard showing KPI cards, custom vector donut charts, branch activity bars, and global date/branch filters",
    width: 1440,
    height: 900,
    caption:
      "Executive Practice Dashboard (1440x900) — Practice-wide KPIs, global date/status/branch filters, custom vector donut charts, and 4-branch activity bars.",
  },
  screenshots: [
    {
      src: "/images/projects/aats/aats-dashboard-1440.png",
      alt: "Audit Practice Management System 1440x900 dark-mode Avalonia UI executive practice dashboard showing KPI cards, custom vector donut charts, branch activity bars, and global date/branch filters",
      width: 1440,
      height: 900,
      caption:
        "Executive Practice Dashboard (1440x900) — Displays practice-wide KPIs, global date/status/branch filter bar, quick-action shortcuts, custom vector donut charts for Payment Status and Client Categories, and Branch Activity distribution bars across 4 branches.",
    },
    {
      src: "/images/projects/aats/aats-audit-workflow-1440.png",
      alt: "Audit Practice Management System 1440x900 Audit & Assurance engagement lifecycle view showing partial payment breakdown, QuestPDF/print controls, 6-stage workflow stepper, and stage working paper upload zone",
      width: 1440,
      height: 900,
      caption:
        "6-Stage Audit & Assurance Engagement Lifecycle (1440x900) — Corporate engagement detail view featuring partial payment breakdown, PDF download/print controls, sequential 6-stage stepper (Bookkeep → Draft Account → Finalize → Handover → Submit → Return), and Draft Account document upload.",
    },
    {
      src: "/images/projects/aats/aats-activity-logs-1440.png",
      alt: "Audit Practice Management System 1440x900 immutable authorization and activity audit log viewer showing filterable action badges, user attribution, timestamps, and branch tags across practice modules",
      width: 1440,
      height: 900,
      caption:
        "Authorization & Activity Audit Log (1440x900) — Cross-module auditing across Auth (step-up OTP verification challenges), Audit & Assurance, CIT, Registration, and Team modules with multi-axis filtering by Action, Module, Branch, search query, and Date Range.",
    },
    {
      src: "/images/projects/aats/aats-team-rbac-1440.png",
      alt: "Audit Practice Management System 1440x900 Role-Based Access Control team directory showing color-coded department role badges, branch assignments, and role/branch/date filters",
      width: 1440,
      height: 900,
      caption:
        "Role-Based Access Control (RBAC) Team Directory (1440x900) — Multi-branch user administration with color-coded department role badges (Admin, Audit and Assurance, Tax Filing, Secretarial and Advisory, Staff, All), branch assignments, and role/branch/date filtering.",
    },
  ],
  conceptVisual: {
    badgeLabel: "Desktop ↔ API ↔ Cloud Storage Architecture",
    title: "Avalonia UI 11.3 ↔ ASP.NET Core ↔ R2",
    subtitle:
      "~30 service modules and 89 screens backed by ASP.NET Core Web API, Supabase PostgreSQL, and Cloudflare R2.",
    nodes: [
      {
        id: "desktop",
        label: ".NET 10 Avalonia UI 11.3",
        shortLabel: "89 Screens · Shared MVVM",
        detail: "Role-adaptive UI, QuestPDF & PDFium preview",
        tone: "blue",
      },
      {
        id: "api",
        label: "ASP.NET Core Web API",
        shortLabel: "~30 Modules · Generic Base",
        detail: "30-day soft-delete, branch RBAC & SMTP OTP",
        tone: "violet",
      },
      {
        id: "storage",
        label: "PostgreSQL (Supabase) + R2",
        shortLabel: "R2 + Local Disk Fallback",
        detail: "EF Core Npgsql + sequential record codes",
        tone: "emerald",
      },
    ],
    footerNote:
      "In Production — Co-built by Shanaka Dilsara & Oshadha Premudith (Nexora Software Solutions).",
  },
  links: {
    repositoryUrl:
      "https://github.com/Nexora-Software-Solutions/audit-practice-management-case-study",
    liveDemoUrl: undefined,
    repositoryStatusNote: "Private Client Software",
    caseStudyReady: true,
    caseStudyStatusNote: "Explore Case Study",
  },
  caseStudy: {
    presentationVariant: "desktop-architecture",
    overview: {
      headline:
        "A production desktop system running multi-branch audit, tax, and corporate secretarial workflows (~30 service modules · 89 screens).",
      paragraphs: [
        "Built by Nexora Software Solutions for a private accounting firm, this Windows desktop client and REST API pairs Avalonia UI 11.3 (.NET 10, MVVM) with an ASP.NET Core Web API and Supabase PostgreSQL backend across ~30 service modules and 89 screens. Each user signs in to a workspace shaped by their role (Admin, Audit, Tax, Secretarial, Staff), with branch-scoped data filtering, one-time email code approval for sensitive edits, Cloudflare R2 document storage (with local disk fallback), and client-side QuestPDF reporting.",
        "Source code belongs to the private client; every name, figure, and record in our visual walkthrough is synthetic.",
      ],
      scopeMetadata: [
        {
          label: "Scope",
          value: "~30 Service Modules · 89 Screens · Multi-Branch RBAC",
        },
        { label: "Status", value: "In Production" },
        {
          label: "Team & Role",
          value:
            "Co-built by two full-stack developers (Shanaka Dilsara & Oshadha Premudith) sharing end-to-end ownership across PostgreSQL schema design, ASP.NET Core Web API, Avalonia MVVM client, and Cloudflare R2 / SMTP / QuestPDF integrations.",
        },
        {
          label: "Client & Source",
          value: "Private Client Software · Public Architecture Case Study Repo",
        },
      ],
    },
    objectives: [
      "Unify ~30 service modules and 89 AXAML screens across Audit engagements, Tax filings, and Corporate Secretarial workflows inside one role-adaptive Avalonia UI 11.3 (.NET 10) desktop workspace.",
      "Eliminate boilerplate across ~30 modules via a shared generic API base controller, thin service-family subclasses, and a consistent 30-day soft-delete retention lifecycle.",
      "Enforce branch- and role-scoped data isolation alongside one-time email code (OTP) approval for sensitive edits and workspace-wide activity logging.",
      "Provide graceful storage and email degradation (Cloudflare R2 with local disk fallback, local SMTP skip), sequential human-readable record codes, and client-side QuestPDF + PDFium reporting.",
    ],
    architecture: {
      heading: "Generic Controller API, Shared MVVM Desktop & Hybrid Storage",
      summary:
        "The system pairs 89 Avalonia UI 11.3 (.NET 10) MVVM screens built on shared list/search/detail ViewModel base classes with an ASP.NET Core Web API built around a generic base controller across ~30 service modules, Supabase PostgreSQL persistence, and Cloudflare R2 storage with local disk fallback.",
      flowTitle: "ROLE-ADAPTIVE DESKTOP, GENERIC API & HYBRID STORAGE PIPELINE",
      layers: [
        {
          id: "desktop",
          layer: "01 · Avalonia UI 11.3 Desktop Client (.NET 10)",
          technology: "C# · .NET 10 · Avalonia UI 11.3 · CommunityToolkit.Mvvm · LiveCharts2",
          responsibility:
            "Renders 89 AXAML screens using shared list, search/filter, and detail MVVM base classes, adapting navigation, visible modules, and accent themes to the signed-in role while generating client-side QuestPDF + PDFium reports.",
          connectsTo: "Calls ~30 ASP.NET Core module endpoints via typed HTTP services",
          tone: "blue",
        },
        {
          id: "api",
          layer: "02 · ASP.NET Core Web API (~30 Service Modules)",
          technology: "ASP.NET Core (.NET 10) · Generic Base Controller · JWT + BCrypt + SMTP OTP",
          responsibility:
            "Provides list, get, create, update, soft-delete, restore, and permanent delete via a generic API base class with thin Audit, Tax, and Secretarial subclasses, enforcing branch filtering and OTP edit approval.",
          connectsTo: "Persists domain entities & activity logs in Supabase PostgreSQL",
          tone: "violet",
        },
        {
          id: "db",
          layer: "03 · PostgreSQL (Supabase) & Soft-Delete Lifecycle",
          technology: "Supabase PostgreSQL · EF Core · 30-Day Retention",
          responsibility:
            "Stores client profiles, sequential record codes (e.g., AUD-AS 000042), partial payments, cheques, and outstanding balances across entities inheriting a 30-day soft-delete and automated purge lifecycle.",
          connectsTo: "Links domain records to R2 or local attachment keys",
          tone: "emerald",
        },
        {
          id: "storage",
          layer: "04 · Cloudflare R2 + Graceful Local Fallback",
          technology: "Cloudflare R2 · Local Disk Fallback · Local SMTP Skip",
          responsibility:
            "Uploads attachments to S3-compatible Cloudflare R2 when configured and falls back seamlessly to local disk otherwise, while SMTP OTP and notification delivery skip cleanly in local environments.",
          connectsTo: "Keeps workflows operational across production and local setups",
          tone: "neutral",
        },
      ],
      dataFlowSteps: [
        "User signs in with JWT + BCrypt credentials; the desktop workspace adapts its navigation, visible modules, and accent theme to their role (Admin, Audit, Tax, Secretarial, Staff) while the API filters queries by branch.",
        "Each module generates sequential human-readable record codes (e.g., AUD-AS 000042) and tracks partial payments, cheques, and outstanding balances.",
        "Sensitive record modifications trigger an email-delivered one-time verification code (OTP) before committing changes and recording actions in the workspace activity log.",
        "Attachments route to Cloudflare R2 (falling back to local disk when unconfigured), and QuestPDF + PDFium compile and preview formatted PDF statements directly on the desktop client.",
      ],
    },
    technologyStack: [
      {
        name: "C# & .NET 10",
        category: "Desktop & API Runtime",
        role: "Unifies the Windows Avalonia desktop client and the ASP.NET Core Web API backend on .NET 10.",
      },
      {
        name: "Avalonia UI 11.3 & CommunityToolkit.Mvvm",
        category: "Desktop UI (89 Screens)",
        role: "Powers 89 AXAML screens with shared list, search/filter, and detail base ViewModels plus role-adaptive themes.",
      },
      {
        name: "ASP.NET Core Web API & EF Core",
        category: "Backend (~30 Service Modules)",
        role: "Implements a generic controller base class, thin Audit/Tax/Secretarial subclasses, branch-scoped queries, and 30-day soft-delete.",
      },
      {
        name: "PostgreSQL (Supabase)",
        category: "Relational Persistence",
        role: "Stores engagements, sequential record codes, payment/cheque ledgers, RBAC assignments, and activity logs.",
      },
      {
        name: "QuestPDF, PDFium & LiveCharts2",
        category: "Client Reporting & Analytics",
        role: "Generates formatted PDF statements and previews directly on the desktop client alongside practice-wide LiveCharts2 telemetry.",
      },
      {
        name: "Cloudflare R2, JWT + BCrypt + SMTP OTP & xUnit/Moq",
        category: "Storage, Security & Testing",
        role: "Handles R2 attachments with local disk fallback, OTP edit approval, and automated xUnit & Moq verification.",
      },
    ],
    coreImplementation: {
      heading: "Eight Core Engineering Highlights",
      areas: [
        {
          id: "generic-controller",
          title: "1. Generic Controller Pattern Across ~30 Modules",
          summary:
            "Shared generic API base class eliminates duplicated CRUD and lifecycle endpoints across ~30 service modules.",
          details: [
            "Provides list, get, create, update, soft-delete, restore, and permanent delete out of the box.",
            "Thin service-family subclasses (Audit, Tax, Secretarial) only define category metadata and record-code prefixes.",
          ],
        },
        {
          id: "soft-delete-lifecycle",
          title: "2. Consistent 30-Day Soft-Delete Lifecycle",
          summary:
            "Every domain entity inherits a shared base type with soft deletion, one-click restoration, and automated purging.",
          details: [
            "Supports safe recovery from accidental deletions across all ~30 modules via one-click restore.",
            "Automatically purges soft-deleted records after a 30-day retention window.",
          ],
        },
        {
          id: "branch-role-isolation",
          title: "3. Branch- & Role-Scoped Data Isolation",
          summary:
            "Role-adaptive Avalonia workspace paired with server-side branch filtering in the shared API base.",
          details: [
            "Navigation, visible modules, and accent theme variants adapt dynamically to Admin, Audit, Tax, Secretarial, or Staff roles.",
            "Shared API base filters client and team queries so Staff accounts see only their assigned branch.",
          ],
        },
        {
          id: "graceful-degradation",
          title: "4. Graceful Storage & Email Degradation",
          summary:
            "Seamless fallback behavior keeps local development and air-gapped environments running without external dependencies.",
          details: [
            "Attachments upload to S3-compatible Cloudflare R2 when configured and fall back seamlessly to local disk otherwise.",
            "SMTP OTP and email notifications skip cleanly in local environments.",
          ],
        },
        {
          id: "otp-activity-log",
          title: "5. One-Time Code (OTP) Edit Approval & Activity Log",
          summary:
            "Sensitive record modifications require an email-delivered one-time verification code before execution.",
          details: [
            "Gates sensitive edits behind an email-delivered OTP approval challenge.",
            "Tracks actions and notifications across the workspace in a filterable activity log.",
          ],
        },
        {
          id: "sequential-codes",
          title: "6. Sequential Human-Readable Record Codes",
          summary:
            "Module-scoped sequential identifiers paired with financial payment and balance tracking.",
          details: [
            "Generates human-readable sequential identifiers per module (e.g., AUD-AS 000042).",
            "Tracks partial payments, cheques, and outstanding balances per client.",
          ],
        },
        {
          id: "questpdf-pdfium",
          title: "7. Client-Side QuestPDF Reporting & PDFium Preview",
          summary:
            "Generates formatted PDF statements directly on the desktop client with zero server reporting load.",
          details: [
            "Produces formatted PDF statements for any client, engagement, or tax filing via QuestPDF.",
            "Provides instant in-app PDF preview and printing via PDFium.",
          ],
        },
        {
          id: "shared-viewmodels",
          title: "8. Shared Base ViewModels Across 89 Screens",
          summary:
            "Reusable MVVM base classes keep 89 AXAML screens consistent, predictable, and maintainable.",
          details: [
            "Built on CommunityToolkit.Mvvm reusable list, search/filter, and detail ViewModel base classes.",
            "Ensures uniform keyboard navigation, loading states, and validation across all 89 screens.",
          ],
        },
      ],
    },
    challengesAndDecisions: {
      heading: "Architectural Trade-Offs & Technical Decisions",
      items: [
        {
          challenge:
            "Scaling ~30 service modules and 89 desktop screens without duplicating CRUD, soft-delete, or branch-filtering logic.",
          decision:
            "Standardize on a generic API base controller with thin Audit/Tax/Secretarial subclasses and shared CommunityToolkit.Mvvm base ViewModels.",
          rationale:
            "Keeps behavior uniform across all ~30 modules and 89 screens while making new modules fast to add and maintain.",
        },
        {
          challenge:
            "Protecting sensitive client records from unauthorized edits while preserving smooth day-to-day practice workflows.",
          decision:
            "Gate sensitive record modifications behind an email-delivered one-time code (OTP) approval challenge and record workspace actions in the activity log.",
          rationale:
            "Adds verifiable accountability on high-impact changes without slowing down routine read and navigation flows.",
        },
        {
          challenge:
            "Keeping attachments and PDF reporting reliable across both cloud production and local development environments.",
          decision:
            "Implement Cloudflare R2 with automatic local disk fallback, local SMTP skip, and client-side QuestPDF + PDFium report generation.",
          rationale:
            "Eliminates server reporting bottlenecks and prevents external service configuration from blocking local testing.",
        },
      ],
    },
    scopeMaturity: {
      tocLabel: "Production Scope",
      eyebrow: "PRODUCTION SCOPE & TEAM OWNERSHIP",
      heading: "In Production (~30 Modules · 89 Screens) vs. Synthetic Public Case Study",
      implementedTitle: "IN PRODUCTION (PRIVATE CLIENT SOFTWARE)",
      futureTitle: "PUBLIC CASE STUDY REPOSITORY",
      futureTone: "blue",
      implemented: [
        "~30 service modules across Audit, Tax, and Corporate Secretarial practices backed by a generic ASP.NET Core base controller",
        "89 Avalonia UI 11.3 (.NET 10) AXAML screens powered by shared CommunityToolkit.Mvvm list, search/filter, and detail base classes",
        "Role-adaptive workspace (Admin, Audit, Tax, Secretarial, Staff) with branch-scoped data isolation and 30-day soft-delete retention",
        "One-time email code (OTP) edit approval, Cloudflare R2 with local disk fallback, QuestPDF + PDFium reporting, and xUnit & Moq tests",
      ],
      futureImprovements: [
        "Source code belongs to the private accounting firm client and remains closed-source",
        "Public architecture & engineering-decisions documentation available on GitHub (Nexora-Software-Solutions/audit-practice-management-case-study)",
        "Every client name, figure, and record shown in screenshots is synthetic",
      ],
    },
    workflowSchematic: {
      label: "Role-Adaptive Desktop, Generic API & Hybrid Storage Pipeline",
      tag: "IN PRODUCTION",
      stages: [
        {
          step: "01",
          title: "Role-Adaptive Login",
          desc: "JWT + BCrypt session shapes modules & theme to role and branch",
        },
        {
          step: "02",
          title: "Generic API & Codes",
          desc: "~30 modules generate sequential codes & enforce 30-day soft-delete",
        },
        {
          step: "03",
          title: "OTP Edit Approval",
          desc: "Sensitive edits require email OTP verification & log workspace activity",
        },
        {
          step: "04",
          title: "R2 & QuestPDF",
          desc: "Cloudflare R2 (local fallback) + client-side QuestPDF & PDFium",
        },
      ],
    },
    visualsNote:
      "All four 1440×900 captures below were taken from the Avalonia UI 11.3 desktop client using synthetic data (source code belongs to the private client; zero real client names, figures, or credentials appear anywhere).",
  },
};
