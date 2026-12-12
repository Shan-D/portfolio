import type { Project } from "../../types/portfolio";

export const vatInvoiceProject: Project = {
  slug: "vat-fuel-tax-invoice-generator",
  projectNumber: "04",
  name: "VAT Fuel Tax Invoice Generator",
  category: "Progressive Web Application / Billing and Tax Compliance",
  shortDescription:
    "A mobile-first, offline-capable web application designed to generate compliant VAT fuel tax invoices with configurable monthly pricing, bi-directional 18% tax calculations and persistent local profile storage.",
  homeLayout: "utility-spotlight",
  status: {
    summaryLabel: "Completed",
    badges: [{ key: "completed", label: "Completed" }],
  },
  technologies: [
    "React",
    "Node.js",
    "LocalStorage",
    "Offline PWA Architecture",
    "Client-Side PDF Generation",
    "A4 Standard PDF Layout",
  ],
  keyContributions: [
    "Offline-first PWA with LocalStorage sequential numbering",
    "Bi-directional 18% VAT calculation and rounding precision",
    "Client-side A4 PDF invoice generation for mobile workflows",
  ],
  disclaimer:
    "Engineered for offline calculation accuracy and A4 formatting without claiming government certification.",
  conceptVisual: {
    badgeLabel: "Concept Visual — Preview Pending",
    title: "Offline PWA ↔ Client-Side A4 PDF",
    subtitle: "Zero-server sequential invoicing, 18% VAT logic, and printable A4 output.",
    nodes: [
      {
        id: "pwa",
        label: "Mobile-First React PWA",
        shortLabel: "Mobile React PWA",
        detail: "Rapid forecourt entry & record validation",
        tone: "blue",
      },
      {
        id: "math",
        label: "18% VAT Engine + LocalStorage",
        shortLabel: "18% VAT + LocalStorage",
        detail: "Bi-directional math, profiles & sequential IDs",
        tone: "emerald",
      },
      {
        id: "pdf",
        label: "Client-Side A4 PDF Renderer",
        shortLabel: "A4 PDF Generator",
        detail: "Offline print-ready standard A4 layout",
        tone: "neutral",
      },
    ],
    footerNote: "Concept schematic shown until genuine invoice previews are supplied.",
  },
  links: {
    repositoryUrl: undefined,
    liveDemoUrl: undefined,
    repositoryStatusNote: "Repository link not yet published",
    caseStudyReady: true,
    caseStudyStatusNote: "Explore Case Study",
  },
  caseStudy: {
    presentationVariant: "offline-pwa-utility",
    overview: {
      headline:
        "Mobile-first, offline-capable invoice generation combining LocalStorage persistence, bi-directional 18% VAT precision, and client-side A4 PDF output.",
      paragraphs: [
        "VAT Fuel Tax Invoice Generator is a completed Progressive Web Application built for rapid forecourt data entry and reliable invoice generation without requiring a continuous internet connection or central database.",
        "By combining configurable monthly fuel pricing, persistent supplier/purchaser profiles in LocalStorage, deterministic sequential invoice numbering, bi-directional 18% tax math, and client-side A4 PDF rendering, the application operates completely inside the user's browser environment.",
      ],
      scopeMetadata: [
        { label: "Application Type", value: "Offline-First Progressive Web App" },
        { label: "Delivery Status", value: "Completed" },
        { label: "Tax & Document Scope", value: "18% Bi-Directional VAT · Standard A4 PDF" },
        { label: "Persistence Model", value: "Browser LocalStorage (Zero Central DB)" },
      ],
    },
    disclaimer:
      "Scope Notice: This application is engineered for offline invoice calculation precision, supplier/purchaser record validation, and A4 PDF formatting. It makes no claim of official government, revenue-authority, or regulatory certification.",
    objectives: [
      "Enable reliable forecourt invoice creation in offline or low-connectivity environments through Progressive Web Application caching.",
      "Persist configurable monthly pricing, supplier/purchaser profiles, and sequential invoice counters locally without a backend database.",
      "Compute accurate 18% VAT totals bi-directionally (from net subtotal to gross total, and reverse-derived from gross total) with consistent rounding.",
      "Generate clean, print-ready A4 standard PDF invoices entirely on the client device.",
      "Enforce compliance-driven form validation on supplier and purchaser fields through a mobile-first rapid-entry interface.",
    ],
    architecture: {
      heading: "Offline PWA Shell, LocalStorage State & Client-Side A4 PDF Pipeline",
      summary:
        "Designed as a self-contained browser runtime: static assets and calculation modules cache for offline execution, LocalStorage maintains profiles and invoice sequences, and the PDF engine renders standard A4 documents directly on the device.",
      flowTitle: "OFFLINE PWA & LOCALSTORAGE STATE FLOW",
      layers: [
        {
          id: "pwa-shell",
          layer: "01 · Offline PWA Shell",
          technology: "React · Offline PWA Architecture",
          responsibility:
            "Caches the mobile-first interface and validation rules locally so forecourt entry works immediately even when network access drops.",
          connectsTo: "Reads & updates persisted profiles and counters in LocalStorage",
          tone: "blue",
        },
        {
          id: "state-engine",
          layer: "02 · Persistence & 18% VAT Engine",
          technology: "LocalStorage · Precision Calculation Logic",
          responsibility:
            "Stores monthly fuel price configurations, reusable supplier/purchaser profiles, and sequential invoice IDs while resolving net/gross 18% VAT calculations.",
          connectsTo: "Feeds validated invoice line items and totals into the PDF layout builder",
          tone: "emerald",
        },
        {
          id: "pdf-output",
          layer: "03 · Document & Print Output",
          technology: "Client-Side PDF Generation · A4 Standard Layout",
          responsibility:
            "Assembles supplier details, purchaser records, tax breakdown, and sequential invoice numbers into a consistent A4 print format without server round-trips.",
          connectsTo: "Outputs downloadable/printable A4 PDF directly on the user's device",
          tone: "neutral",
        },
      ],
      dataFlowSteps: [
        "Operator opens the installed or cached PWA on mobile and selects or updates configurable monthly fuel pricing and supplier/purchaser profiles.",
        "Rapid-entry form validates required supplier and purchaser records before accepting invoice quantities or gross/net target amounts.",
        "Bi-directional 18% VAT engine calculates net value, tax amount, and rounded gross total deterministically.",
        "LocalStorage increments and stores the sequential invoice number while the client-side PDF generator renders an A4 standard invoice ready for print or export.",
      ],
    },
    calculationBlueprint: {
      title: "BI-DIRECTIONAL 18% VAT PIPELINE & A4 DOCUMENT BLUEPRINT",
      subtitle:
        "Conceptual calculation paths and standard A4 page structure (no real customer records or fabricated invoice previews).",
      modes: [
        {
          mode: "Forward Calculation (Net → Gross)",
          formula: "VAT = round(Net × 0.18)  |  Gross = Net + VAT",
          precisionNote:
            "Applies consistent decimal rounding on tax computation so line items, VAT summary, and payable total reconcile cleanly.",
          tone: "blue",
        },
        {
          mode: "Reverse Calculation (Gross → Net)",
          formula: "Net = round(Gross ÷ 1.18)  |  VAT = Gross − Net",
          precisionNote:
            "Derives pre-tax base from gross forecourt amounts and computes VAT as the exact remainder to prevent penny/cent drift.",
          tone: "emerald",
        },
      ],
      a4Zones: [
        {
          zone: "A4 Zone 01 · Header & Sequence",
          content: "Invoice title, timestamp, and locally incremented sequential invoice ID",
        },
        {
          zone: "A4 Zone 02 · Party Records",
          content: "Validated supplier profile & purchaser details loaded from LocalStorage",
        },
        {
          zone: "A4 Zone 03 · Fuel & Pricing Rows",
          content: "Configured monthly unit pricing, quantity, and derived subtotal values",
        },
        {
          zone: "A4 Zone 04 · 18% VAT Summary",
          content: "Reconciled net amount, 18% VAT breakdown, and final payable total",
        },
      ],
    },
    technologyStack: [
      {
        name: "React",
        category: "Frontend UI Architecture",
        role: "Drives the mobile-first multi-section invoice form, live calculation feedback, and saved profile controls.",
      },
      {
        name: "Node.js",
        category: "Build & Tooling Runtime",
        role: "Powers the application build pipeline, dependency tooling, and PWA asset bundling.",
      },
      {
        name: "LocalStorage",
        category: "Client State Persistence",
        role: "Persists monthly pricing settings, reusable supplier/purchaser profiles, and sequential invoice numbering locally without a central database.",
      },
      {
        name: "Offline PWA Architecture",
        category: "Reliability & Caching Layer",
        role: "Enables installable mobile access and offline execution in forecourt environments with intermittent connectivity.",
      },
      {
        name: "Client-Side PDF Generation",
        category: "Document Rendering Engine",
        role: "Generates formatted invoice PDFs directly in the browser without uploading transaction data to an external rendering server.",
      },
      {
        name: "A4 Standard PDF Layout",
        category: "Print & Document Formatting",
        role: "Structures margins, typography, party blocks, and 18% tax tables for predictable physical A4 printing.",
      },
    ],
    coreImplementation: {
      heading: "Offline Reliability, VAT Precision & Client-Side PDF Engineering",
      areas: [
        {
          id: "offline-pwa",
          title: "Offline-First Progressive Web Application Architecture",
          summary:
            "Built to remain functional in forecourt conditions without depending on continuous mobile data connectivity.",
          details: [
            "Caches UI assets and client-side calculation logic locally so invoice workflows launch reliably offline.",
            "Eliminates network wait states during active customer billing by executing validation, math, and PDF rendering on-device.",
          ],
        },
        {
          id: "local-persistence",
          title: "LocalStorage Persistence & Sequential Numbering",
          summary:
            "Maintains operational continuity across browser sessions without a central server database.",
          details: [
            "Stores configurable monthly pricing schedules and recurring supplier/purchaser profiles so operators avoid repetitive re-typing.",
            "Tracks sequential invoice counters in LocalStorage with deterministic increment rules upon finalized invoice generation.",
          ],
        },
        {
          id: "vat-precision",
          title: "Bi-Directional 18% VAT Logic & Rounding Precision",
          summary:
            "Supports both forward (net-to-gross) and reverse (gross-to-net) 18% tax workflows with reconciled totals.",
          details: [
            "Computes net, 18% VAT, and gross values symmetrically so operators entering an inclusive forecourt pump total get an exact reconciled breakdown.",
            "Handles rounding boundaries explicitly so displayed Net + VAT always equals the printed Gross total.",
          ],
        },
        {
          id: "a4-pdf",
          title: "Client-Side A4 PDF Generation & Print Formatting",
          summary:
            "Produces structured A4 invoices directly in the browser ready for standard office or thermal-companion A4 printers.",
          details: [
            "Maps validated form state into fixed A4 coordinate zones with clear supplier, purchaser, line-item, and tax-summary alignment.",
            "Operates entirely client-side for speed, privacy, and zero dependency on server-side PDF workers.",
          ],
        },
        {
          id: "mobile-validation",
          title: "Mobile-First Rapid Entry & Compliance-Driven Validation",
          summary:
            "Ergonomic touch-friendly layout enforcing structured supplier and purchaser record completeness before output.",
          details: [
            "Prioritizes large, scannable inputs and minimal step friction suited to handheld forecourt usage.",
            "Validates required supplier and purchaser identifiers and numeric constraints before enabling PDF export.",
          ],
        },
      ],
    },
    challengesAndDecisions: {
      heading: "Engineering Challenges & Architectural Decisions",
      items: [
        {
          challenge:
            "Preventing floating-point rounding drift when reversing 18% VAT from inclusive gross fuel totals.",
          decision:
            "Round the derived net amount cleanly and calculate VAT as Gross minus rounded Net rather than rounding Net and VAT independently.",
          rationale:
            "Guarantees strict arithmetic consistency (`Net + VAT === Gross`) on every printed invoice.",
        },
        {
          challenge:
            "Maintaining sequential invoice numbers and reusable profiles without a central database server.",
          decision:
            "Persist structured state namespaces in browser LocalStorage for supplier/purchaser profiles, monthly pricing, and monotonic local counters.",
          rationale:
            "Keeps the app zero-infrastructure and 100% offline-capable while preserving reliable single-device sequencing.",
        },
        {
          challenge:
            "Producing consistent A4 print documents from a mobile-first screen layout.",
          decision:
            "Decouple the mobile data-entry UI from a dedicated client-side A4 PDF layout template.",
          rationale:
            "Ensures handheld usability during input while guaranteeing crisp, predictable A4 proportions on print.",
        },
      ],
    },
    workflowSchematic: {
      label: "Concept Offline Invoice Workflow Schematic — Genuine Previews Pending",
      tag: "OFFLINE PWA FLOW",
      stages: [
        {
          step: "01",
          title: "Monthly Price & Profile",
          desc: "Load saved supplier/purchaser records & pricing from LocalStorage",
        },
        {
          step: "02",
          title: "Bi-Directional 18% Math",
          desc: "Compute net-to-gross or gross-to-net with exact rounding",
        },
        {
          step: "03",
          title: "Sequential Invoice ID",
          desc: "Validate compliance fields & advance local counter",
        },
        {
          step: "04",
          title: "Client-Side A4 PDF",
          desc: "Render printable standard A4 document fully offline",
        },
      ],
    },
    visualsNote:
      "Genuine UI screenshots and sample A4 PDF captures for VAT Fuel Tax Invoice Generator have not yet been supplied. The concept diagrams below illustrate the implemented offline PWA state flow, 18% VAT pipeline, and A4 document zones without fabricating screenshots.",
  },
};
