import type { Project } from "../../types/portfolio";

export const vatInvoiceProject: Project = {
  slug: "vat-fuel-tax-invoice-generator",
  projectNumber: "04",
  name: "VAT Fuel Tax Invoice Generator",
  category: "Progressive Web Application / Billing and Tax Compliance",
  shortDescription:
    "An offline-first Progressive Web App for Sri Lankan fuel stations and fleet operators that converts VAT-inclusive pump sales into itemized, print-calibrated A4 tax invoices with real-time cloud synchronization.",
  homeLayout: "utility-spotlight",
  status: {
    summaryLabel: "Completed · Production Ready",
    badges: [
      { key: "completed", label: "Completed" },
      { key: "production-ready", label: "Production Ready" },
    ],
    parts: [
      {
        area: "Mobile Workflow, Reverse-VAT & A4 PDF Engine",
        state: "completed",
        summary:
          "100% complete — two-step forecourt entry, 18% reverse-VAT math, and viewport-independent 794×1123 A4 PDF export.",
      },
      {
        area: "Offline PWA & Firestore Multi-Device Sync",
        state: "completed",
        summary:
          "95% complete — Workbox precaching, localStorage persistence, and real-time Firestore onSnapshot sync.",
      },
    ],
  },
  technologies: [
    "React 18",
    "TypeScript",
    "Tailwind CSS",
    "Vite",
    "PWA / Workbox",
    "jsPDF",
    "html2canvas",
    "Firebase Firestore",
  ],
  keyContributions: [
    "Bidirectional 18% reverse-VAT engine (gross LKR ↔ litres) with Number.EPSILON rounding & LKR words",
    "Off-screen 794×1123 A4 PDF rasterization (scale: 3) + @media print calibration from mobile & desktop",
    "Offline-first Workbox PWA with localStorage, sequential YYMMM_PLC1_0000 numbering & Firestore sync",
  ],
  disclaimer:
    "Engineered for offline calculation accuracy and A4 formatting without claiming government certification.",
  screenshot: {
    src: "/images/projects/vat-invoice-generator/vat-a4-preview-1440.png",
    alt: "VAT Fuel Tax Invoice Generator 1440x900 desktop A4 Tax Invoice preview modal showing supplier/purchaser TIN grid, itemized fuel lines, 18% VAT split, and LKR amount in words",
    width: 1440,
    height: 900,
    caption:
      "Desktop A4 Tax Invoice Preview (1440x900) — Sequential invoice 26DEC_PLC1_0043 with supplier/purchaser TIN grid, itemized fuel breakdown, 18% VAT split, and LKR amount-in-words.",
  },
  screenshots: [
    {
      src: "/images/projects/vat-invoice-generator/vat-a4-preview-1440.png",
      alt: "VAT Fuel Tax Invoice Generator 1440x900 desktop A4 Tax Invoice preview modal showing supplier/purchaser TIN grid, itemized fuel lines, 18% VAT split, and LKR amount in words",
      width: 1440,
      height: 900,
      caption:
        "A4 Tax Invoice Preview (1440x900) — Print-calibrated A4 portrait layout (26DEC_PLC1_0043) with itemized multi-fuel lines, net value, 18% VAT split, grand total (66,720.00), and LKR words.",
    },
    {
      src: "/images/projects/vat-invoice-generator/vat-mobile-entry-390.png",
      alt: "VAT Fuel Tax Invoice Generator 390x844 mobile Step 2 fuel entry view showing Auto Diesel grade selector, linked gross LKR and litre inputs, live VAT summary card, and sticky action bar",
      width: 390,
      height: 844,
      caption:
        "Mobile-First Forecourt Entry (390x844) — Configurable fuel grade selector, bidirectional gross-amount & litre inputs, live 18% VAT breakdown card, and sticky action bar.",
    },
    {
      src: "/images/projects/vat-invoice-generator/vat-history-or-export-1440.png",
      alt: "VAT Fuel Tax Invoice Generator 1440x900 Saved Tax Invoices history view displaying searchable invoice cards, TIN/phone metadata, and Preview, Download PDF, and Delete actions",
      width: 1440,
      height: 900,
      caption:
        "Saved Tax Invoices History & Buyers Directory (1440x900) — Instant search across invoice numbers, TINs, phone numbers, and fuel grades with one-click Preview and PDF re-export.",
    },
  ],
  conceptVisual: {
    badgeLabel: "Offline PWA & A4 PDF Architecture",
    title: "Offline PWA ↔ 18% Reverse-VAT ↔ A4 PDF",
    subtitle:
      "Two-step forecourt entry with Workbox offline caching, Firestore sync, and 794×1123 PDF export.",
    nodes: [
      {
        id: "pwa-storage",
        label: "Mobile PWA + Firestore Sync",
        shortLabel: "Workbox PWA + Firestore",
        detail: "localStorage cache + persistentLocalCache real-time sync",
        tone: "blue",
      },
      {
        id: "vat-engine",
        label: "18% Reverse-VAT Engine",
        shortLabel: "gross / 1.18 + Number.EPSILON",
        detail: "Bidirectional LKR ↔ litres + LKR amount-in-words",
        tone: "emerald",
      },
      {
        id: "pdf-output",
        label: "A4 PDF & Print Calibration",
        shortLabel: "794×1123 scale:3 A4 PDF",
        detail: "Off-screen html2canvas + jsPDF + @media print rules",
        tone: "neutral",
      },
    ],
    footerNote:
      "Completed (~98%) — real captures below taken with non-sensitive sample business data.",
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
        "Offline-first Progressive Web App converting VAT-inclusive pump sales into itemized, print-calibrated A4 tax invoices with real-time cloud sync.",
      paragraphs: [
        "The VAT Fuel Tax Invoice Generator is a mobile-first Progressive Web Application engineered to streamline tax-invoice issuance at the forecourt and back office. Designed around a two-step field data-entry workflow, it lets attendants select or autofill frequent fleet buyers, choose from configurable pump fuel grades, and enter either the gross transaction amount or fuel quantity in litres to compute deterministic 18% reverse-VAT breakdowns in real time.",
        "Each transaction is rendered into a print-calibrated A4 tax invoice template with itemized net values, VAT splits, grand totals, and Sri Lankan Rupees amount-in-words, exportable to high-resolution A4 PDF directly in the browser. Built with an offline-first architecture combining localStorage, Workbox service-worker caching, and real-time Firebase Firestore synchronization, the application keeps station profiles, fuel rates, buyer directories, and invoice histories consistent across mobile and desktop devices.",
      ],
      scopeMetadata: [
        { label: "Overall Completion", value: "Completed (~98%)" },
        { label: "Status", value: "Completed · Production Ready" },
        { label: "VAT & PDF Engine", value: "18% Reverse-VAT · 794×1123 A4" },
        { label: "Offline & Sync", value: "Workbox PWA · Firestore · localStorage" },
      ],
    },
    disclaimer:
      "Scope Note: Built for offline calculation precision, A4 print/PDF formatting, and sequential record keeping at fuel stations and fleet back offices without claiming official government or revenue-authority certification.",
    objectives: [
      "Streamline two-step mobile forecourt data entry with frequent fleet buyer autofill and configurable VAT-inclusive fuel rates.",
      "Compute deterministic 18% reverse-VAT splits from either gross LKR payment or fuel quantity (litres) using two-decimal Number.EPSILON rounding.",
      "Produce identical, high-resolution A4 portrait PDFs from both 390px mobile viewports and desktop browsers via off-screen 794×1123 rasterization.",
      "Guarantee uninterrupted offline operation via Workbox precaching and localStorage while synchronizing invoices, buyers, and settings across devices via Firestore.",
    ],
    architecture: {
      heading: "Offline-First PWA, Reverse-VAT Engine & Off-Screen A4 PDF Pipeline",
      summary:
        "The application runs a deterministic client-side state and calculation loop backed by `localStorage` and Workbox (`vite-plugin-pwa`), synchronized across devices through Firebase Firestore `onSnapshot` listeners with `persistentLocalCache`.",
      flowTitle: "FORECOURT ENTRY, VAT CALCULATION & A4 PDF PIPELINE",
      layers: [
        {
          id: "mobile-ui",
          layer: "01 · Two-Step Forecourt UI & Buyer Autofill [100%]",
          technology: "React 18 · TypeScript · Tailwind CSS",
          responsibility:
            "Guides attendants through buyer selection (`BuyerList.tsx` autocomplete) and linked fuel entry (`FuelCalculator.tsx`) with sticky `A4 Preview`, `Download PDF`, and `Save & Next` controls.",
          connectsTo: "Passes validated items to vatCalculator.ts & InvoiceDocument.tsx",
          tone: "blue",
        },
        {
          id: "vat-engine",
          layer: "02 · Reverse-VAT & Sequential Numbering [100%]",
          technology: "vatCalculator.ts · numberToWords.ts · storage.ts",
          responsibility:
            "Derives net value (`gross / 1.18`) and 18% VAT (`gross - net`) with `Number.EPSILON` rounding, converts totals to LKR words, and manages date-aware `YYMMM_PLC1_0000` invoice IDs.",
          connectsTo: "Feeds itemized totals into A4 preview & history ledger",
          tone: "emerald",
        },
        {
          id: "pdf-layer",
          layer: "03 · Viewport-Independent A4 PDF & Print [100%]",
          technology: "pdfExport.ts · jsPDF · html2canvas · @media print",
          responsibility:
            "Clones `InvoiceDocument.tsx` into an off-screen `794px × 1123px` light-mode container and rasterizes at `scale: 3` via `html2canvas` + `jsPDF`, alongside `@page { size: A4 portrait }` CSS.",
          connectsTo: "Triggers auto-save into InvoiceHistory & Firestore sync",
          tone: "neutral",
        },
        {
          id: "pwa-firestore",
          layer: "04 · Workbox PWA & Real-Time Firestore Sync [95%]",
          technology: "vite-plugin-pwa · localStorage · Firebase Firestore",
          responsibility:
            "Precaches app assets via Workbox `generateSW`, persists local state immediately, and reconciles `invoices`, `buyers`, and `settings` collections across devices via `persistentLocalCache`.",
          connectsTo: "Keeps mobile forecourt and desktop back-office state unified",
          tone: "blue",
        },
      ],
      dataFlowSteps: [
        "Attendant selects or autofills a fleet buyer in Step 1 (`BuyerList.tsx`) and picks configurable pump fuel grades in Step 2 (`FuelCalculator.tsx`).",
        "Entering either gross LKR or litres updates the linked counterpart and computes `amountExclVat = round(gross / 1.18)` and `vatAmount = round(gross - amountExclVat)`.",
        "`pdfExport.ts` clones `InvoiceDocument.tsx` into a `794px × 1123px` off-screen light-mode wrapper, capturing at `scale: 3` into an A4 portrait PDF and auto-saving the invoice.",
        "`storage.ts` and `firebaseSync.ts` persist the deduplicated `YYMMM_PLC1_0000` record locally and synchronize it across connected station devices.",
      ],
    },
    calculationBlueprint: {
      title: "BIDIRECTIONAL 18% REVERSE-VAT & A4 DOCUMENT STRUCTURE",
      subtitle:
        "Deterministic `Number.EPSILON` two-decimal arithmetic paired with a print-calibrated `210mm × 297mm` invoice layout.",
      modes: [
        {
          mode: "Gross LKR → Net & 18% VAT (`vatCalculator.ts`)",
          formula: "amountExclVat = round((gross / 1.18) + Number.EPSILON) · vatAmount = round(gross - amountExclVat)",
          precisionNote:
            "Derives litres (`gross / pumpRate`), enforces `amountExclVat + vatAmount === gross`, and formats LKR amount-in-words (`numberToWords.ts`).",
          tone: "blue",
        },
        {
          mode: "Litres × Pump Rate → Gross & VAT Split (`FuelCalculator.tsx`)",
          formula: "gross = round(litres * pumpRate) · amountExclVat = round(gross / 1.18) · vatAmount = gross - amountExclVat",
          precisionNote:
            "Supports configurable VAT-inclusive rates (`95 Octane Petrol`, `Super Diesel`, `92 Petrol`, `Auto Diesel`) and multi-item totals (`calculateInvoiceTotals`).",
          tone: "emerald",
        },
      ],
      a4Zones: [
        { zone: "Header & TIN Grid", content: "Station profile, supplier/purchaser TINs, addresses, and `YYMMM_PLC1_0000` invoice ID" },
        { zone: "Delivery & Vehicle", content: "Invoice date (auto-syncing prefix), vehicle number, and payment mode" },
        { zone: "Itemized Fuel Table", content: "Grade, pump rate, litres, net value (excl. VAT), and 18% VAT per line" },
        { zone: "Totals & LKR Words", content: "Total excl. VAT, total 18% VAT, grand total (`en-LK`), and Sri Lankan Rupees words" },
      ],
    },
    technologyStack: [
      {
        name: "React 18 & TypeScript",
        category: "Frontend & Workflow (100%)",
        role: "Powers the two-step forecourt workflow, frequent buyers autocomplete, searchable history, and settings modal.",
      },
      {
        name: "Tailwind CSS & Lucide React",
        category: "Responsive Styling & Controls",
        role: "Delivers mobile-first forecourt touch targets, light/dark toggle, and clean print-safe document styling.",
      },
      {
        name: "jsPDF & html2canvas",
        category: "Client-Side A4 PDF Engine (100%)",
        role: "Rasterizes an off-screen `794px × 1123px` light-mode clone at `scale: 3` for uniform A4 portrait PDFs from any device.",
      },
      {
        name: "Vite & PWA / Workbox",
        category: "Offline Precaching (95%)",
        role: "Bundles assets and generates a Workbox service worker (`generateSW`) so forecourt invoicing works without connectivity.",
      },
      {
        name: "Firebase Firestore",
        category: "Real-Time Cloud Sync (95%)",
        role: "Synchronizes `invoices`, `buyers`, and `settings` collections across mobile and desktop devices using `persistentLocalCache`.",
      },
    ],
    coreImplementation: {
      heading: "Core Implemented Engineering Modules (~98% Complete)",
      areas: [
        {
          id: "vat-engine-impl",
          title: "Bidirectional Reverse-VAT Calculation Engine (`vatCalculator.ts`)",
          summary:
            "Synchronizes gross LKR input and fuel quantity (litres) against configurable VAT-inclusive pump rates.",
          details: [
            "Computes `amountExclVat = round(gross / 1.18)` and `vatAmount = round(gross - amountExclVat)` with `Number.EPSILON` two-decimal rounding across multi-item invoices.",
            "Formats values in `en-LK` currency and generates Sri Lankan Rupees amount-in-words (`numberToWords.ts`).",
          ],
        },
        {
          id: "a4-pdf-impl",
          title: "Viewport-Independent A4 PDF & Print Calibration (`pdfExport.ts`)",
          summary:
            "Produces crisp light-mode A4 portrait PDFs identically from 390px mobile screens and desktop browsers.",
          details: [
            "Clones `InvoiceDocument.tsx` into an off-screen `794px × 1123px` container stripped of dark-mode classes and rasterizes at `scale: 3` via `html2canvas` + `jsPDF`.",
            "Pairs client-side PDF export with native CSS `@media print` (`@page { size: A4 portrait; margin: 0; }`) rules.",
          ],
        },
        {
          id: "sequential-numbering",
          title: "Date-Aware Sequential Invoice Numbering & Buyers Directory",
          summary:
            "Manages `YYMMM_PLC1_0000` invoice IDs (`26DEC_PLC1_0043`) alongside searchable fleet buyer autofill.",
          details: [
            "Synchronizes the `YYMMM` prefix automatically when the invoice date changes and deduplicates IDs so downloading before saving never double-increments.",
            "Maintains a `buyers` Firestore collection and local cache (`BuyerList.tsx`) for one-click TIN, phone, and address autofill.",
          ],
        },
        {
          id: "offline-firestore",
          title: "Offline-First Workbox PWA, History & Real-Time Firestore Sync",
          summary:
            "Workbox precaching, `localStorage` persistence, searchable invoice history, and `onSnapshot` multi-device sync.",
          details: [
            "Auto-saves newly downloaded invoices into `InvoiceHistory.tsx` with instant search across invoice numbers, buyer TINs, phones, and fuel grades.",
            "Uses Firestore `persistentLocalCache` and `persistentMultipleTabManager` to keep mobile and back-office devices in sync.",
          ],
        },
      ],
    },
    challengesAndDecisions: {
      heading: "Engineering Challenges & Technical Decisions",
      items: [
        {
          challenge:
            "Exporting full-size A4 portrait PDFs from narrow 390px mobile forecourt screens or active dark-mode sessions without layout clipping.",
          decision:
            "Clone `InvoiceDocument.tsx` into a detached `794px × 1123px` light-mode DOM container and capture at `scale: 3` via `html2canvas` + `jsPDF`.",
          rationale:
            "Decouples PDF geometry from the user's viewport width and theme mode so every exported invoice prints identically.",
        },
        {
          challenge:
            "Preventing sequential invoice numbers from skipping when an attendant downloads a PDF before clicking Save.",
          decision:
            "Derive and deduplicate `YYMMM_PLC1_0000` identifiers atomically while auto-persisting downloaded invoices into local and Firestore history.",
          rationale:
            "Eliminates duplicate sequence increments and ensures every issued PDF has a corresponding saved record.",
        },
        {
          challenge:
            "Ensuring uninterrupted forecourt usage across flaky mobile connections while keeping back-office records synchronized.",
          decision:
            "Pair Workbox `generateSW` asset precaching and synchronous `localStorage` writes with Firestore `persistentLocalCache` and `onSnapshot` listeners.",
          rationale:
            "Forecourt attendants never block on network latency, and updates propagate automatically once connectivity stabilizes.",
        },
      ],
    },
    scopeMaturity: {
      tocLabel: "Completion (~98%)",
      eyebrow: "COMPLETION BREAKDOWN (~98% OVERALL)",
      heading: "Completed Production Scope vs. Optional Future Enhancements",
      implementedTitle: "COMPLETED & VERIFIED (~98%)",
      futureTitle: "OPTIONAL FUTURE ENHANCEMENTS",
      futureTone: "blue",
      implemented: [
        "Frontend UI & Mobile-First Workflow (100%): Two-step entry, sticky bar, light/dark toggle, frequent buyers autocomplete & settings modal",
        "Reverse-VAT & Financial Engine (100%): Bidirectional gross LKR ↔ litres math, 18% reverse-VAT split, Number.EPSILON rounding & LKR words",
        "A4 Print & PDF Export Engine (100%): Off-screen 794×1123 light-mode clone at scale: 3 via html2canvas + jsPDF + @media print rules",
        "Offline-First & Cloud Persistence (95%): Workbox PWA precaching, localStorage, sequential YYMMM_PLC1_0000 IDs & Firestore onSnapshot sync",
      ],
      futureImprovements: [
        "Multi-cashier Firebase Auth / Firestore RBAC security rules for station logins",
        "Bulk monthly VAT return summary CSV / Excel exports for accounting software ingestion",
        "Automated Vitest + Playwright CI regression tests for VAT rounding edge cases and PDF exports",
      ],
    },
    workflowSchematic: {
      label: "Forecourt Entry → Reverse-VAT → A4 PDF & Sync",
      tag: "PWA WORKFLOW",
      stages: [
        {
          step: "01",
          title: "Buyer & Grade",
          desc: "Autofill fleet buyer (`BuyerList.tsx`) and select pump fuel grade",
        },
        {
          step: "02",
          title: "18% Reverse-VAT",
          desc: "Bidirectional LKR ↔ litres with Number.EPSILON rounding",
        },
        {
          step: "03",
          title: "A4 Scale-3 PDF",
          desc: "Off-screen 794×1123 light-mode capture via html2canvas + jsPDF",
        },
        {
          step: "04",
          title: "PWA + Firestore",
          desc: "Offline Workbox cache + real-time multi-device sync",
        },
      ],
    },
    visualsNote:
      "All three captures below were taken against the live VAT Fuel Tax Invoice Generator application using non-sensitive sample business and fleet data, demonstrating the desktop A4 preview, mobile-first Step 2 entry, and searchable invoice history.",
  },
};
