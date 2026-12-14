import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const outDir = path.join(rootDir, "linkedin-carousels");
const imagesDir = path.join(rootDir, "public", "images", "projects");

function loadPlaywright() {
  const candidates = [
    "playwright",
    "playwright-core",
    path.join(
      process.env.APPDATA || "",
      "npm",
      "node_modules",
      "@playwright",
      "mcp",
      "node_modules",
      "playwright-core"
    ),
  ];

  for (const id of candidates) {
    try {
      return require(id);
    } catch {
      // Try next candidate
    }
  }
  throw new Error(
    "Could not locate playwright or playwright-core. Install playwright or ensure global @playwright/mcp is available."
  );
}

function loadImageDataUri(relPath) {
  const fullPath = path.join(imagesDir, relPath);
  if (!fs.existsSync(fullPath)) {
    throw new Error(`Missing screenshot asset: ${fullPath}`);
  }
  const ext = path.extname(fullPath).slice(1).toLowerCase();
  const mime = ext === "webp" ? "image/webp" : "image/png";
  const b64 = fs.readFileSync(fullPath).toString("base64");
  return `data:${mime};base64,${b64}`;
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function countPdfPages(pdfBuffer) {
  const text = pdfBuffer.toString("latin1");
  const matches = text.match(/\/Type\s*\/Page\b/g);
  return matches ? matches.length : 0;
}

function buildCarousels() {
  return [
    {
      fileName: "01-tradex-architecture-brief.pdf",
      projectName: "TradeX",
      headerTag: "Quantitative AI · ~85% Live",
      page1: {
        title: "Quantitative Market Analysis Terminal",
        subtitle:
          "Full-stack market analysis & paper-trading platform separating deterministic quantitative modeling from AI-assisted risk triage.",
        tags: ["Python", "FastAPI", "React 19", "TypeScript", ".NET 10"],
        whyBuilt:
          "Most retail trading tools mix unverified LLM opinions with price charts. TradeX isolates deterministic technical indicators, 1,000-path Monte Carlo compounding, and circuit-breaker guardrails from structured Gemini incident classification.",
        meta: [
          { label: "Domain", value: "Quantitative Research & Simulation" },
          { label: "Role", value: "Full-Stack & Quant Systems Engineer" },
          { label: "Status", value: "Core Terminal Live (~85%)" },
          { label: "Target", value: "Web Terminal & .NET 10 Core" },
        ],
        figure: {
          label: "Figure 1 · Live Trading Terminal (1440×900)",
          src: loadImageDataUri("tradex/tradex-dashboard-1440.png"),
          caption:
            "TradingView Lightweight Charts v5 candlesticks, 200-bar Binance WebSocket stream, and live AI Outcome / incident telemetry.",
        },
      },
      page2: {
        intro:
          "Five coordinated subsystems power real-time streaming, probabilistic forecasting, and automated risk enforcement.",
        modules: [
          {
            num: "01",
            name: "Live Binance WebSocket Terminal",
            desc: "Ingests 1-minute OHLCV ticks into a 200-bar ring buffer with Lightweight Charts v5 rendering.",
          },
          {
            num: "02",
            name: "2-Input AI Outcome Forecaster",
            desc: "Pairs closed-bar EMA 20/50, RSI 14, ATR %, and Bollinger %B with structured regime outputs.",
          },
          {
            num: "03",
            name: "1,000-Path Monte Carlo Simulator",
            desc: "Models monthly DCA compounding with 5th/50th/95th percentile fan curves and ruin probability.",
          },
          {
            num: "04",
            name: "3-Tier Gemini Incident Pipeline",
            desc: "Routes RSS & yfinance news through Flash-Lite triage, Flash JSON extraction, and macro kill-switch.",
          },
          {
            num: "05",
            name: "Risk Guardrails & Paper Ledger",
            desc: "Enforces drawdown circuit breakers and macro vetoes over a ccxt Binance Spot Testnet ledger.",
          },
        ],
        figures: [
          {
            label: "Figure 2 · Monte Carlo & AI Forecaster (1440×900)",
            src: loadImageDataUri("tradex/tradex-simulation-1440.png"),
            mobile: false,
          },
          {
            label: "Figure 3 · Mobile Terminal View (390×844)",
            src: loadImageDataUri("tradex/tradex-mobile-390.png"),
            mobile: true,
          },
        ],
      },
      page3: {
        layers: [
          {
            tier: "Presentation Tier",
            title: "React 19 + TypeScript + TradingView Lightweight Charts v5",
            detail:
              "12-column analytical dark UI, Recharts percentile fan curves, and live incident feed.",
          },
          {
            tier: "Orchestration & AI Tier",
            title: "FastAPI + Binance WebSockets + 3-Tier Gemini Router",
            detail:
              "REST & stream endpoints, 200-bar ring buffer, ccxt Testnet execution, and Pydantic schemas.",
          },
          {
            tier: "Deterministic Core Tier",
            title: ".NET 10 Clean Architecture + Zero-Lookahead Indicators + Parquet.Net",
            detail:
              "8 closed-bar indicators (SMA, EMA, RSI, MACD, ATR, Supertrend, BB, VWAP) & dual-mode backtester.",
          },
        ],
        stackRows: [
          {
            layer: "Frontend",
            built: "React 19, TS, Lightweight Charts v5, Recharts",
            planned: "Backtest Workbench & order modal",
          },
          {
            layer: "API & Stream",
            built: "FastAPI, Binance WS ring buffer, ccxt Testnet",
            planned: "Multi-symbol WS tracking",
          },
          {
            layer: "AI Pipeline",
            built: "3-tier Gemini routing + offline fallback",
            planned: "Custom alert rule tuning",
          },
          {
            layer: "Quant Core",
            built: ".NET 10 DDD, 8 indicators, Parquet.Net (75 tests)",
            planned: "Persistent session SQLite/Parquet",
          },
        ],
        decisions: [
          {
            title: "Math Before AI",
            desc: "Compute indicators, Monte Carlo percentiles, and position sizing deterministically before calling LLMs.",
          },
          {
            title: "Zero-Lookahead Closed-Bar Indicators",
            desc: "Evaluate signals strictly on closed bars to eliminate intra-bar backtest leakage.",
          },
          {
            title: "3-Tier Model Routing + Offline Fallback",
            desc: "Escalate from Flash-Lite to Flash to Pro only when warranted, with deterministic fallback.",
          },
          {
            title: "Circuit-Breaker Risk Vetoes",
            desc: "Enforce drawdown limits and macro kill-switches at the execution boundary.",
          },
        ],
      },
      page4: {
        challenges: [
          {
            title: "Preventing Lookahead Bias Across Indicators",
            desc: "Separated closed-bar .NET 10 indicator calculations from live tick updates and verified invariants with 56 xUnit + 19 pytest tests.",
          },
          {
            title: "Structured & Resilient LLM Incident Analysis",
            desc: "Enforced strict Pydantic schemas with 3-tier Gemini triage and automatic deterministic fallback when external APIs fail.",
          },
          {
            title: "Syncing Live WebSocket Ticks With Ring Buffers",
            desc: "Maintained a bounded 200-bar in-memory OHLCV buffer so FastAPI REST snapshots and Lightweight Charts stay consistent.",
          },
        ],
        status: {
          built: [
            "FastAPI + Binance WS 200-bar stream",
            "1,000-path Monte Carlo & AI Forecaster",
            "3-tier Gemini news pipeline & kill-switch",
            ".NET 10 core + 75 automated tests",
          ],
          verifying: [
            "390px mobile layout polish",
            "Badge wrapping & positions cards",
          ],
          planned: [
            "Backtesting Workbench UI",
            "Manual paper order ticket modal",
            "Persistent multi-symbol ledger",
          ],
        },
        takeaway:
          "Demonstrates clean separation between deterministic quantitative engineering, real-time WebSocket streaming, and bounded AI risk analysis. Built strictly for research and paper-trading simulation—not investment advice.",
        url: "shandev.tech/projects/tradex",
      },
    },
    {
      fileName: "02-supply-management-architecture-brief.pdf",
      projectName: "Supply Management System",
      headerTag: "Full-Stack Ledger · ~90% Deployed",
      page1: {
        title: "Role-Governed Supply Chain & Inventory Ledger",
        subtitle:
          "Full-stack web platform for tracking cross-border raw material imports, kilogram stock reconciliation, downstream dispatches, and compliance invoices.",
        tags: [
          "React 19",
          "Vite",
          "Tailwind CSS v4",
          "Supabase",
          "PostgreSQL RLS",
          "PL/pgSQL",
          "Cloudflare R2",
        ],
        whyBuilt:
          "Inventory discrepancies between cross-border imports and downstream supplier dispatches require strict stock validation and tamper-evident audit logs—enforced directly in the database rather than trusting client state alone.",
        meta: [
          { label: "Domain", value: "Inventory & Logistics Ledger" },
          { label: "Role", value: "Full-Stack & Database Engineer" },
          { label: "Status", value: "Completed · Deployed (~90%)" },
          { label: "Deployment", value: "React + Supabase + R2 + Railway" },
        ],
        figure: {
          label: "Figure 1 · Executive Stock & Ledger Dashboard (1440×900)",
          src: loadImageDataUri("supply-management/sms-dashboard-1440.png"),
          caption:
            "Apex Supply Co. SCM Platform showing aggregate sourced volume, distributed volume, net available stock (kg), and role-scoped navigation.",
        },
      },
      page2: {
        intro:
          "Direct client-to-BaaS architecture pairs responsive React 19 interfaces with database-enforced stock rules and R2 invoice storage.",
        modules: [
          {
            num: "01",
            name: "Importer & Supplier Directories",
            desc: "Cross-referenced registries with inline edits and ON DELETE RESTRICT integrity checks.",
          },
          {
            num: "02",
            name: "Kilogram Stock Balance Engine",
            desc: "Computes sourced vs. distributed kg per importer and SKU, blocking negative stock.",
          },
          {
            num: "03",
            name: "Shipment & Dispatch Logging",
            desc: "Validates outbound distributions against available warehouse balances before commit.",
          },
          {
            num: "04",
            name: "Cloudflare R2 Invoice Uploads",
            desc: "Attaches PDF and image compliance invoices to ledger rows via S3-compatible AWS SDK v3.",
          },
          {
            num: "05",
            name: "Admin Audit Matrix",
            desc: "Inspects automated INSERT, UPDATE, DELETE, and ROLE_CHANGE JSONB snapshots.",
          },
        ],
        figures: [
          {
            label: "Figure 2 · Transactions & R2 Document Ledger (1440×900)",
            src: loadImageDataUri("supply-management/sms-transactions-1440.png"),
            mobile: false,
          },
          {
            label: "Figure 3 · Mobile Drawer & Ledger (390×844)",
            src: loadImageDataUri("supply-management/sms-mobile-390.png"),
            mobile: true,
          },
        ],
      },
      page3: {
        layers: [
          {
            tier: "Client Interface Tier",
            title: "React 19 + Vite + Tailwind CSS v4 (Light/Dark + Sandbox Mode)",
            detail:
              "Role-gated views for staff, admin, and super_admin plus localStorage demo mode.",
          },
          {
            tier: "Database Security Tier",
            title: "Supabase Auth + PostgreSQL RLS (7 Tables) + PL/pgSQL Triggers",
            detail:
              "Three SECURITY DEFINER triggers log all row mutations and role changes to audit_logs.",
          },
          {
            tier: "Object Storage Tier",
            title: "Cloudflare R2 (@aws-sdk/client-s3)",
            detail:
              "Stores sourcing & dispatch PDF/image invoices linked directly to transaction rows.",
          },
        ],
        stackRows: [
          {
            layer: "Frontend",
            built: "React 19, Vite, Tailwind v4, Light/Dark",
            planned: "Server-side pagination & CSV/PDF",
          },
          {
            layer: "Auth & RBAC",
            built: "3-tier RBAC + PG RLS across 7 tables",
            planned: "Automated E2E RBAC suite",
          },
          {
            layer: "Audit & Stock",
            built: "3 SECURITY DEFINER triggers + kg checks",
            planned: "Atomic PG RPC stock locking",
          },
          {
            layer: "Storage",
            built: "Cloudflare R2 S3 client uploads",
            planned: "Edge Function presigned PUT URLs",
          },
        ],
        decisions: [
          {
            title: "Direct Client-to-BaaS With PG RLS",
            desc: "Eliminated a redundant middleware server by enforcing authorization in PostgreSQL RLS.",
          },
          {
            title: "SECURITY DEFINER Audit Triggers",
            desc: "Captured tamper-evident JSONB snapshots on every mutation regardless of client path.",
          },
          {
            title: "Pre-Dispatch Negative-Stock Guards",
            desc: "Blocked outbound dispatches or import edits that would drive net kg below zero.",
          },
          {
            title: "ON DELETE RESTRICT Integrity",
            desc: "Prevented orphaned ledger rows by enforcing foreign-key checks on entity registries.",
          },
        ],
      },
      page4: {
        challenges: [
          {
            title: "Preventing Privilege Escalation via PostgreSQL RLS",
            desc: "Scoped RLS policies across 7 tables so non-Super Admins cannot create, modify, or delete Super Admin profiles.",
          },
          {
            title: "Tamper-Evident JSONB Audit Snapshots in PL/pgSQL",
            desc: "Authored SECURITY DEFINER triggers (log_database_adjustment, log_profile_role_change) for immutable auditability.",
          },
          {
            title: "Blocking Negative Warehouse Dispatches",
            desc: "Reconciled aggregate imports minus distributions per importer/SKU before allowing dispatch or import edits.",
          },
        ],
        status: {
          built: [
            "3-tier RBAC & PG RLS across 7 tables",
            "PL/pgSQL JSONB audit trail triggers",
            "kg stock validation & entity registry",
            "Cloudflare R2 invoice upload pipeline",
          ],
          verifying: [
            "Deployed production build & sandbox walkthrough",
            "Responsive 1440px & 390px verification",
          ],
          planned: [
            "Edge Function presigned R2 PUT URLs",
            "Atomic PG RPC stock locking",
            "CSV/PDF export & server pagination",
          ],
        },
        takeaway:
          "Demonstrates database-first security with PostgreSQL Row-Level Security, PL/pgSQL audit triggers, and S3-compatible Cloudflare R2 document pipelines.",
        url: "shandev.tech/projects/supply-management",
      },
    },
    {
      fileName: "03-vat-invoice-generator-architecture-brief.pdf",
      projectName: "VAT Fuel Tax Invoice Generator",
      headerTag: "Offline PWA · ~98% Completed",
      page1: {
        title: "Offline-First PWA for Print-Calibrated A4 Fuel Tax Invoices",
        subtitle:
          "Mobile-first Progressive Web App converting VAT-inclusive Sri Lankan pump sales into itemized, print-calibrated A4 tax invoices with real-time cloud sync.",
        tags: [
          "React 18",
          "TypeScript",
          "Tailwind CSS",
          "Vite",
          "PWA / Workbox",
          "jsPDF",
          "html2canvas",
          "Firebase Firestore",
        ],
        whyBuilt:
          "Fuel station forecourts need fast, reliable tax-invoice generation on mobile devices even when connectivity drops—while still producing identical, print-calibrated A4 PDFs and syncing histories across devices.",
        meta: [
          { label: "Domain", value: "Forecourt Utility & Document Gen" },
          { label: "Role", value: "Frontend & Offline PWA Architect" },
          { label: "Status", value: "Completed · Production Ready (~98%)" },
          { label: "Target", value: "Mobile Forecourt & Desktop Print" },
        ],
        figure: {
          label: "Figure 1 · Print-Calibrated A4 Tax Invoice Preview (1440×900)",
          src: loadImageDataUri("vat-invoice-generator/vat-a4-preview-1440.png"),
          caption:
            "Itemized 18% reverse-VAT breakdown, LKR amount-in-words, and sequential YYMMM_PLC1_0000 invoice numbering.",
        },
      },
      page2: {
        intro:
          "A two-step mobile workflow pairs deterministic reverse-VAT math with off-screen A4 rasterization and Workbox offline caching.",
        modules: [
          {
            num: "01",
            name: "Two-Step Forecourt Data Entry",
            desc: "Fast attendant workflow for buyer selection, fuel grade, and gross LKR or litre entry.",
          },
          {
            num: "02",
            name: "Bidirectional 18% Reverse-VAT Engine",
            desc: "Derives net (gross / 1.18) and VAT (gross - net) with Number.EPSILON two-decimal rounding.",
          },
          {
            num: "03",
            name: "Frequent Buyers Autocomplete",
            desc: "Autofills TIN, phone, and registered address from Firestore & local cache with upsert on save.",
          },
          {
            num: "04",
            name: "Sequential Invoice Numbering",
            desc: "Generates date-aware YYMMM_PLC1_0000 IDs and deduplicates download-before-save flows.",
          },
          {
            num: "05",
            name: "Searchable History & Re-Export",
            desc: "Filters across invoice number, buyer, TIN, phone, vehicle notes, and fuel grades.",
          },
        ],
        figures: [
          {
            label: "Figure 2 · Mobile Forecourt Entry (390×844)",
            src: loadImageDataUri("vat-invoice-generator/vat-mobile-entry-390.png"),
            mobile: true,
          },
          {
            label: "Figure 3 · Invoice History & Export (1440×900)",
            src: loadImageDataUri(
              "vat-invoice-generator/vat-history-or-export-1440.png"
            ),
            mobile: false,
          },
        ],
      },
      page3: {
        layers: [
          {
            tier: "Offline PWA Shell",
            title: "React 18 + TypeScript + Workbox Service Worker (generateSW)",
            detail:
              "Precaches static assets and persists station rates & invoices in localStorage.",
          },
          {
            tier: "Cloud Sync Tier",
            title: "Firebase Firestore (onSnapshot + persistentLocalCache)",
            detail:
              "Synchronizes invoices, buyer directories, and pump rates across mobile and desktop.",
          },
          {
            tier: "Document Rendering Tier",
            title: "Off-Screen 794×1123 A4 Container + html2canvas (3×) + jsPDF",
            detail:
              "Strips dark-mode classes and rasterizes uniform A4 portrait PDFs from any viewport.",
          },
        ],
        stackRows: [
          {
            layer: "PWA & UI",
            built: "React 18, TS, Tailwind, Workbox SW",
            planned: "Vitest + Playwright CI suite",
          },
          {
            layer: "VAT Math",
            built: "Bidirectional 18% engine + words (LKR)",
            planned: "Bulk monthly VAT CSV export",
          },
          {
            layer: "PDF Engine",
            built: "Off-screen 794×1123 + html2canvas + jsPDF",
            planned: "Serverless batch archive",
          },
          {
            layer: "Sync & Auth",
            built: "Firestore persistentLocalCache + localStorage",
            planned: "Multi-cashier RBAC rules",
          },
        ],
        decisions: [
          {
            title: "Off-Screen 794×1123 A4 Clones",
            desc: "Guarantees identical A4 portrait PDF output whether exported from a 390px phone or desktop.",
          },
          {
            title: "Number.EPSILON Decimal Rounding",
            desc: "Eliminates floating-point penny drift across net, VAT, and gross totals.",
          },
          {
            title: "Auto-Save & Sequence Deduplication",
            desc: "Prevents double-incrementing sequential invoice numbers when downloading before saving.",
          },
          {
            title: "Offline-First With Persistent Local Cache",
            desc: "Keeps forecourt billing operational offline and reconciles automatically via Firestore.",
          },
        ],
      },
      page4: {
        challenges: [
          {
            title: "Reverse-VAT Rounding Without Penny Drift",
            desc: "Applied Number.EPSILON two-decimal rounding in vatCalculator.ts so net + 18% VAT always reconciles with gross LKR.",
          },
          {
            title: "Crisp Light-Mode A4 PDFs From 390px Dark UI",
            desc: "Cloned InvoiceDocument into an off-screen 794×1123 container stripped of dark classes and rasterized at scale: 3.",
          },
          {
            title: "Deduplicating Sequential Numbers Across Sync",
            desc: "Synced YYMMM_PLC1_0000 prefixes with invoice dates and guarded download-before-save against double increments.",
          },
        ],
        status: {
          built: [
            "Two-step mobile forecourt workflow",
            "Bidirectional 18% reverse-VAT engine",
            "Off-screen 794×1123 A4 PDF & print",
            "Workbox PWA + Firestore persistent cache",
          ],
          verifying: [
            "Cross-device Firestore sync & history",
            "Mobile 390px & desktop 1440px parity",
          ],
          planned: [
            "Multi-cashier Firebase Auth / RBAC",
            "Monthly VAT return CSV/Excel export",
            "Automated Vitest + Playwright tests",
          ],
        },
        takeaway:
          "Demonstrates practical offline-first PWA engineering, deterministic financial rounding, and viewport-independent A4 PDF generation.",
        url: "shandev.tech/projects/vat-invoice-generator",
      },
    },
  ];
}

function renderHeader(projectName, sectionLabel, headerTag) {
  return `
    <header class="page-header">
      <div class="header-left">
        <span class="monogram">SD</span>
        <span class="header-title">${escapeHtml(projectName)} · <span class="text-ice">${escapeHtml(sectionLabel)}</span></span>
      </div>
      <span class="header-tag">${escapeHtml(headerTag)}</span>
    </header>
  `;
}

function renderFooter(pageNumber) {
  return `
    <footer class="page-footer">
      <span>Shanaka Dilsara · Full-Stack &amp; Systems Engineer · shandev.tech</span>
      <span class="page-num">Page ${pageNumber} of 4</span>
    </footer>
  `;
}

function buildHtml(doc) {
  const { projectName, headerTag, page1, page2, page3, page4 } = doc;

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>${escapeHtml(projectName)} — Architecture Brief</title>
  <style>
    @page {
      size: 816px 1056px;
      margin: 0;
    }
    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }
    html, body {
      width: 816px;
      background: #050506;
      color: #DCE4EE;
      font-family: "Inter", "IBM Plex Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
    .mono {
      font-family: "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace;
    }
    .text-ice {
      color: #DCE4EE;
    }
    .page {
      width: 816px;
      height: 1056px;
      padding: 28px 36px 24px 36px;
      background: #050506;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      overflow: hidden;
      page-break-after: always;
    }
    .page:last-child {
      page-break-after: auto;
    }
    .page-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding-bottom: 12px;
      border-bottom: 1px solid rgba(220, 228, 238, 0.14);
      flex-shrink: 0;
    }
    .header-left {
      display: flex;
      align-items: center;
      gap: 10px;
    }
    .monogram {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 24px;
      height: 24px;
      border-radius: 6px;
      background: #0C0C0E;
      border: 1px solid rgba(220, 228, 238, 0.22);
      font-family: "JetBrains Mono", monospace;
      font-size: 10px;
      font-weight: 700;
      color: #DCE4EE;
    }
    .header-title {
      font-family: "JetBrains Mono", monospace;
      font-size: 11px;
      letter-spacing: 0.04em;
      color: #8E9BAE;
    }
    .header-tag {
      font-family: "JetBrains Mono", monospace;
      font-size: 10px;
      color: #DCE4EE;
      background: #0C0C0E;
      border: 1px solid rgba(220, 228, 238, 0.14);
      border-radius: 999px;
      padding: 4px 10px;
    }
    .page-body {
      flex: 1;
      display: flex;
      flex-direction: column;
      gap: 14px;
      padding: 16px 0 12px 0;
      overflow: hidden;
    }
    .page-footer {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding-top: 10px;
      border-top: 1px solid rgba(220, 228, 238, 0.14);
      font-family: "JetBrains Mono", monospace;
      font-size: 10px;
      color: #8E9BAE;
      flex-shrink: 0;
    }
    .page-num {
      color: #DCE4EE;
    }
    h1 {
      font-size: 27px;
      line-height: 1.15;
      font-weight: 700;
      letter-spacing: -0.02em;
      color: #F2F4F8;
    }
    .subtitle {
      font-size: 12.5px;
      line-height: 1.5;
      color: #8E9BAE;
      margin-top: 6px;
    }
    .tags {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      margin-top: 10px;
    }
    .tag {
      font-family: "JetBrains Mono", monospace;
      font-size: 10px;
      color: #DCE4EE;
      background: #0C0C0E;
      border: 1px solid rgba(220, 228, 238, 0.14);
      border-radius: 6px;
      padding: 3px 8px;
    }
    .card {
      background: #0C0C0E;
      border: 1px solid rgba(220, 228, 238, 0.14);
      border-radius: 10px;
      padding: 13px 15px;
    }
    .eyebrow {
      font-family: "JetBrains Mono", monospace;
      font-size: 9.5px;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      color: #8E9BAE;
      margin-bottom: 6px;
    }
    .grid-overview {
      display: grid;
      grid-template-columns: 1.35fr 1fr;
      gap: 12px;
    }
    .why-text {
      font-size: 11.5px;
      line-height: 1.55;
      color: #DCE4EE;
    }
    .meta-list {
      display: flex;
      flex-direction: column;
      gap: 7px;
    }
    .meta-row {
      display: flex;
      justify-content: space-between;
      gap: 8px;
      font-size: 10.5px;
      border-bottom: 1px solid rgba(220, 228, 238, 0.08);
      padding-bottom: 5px;
    }
    .meta-row:last-child {
      border-bottom: none;
      padding-bottom: 0;
    }
    .meta-k {
      font-family: "JetBrains Mono", monospace;
      color: #8E9BAE;
      flex-shrink: 0;
    }
    .meta-v {
      color: #DCE4EE;
      text-align: right;
      font-weight: 500;
    }
    .fig-card {
      background: #0C0C0E;
      border: 1px solid rgba(220, 228, 238, 0.14);
      border-radius: 10px;
      padding: 11px 13px;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .fig-label {
      font-family: "JetBrains Mono", monospace;
      font-size: 10px;
      color: #DCE4EE;
    }
    .fig-img-hero {
      width: 100%;
      height: 365px;
      object-fit: cover;
      object-position: top center;
      border-radius: 6px;
      border: 1px solid rgba(220, 228, 238, 0.12);
    }
    .fig-caption {
      font-size: 10.5px;
      line-height: 1.45;
      color: #8E9BAE;
    }
    .modules-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 9px;
    }
    .module-card {
      background: #0C0C0E;
      border: 1px solid rgba(220, 228, 238, 0.14);
      border-radius: 9px;
      padding: 10px 12px;
    }
    .module-card.span-2 {
      grid-column: span 2;
    }
    .module-head {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-bottom: 4px;
    }
    .module-num {
      font-family: "JetBrains Mono", monospace;
      font-size: 10px;
      color: #8E9BAE;
    }
    .module-name {
      font-size: 12px;
      font-weight: 600;
      color: #F2F4F8;
    }
    .module-desc {
      font-size: 10.8px;
      line-height: 1.45;
      color: #8E9BAE;
    }
    .figures-2col {
      display: grid;
      grid-template-columns: 1.45fr 1fr;
      gap: 12px;
      flex: 1;
      min-height: 0;
    }
    .fig-img-dual {
      width: 100%;
      height: 295px;
      object-fit: cover;
      object-position: top center;
      border-radius: 6px;
      border: 1px solid rgba(220, 228, 238, 0.12);
    }
    .fig-img-mobile {
      width: 100%;
      height: 295px;
      object-fit: contain;
      background: #050506;
      border-radius: 6px;
      border: 1px solid rgba(220, 228, 238, 0.12);
    }
    .arch-flow {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .arch-tier {
      background: #0C0C0E;
      border: 1px solid rgba(220, 228, 238, 0.14);
      border-radius: 8px;
      padding: 10px 14px;
    }
    .arch-tier-label {
      font-family: "JetBrains Mono", monospace;
      font-size: 9.5px;
      text-transform: uppercase;
      letter-spacing: 0.1em;
      color: #8E9BAE;
    }
    .arch-tier-title {
      font-size: 12px;
      font-weight: 600;
      color: #F2F4F8;
      margin-top: 2px;
    }
    .arch-tier-detail {
      font-size: 10.5px;
      color: #8E9BAE;
      margin-top: 3px;
    }
    table.stack-table {
      width: 100%;
      border-collapse: collapse;
      font-size: 10.5px;
    }
    table.stack-table th,
    table.stack-table td {
      text-align: left;
      padding: 6.5px 8px;
      border-bottom: 1px solid rgba(220, 228, 238, 0.1);
    }
    table.stack-table th {
      font-family: "JetBrains Mono", monospace;
      font-size: 9.5px;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: #8E9BAE;
    }
    table.stack-table td {
      color: #DCE4EE;
    }
    table.stack-table td.planned-col {
      color: #8E9BAE;
    }
    .decisions-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 10px;
    }
    .decision-card {
      background: #0C0C0E;
      border: 1px solid rgba(220, 228, 238, 0.14);
      border-radius: 8px;
      padding: 10px 13px;
    }
    .decision-title {
      font-size: 11.5px;
      font-weight: 600;
      color: #F2F4F8;
      margin-bottom: 4px;
    }
    .decision-desc {
      font-size: 10.5px;
      line-height: 1.45;
      color: #8E9BAE;
    }
    .challenges-list {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
    .challenge-card {
      background: #0C0C0E;
      border: 1px solid rgba(220, 228, 238, 0.14);
      border-radius: 9px;
      padding: 12px 14px;
    }
    .challenge-title {
      font-size: 12.5px;
      font-weight: 600;
      color: #F2F4F8;
      margin-bottom: 4px;
    }
    .challenge-desc {
      font-size: 11px;
      line-height: 1.5;
      color: #8E9BAE;
    }
    .status-3col {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 10px;
    }
    .status-col {
      background: #0C0C0E;
      border: 1px solid rgba(220, 228, 238, 0.14);
      border-radius: 9px;
      padding: 11px 12px;
    }
    .status-list {
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 6px;
      margin-top: 6px;
    }
    .status-list li {
      font-size: 10.5px;
      line-height: 1.4;
      color: #DCE4EE;
      padding-left: 10px;
      position: relative;
    }
    .status-list li::before {
      content: "•";
      position: absolute;
      left: 0;
      color: #8E9BAE;
    }
    .takeaway-card {
      background: #0C0C0E;
      border: 1px solid rgba(220, 228, 238, 0.22);
      border-radius: 10px;
      padding: 14px 16px;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .takeaway-url {
      font-family: "JetBrains Mono", monospace;
      font-size: 11px;
      color: #DCE4EE;
    }
  </style>
</head>
<body>
  <!-- PAGE 1: 01 OVERVIEW -->
  <section class="page">
    ${renderHeader(projectName, "01 Overview", headerTag)}
    <div class="page-body">
      <div>
        <h1>${escapeHtml(page1.title)}</h1>
        <p class="subtitle">${escapeHtml(page1.subtitle)}</p>
        <div class="tags">
          ${page1.tags.map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("")}
        </div>
      </div>

      <div class="grid-overview">
        <div class="card">
          <div class="eyebrow">Why It Was Built</div>
          <p class="why-text">${escapeHtml(page1.whyBuilt)}</p>
        </div>
        <div class="card">
          <div class="eyebrow">Project Metadata</div>
          <div class="meta-list">
            ${page1.meta
              .map(
                (m) => `
              <div class="meta-row">
                <span class="meta-k">${escapeHtml(m.label)}</span>
                <span class="meta-v">${escapeHtml(m.value)}</span>
              </div>
            `
              )
              .join("")}
          </div>
        </div>
      </div>

      <div class="fig-card">
        <div class="fig-label">${escapeHtml(page1.figure.label)}</div>
        <img src="${page1.figure.src}" alt="${escapeHtml(page1.figure.label)}" class="fig-img-hero" />
        <p class="fig-caption">${escapeHtml(page1.figure.caption)}</p>
      </div>
    </div>
    ${renderFooter(1)}
  </section>

  <!-- PAGE 2: 02 INSIDE THE APP -->
  <section class="page">
    ${renderHeader(projectName, "02 Inside the App", headerTag)}
    <div class="page-body">
      <div>
        <div class="eyebrow">Core Modules &amp; Interface Walkthrough</div>
        <p class="subtitle" style="margin-top:0;">${escapeHtml(page2.intro)}</p>
      </div>

      <div class="modules-grid">
        ${page2.modules
          .map(
            (m, idx) => `
          <div class="module-card${idx === page2.modules.length - 1 ? " span-2" : ""}">
            <div class="module-head">
              <span class="module-num">${escapeHtml(m.num)}</span>
              <span class="module-name">${escapeHtml(m.name)}</span>
            </div>
            <p class="module-desc">${escapeHtml(m.desc)}</p>
          </div>
        `
          )
          .join("")}
      </div>

      <div class="figures-2col">
        ${page2.figures
          .map(
            (fig) => `
          <div class="fig-card">
            <div class="fig-label">${escapeHtml(fig.label)}</div>
            <img src="${fig.src}" alt="${escapeHtml(fig.label)}" class="${fig.mobile ? "fig-img-mobile" : "fig-img-dual"}" />
          </div>
        `
          )
          .join("")}
      </div>
    </div>
    ${renderFooter(2)}
  </section>

  <!-- PAGE 3: 03 ARCHITECTURE & DECISIONS -->
  <section class="page">
    ${renderHeader(projectName, "03 Architecture & Decisions", headerTag)}
    <div class="page-body">
      <div>
        <div class="eyebrow">Layered System Architecture</div>
        <div class="arch-flow">
          ${page3.layers
            .map(
              (layer) => `
            <div class="arch-tier">
              <div class="arch-tier-label">${escapeHtml(layer.tier)}</div>
              <div class="arch-tier-title">${escapeHtml(layer.title)}</div>
              <div class="arch-tier-detail">${escapeHtml(layer.detail)}</div>
            </div>
          `
            )
            .join("")}
        </div>
      </div>

      <div class="card" style="padding: 10px 13px;">
        <div class="eyebrow" style="margin-bottom:4px;">Implementation Matrix · Built vs. Planned</div>
        <table class="stack-table">
          <thead>
            <tr>
              <th>Layer</th>
              <th>Built</th>
              <th>Planned</th>
            </tr>
          </thead>
          <tbody>
            ${page3.stackRows
              .map(
                (r) => `
              <tr>
                <td class="mono">${escapeHtml(r.layer)}</td>
                <td>${escapeHtml(r.built)}</td>
                <td class="planned-col">${escapeHtml(r.planned)}</td>
              </tr>
            `
              )
              .join("")}
          </tbody>
        </table>
      </div>

      <div>
        <div class="eyebrow">Key Architectural Decisions</div>
        <div class="decisions-grid">
          ${page3.decisions
            .map(
              (d) => `
            <div class="decision-card">
              <div class="decision-title">${escapeHtml(d.title)}</div>
              <p class="decision-desc">${escapeHtml(d.desc)}</p>
            </div>
          `
            )
            .join("")}
        </div>
      </div>
    </div>
    ${renderFooter(3)}
  </section>

  <!-- PAGE 4: 04 CHALLENGES & STATUS -->
  <section class="page">
    ${renderHeader(projectName, "04 Challenges & Status", headerTag)}
    <div class="page-body">
      <div>
        <div class="eyebrow">Hard Engineering Problems Solved</div>
        <div class="challenges-list">
          ${page4.challenges
            .map(
              (c) => `
            <div class="challenge-card">
              <div class="challenge-title">${escapeHtml(c.title)}</div>
              <p class="challenge-desc">${escapeHtml(c.desc)}</p>
            </div>
          `
            )
            .join("")}
        </div>
      </div>

      <div>
        <div class="eyebrow">Delivery Status Breakdown</div>
        <div class="status-3col">
          <div class="status-col">
            <div class="eyebrow" style="color:#DCE4EE;margin-bottom:2px;">Built</div>
            <ul class="status-list">
              ${page4.status.built.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
            </ul>
          </div>
          <div class="status-col">
            <div class="eyebrow" style="color:#DCE4EE;margin-bottom:2px;">Being Verified</div>
            <ul class="status-list">
              ${page4.status.verifying.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
            </ul>
          </div>
          <div class="status-col">
            <div class="eyebrow" style="margin-bottom:2px;">Planned</div>
            <ul class="status-list">
              ${page4.status.planned.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
            </ul>
          </div>
        </div>
      </div>

      <div class="takeaway-card">
        <div class="eyebrow" style="margin-bottom:0;">What This Project Shows</div>
        <p class="why-text">${escapeHtml(page4.takeaway)}</p>
        <div class="takeaway-url">Full Case Study → https://${escapeHtml(page4.url)}</div>
      </div>
    </div>
    ${renderFooter(4)}
  </section>
</body>
</html>`;
}

async function main() {
  fs.rmSync(outDir, { recursive: true, force: true });
  fs.mkdirSync(outDir, { recursive: true });

  const carousels = buildCarousels();
  const { chromium } = loadPlaywright();

  const edgePath =
    "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";
  const launchOptions = fs.existsSync(edgePath)
    ? { headless: true, executablePath: edgePath }
    : { headless: true };

  const browser = await chromium.launch(launchOptions);
  try {
    const context = await browser.newContext({
      viewport: { width: 816, height: 1056 },
    });

    for (const doc of carousels) {
      const page = await context.newPage();
      try {
        const html = buildHtml(doc);
        await page.setContent(html, { waitUntil: "load" });
        await page.evaluate(async () => {
          const imgs = Array.from(document.querySelectorAll("img"));
          await Promise.all(
            imgs.map((img) =>
              img.complete
                ? Promise.resolve()
                : new Promise((resolve) => {
                    img.onload = resolve;
                    img.onerror = resolve;
                  })
            )
          );
        });

        const brokenImgs = await page.evaluate(
          () =>
            Array.from(document.querySelectorAll("img")).filter(
              (img) => !img.complete || img.naturalWidth === 0
            ).length
        );
        if (brokenImgs > 0) {
          throw new Error(`${doc.fileName} had ${brokenImgs} broken images.`);
        }

        const outPath = path.join(outDir, doc.fileName);
        const pdfBuffer = await page.pdf({
          path: outPath,
          width: "816px",
          height: "1056px",
          printBackground: true,
          margin: { top: "0px", right: "0px", bottom: "0px", left: "0px" },
        });

        const pageCount = countPdfPages(pdfBuffer);
        console.log(
          `Generated ${doc.fileName} (${pageCount} pages, ${(pdfBuffer.length / 1024).toFixed(1)} KB)`
        );
        if (pageCount !== 4) {
          throw new Error(
            `Expected 4 pages in ${doc.fileName}, got ${pageCount}`
          );
        }
      } finally {
        await page.close();
      }
    }
  } finally {
    await browser.close();
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
