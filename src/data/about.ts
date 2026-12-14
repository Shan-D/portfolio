export interface ManifestRow {
  key: string;
  value: string;
}

export interface ProofLayerLink {
  label: string;
  to: string;
}

export interface ProofMatrixLayer {
  id: string;
  index: string;
  shortTitle: string;
  title: string;
  summary: string;
  mechanisms: readonly string[];
  caseStudies: readonly ProofLayerLink[];
}

export interface TrajectoryMilestone {
  index: string;
  title: string;
  organization: string;
  summary: string;
  tags: readonly string[];
}

export interface BeyondTerminalItem {
  title: string;
  detail: string;
}

export const aboutPageData = {
  seo: {
    title: "About — Shanaka Dilsara | Systems & Security-Focused Engineer",
    description:
      "Engineering software where trust is built into the architecture across .NET 10, TypeScript/React, Python/FastAPI, PostgreSQL RLS, and security-focused systems.",
    canonicalUrl: "https://shandev.tech/about",
  },
  hero: {
    eyebrow: "ABOUT · SYSTEMS & SECURITY",
    title: "Engineering Software Where Trust Is Built Into the Architecture.",
    paragraphs: [
      "I design and build backend systems, cross-platform desktop and web applications, and audit-ready data pipelines across .NET 10, TypeScript/React, Python/FastAPI, and PostgreSQL. My focus is on systems where correctness, access boundaries, and operational reliability matter as much as the user interface.",
      "From multi-branch audit and practice management software to database-enforced supply chain ledgers, offline-first progressive web apps, and deterministic quantitative analysis services, I treat authorization, auditability, and fault tolerance as core architectural layers rather than afterthoughts.",
    ],
    manifestHeader: "OPERATOR & SYSTEM MANIFEST",
    manifestTag: "VERIFIED PROFILE",
    manifestRows: [
      { key: "BASE", value: "Sri Lanka (UTC+5:30)" },
      {
        key: "DISCIPLINES",
        value: "Backend Architecture · Full-Stack · Cybersecurity",
      },
      {
        key: "CORE STACK",
        value: ".NET 10 · TypeScript · React 19 · Python · PostgreSQL",
      },
      {
        key: "METHODOLOGY",
        value: "Spec-Driven Engineering + Automated Verification",
      },
      {
        key: "ACADEMIC TRACK",
        value: "BSc (Hons) CS & Software Engineering · HND in IT",
      },
    ] satisfies readonly ManifestRow[],
  },
  proofMatrix: {
    index: "01",
    eyebrow: "DEFENSIVE ARCHITECTURE & PROOF MATRIX",
    title: "How Trust & Reliability Are Enforced",
    description:
      "Concrete architectural layers backed by implemented systems in the portfolio.",
    layers: [
      {
        id: "governance",
        index: "01",
        shortTitle: "Database-Enforced Governance",
        title: "Database-Enforced Governance",
        summary:
          "Pushing RBAC, Row-Level Security (RLS), branch isolation, and SECURITY DEFINER JSONB audit triggers into PostgreSQL so authorization never relies solely on frontend checks.",
        mechanisms: [
          "PostgreSQL RLS policies across multi-role tables preventing privilege escalation",
          "SECURITY DEFINER triggers logging row mutations and role changes into immutable JSONB audit trails",
          "Server-side branch filtering and 30-day soft-delete retention enforced in shared API base controllers",
        ],
        caseStudies: [
          {
            label: "Supply Management System",
            to: "/projects/supply-management-system",
          },
          {
            label: "Audit Practice Management System",
            to: "/projects/aats",
          },
        ],
      },
      {
        id: "verification",
        index: "02",
        shortTitle: "Step-Up Verification & Fault Tolerance",
        title: "Step-Up Verification & Fault-Tolerant Pipelines",
        summary:
          "Gating sensitive mutations behind expiring 6-digit SMTP OTP challenges, designing S3-compatible Cloudflare R2 uploads with local disk fallbacks, and isolating deterministic math from LLM triage.",
        mechanisms: [
          "Expiring 6-digit email OTP approval required before high-impact record edits",
          "Cloudflare R2 multipart storage with seamless local disk fallback and clean local SMTP skip",
          "Deterministic technical indicators and 1,000-path Monte Carlo math isolated from 3-tier Gemini incident routing",
        ],
        caseStudies: [
          {
            label: "Audit Practice Management System",
            to: "/projects/aats",
          },
          {
            label: "TradeX",
            to: "/projects/tradex",
          },
        ],
      },
      {
        id: "delivery",
        index: "03",
        shortTitle: "Spec-Driven Delivery & Verification",
        title: "Spec-Driven Delivery & Automated Verification",
        summary:
          "Using structured architectural specifications paired with xUnit, pytest, Playwright E2E audits, and CI secret scanning (gitleaks) so rapid iteration never compromises reliability.",
        mechanisms: [
          "Automated backend & domain test suites across xUnit/Moq (.NET) and pytest (Python)",
          "Playwright viewport, accessibility, reduced-motion, and console/network verification before release",
          "Pre-commit gitleaks secret scanning and strict TypeScript/ESLint build gates",
        ],
        caseStudies: [
          {
            label: "TradeX",
            to: "/projects/tradex",
          },
          {
            label: "VAT Fuel Tax Invoice Generator",
            to: "/projects/vat-fuel-tax-invoice-generator",
          },
        ],
      },
    ] satisfies readonly ProofMatrixLayer[],
  },
  trajectory: {
    index: "02",
    eyebrow: "ENGINEERING TRAJECTORY",
    title: "Systems Built & Technical Progression",
    description:
      "Four milestones shaping my focus across backend architecture, full-stack systems, and security.",
    milestones: [
      {
        index: "01",
        title: "Enterprise & Client Systems",
        organization: "Nexora Software Solutions",
        summary:
          "Co-architecting a production ~30-module, 89-screen multi-branch audit, tax, and corporate secretarial desktop & REST API platform alongside supply chain ledgers and offline billing systems.",
        tags: [".NET 10", "Avalonia UI", "ASP.NET Core", "PostgreSQL", "Cloudflare R2"],
      },
      {
        index: "02",
        title: "Quantitative & Applied AI Systems",
        organization: "TradeX",
        summary:
          "Engineering real-time Binance WebSocket ingestion, 1,000-path Monte Carlo simulations, 3-tier Gemini risk-incident triage, and a zero-lookahead .NET 10 backtesting core.",
        tags: ["Python", "FastAPI", "WebSockets", "Google GenAI", ".NET 10"],
      },
      {
        index: "03",
        title: "Independent Game Systems & Anti-Exploit Scripting",
        organization: "SD",
        summary:
          "Building modular Lua server frameworks and anti-abuse protections, sparking a deep focus on server-authoritative validation, trust boundaries, and application security.",
        tags: ["Lua", "Server-Authoritative Validation", "Anti-Abuse"],
      },
      {
        index: "04",
        title: "Computer Science & Cybersecurity Track",
        organization: "SLIIT City University",
        summary:
          "Advancing from HND in IT into BSc (Hons) Computer Science & Software Engineering with a long-term focus on cybersecurity engineering and systems analysis.",
        tags: ["BSc (Hons) CS & SE", "HND in IT", "Cybersecurity Focus"],
      },
    ] satisfies readonly TrajectoryMilestone[],
  },
  beyond: {
    index: "03",
    eyebrow: "BEYOND THE TERMINAL",
    title: "Interests Outside Production Code",
    items: [
      {
        title: "Game Systems & 3D Modding",
        detail:
          "Exploring game engine scripting, asset pipelines, and interactive 3D environments.",
      },
      {
        title: "Competitive Chess",
        detail:
          "Sharpening pattern recognition, tactical calculation, and long-horizon decision-making.",
      },
      {
        title: "Gaming Community Event Operations",
        detail:
          "Coordinating structured community tournaments, server rulesets, and live match operations.",
      },
    ] satisfies readonly BeyondTerminalItem[],
  },
  closing: {
    eyebrow: "NEXT STEP",
    title: "Have a system to architect or an engineering role to discuss?",
    description:
      "Open to software engineering, backend architecture, and security-focused systems opportunities.",
  },
} as const;
