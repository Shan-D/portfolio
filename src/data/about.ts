export interface WorkflowStepItem {
  number: string;
  title: string;
  description: string;
}

export interface PhilosophyItem {
  title: string;
  description: string;
  stackNote: string;
}

export interface FoundationItem {
  eyebrow: string;
  title: string;
  institutionOrRole: string;
  description: string;
}

export interface GrowthAreaItem {
  title: string;
  description: string;
  focusTags: readonly string[];
}

export interface SnapshotField {
  label: string;
  value: string;
}

export const aboutPageData = {
  seo: {
    title: "About — Shanaka Dilsara | Software Engineer",
    description:
      "Full-stack systems engineer and security-focused builder working across .NET 10, TypeScript/React, Python/FastAPI, and PostgreSQL.",
    canonicalUrl: "https://shandev.tech/about",
  },
  hero: {
    eyebrow: "ABOUT · ENGINEERING PROFILE",
    title: "Full-Stack Systems Engineer & Security-Focused Builder.",
    paragraphs: [
      "I design and build practical software systems, web applications, and desktop platforms with a focus on backend architecture, clean domain boundaries, and operational reliability. My work spans .NET 10 and Avalonia UI desktop clients, TypeScript and React interfaces, Python and FastAPI services, and PostgreSQL data models.",
      "Across audit workflows, supply chain ledgers, offline progressive web apps, and quantitative market analysis tools, I prioritize type safety, deterministic business logic, and security-by-default engineering—continuously deepening my focus in application security and resilient systems design.",
    ],
    portraitPath: "/images/profile-portrait.webp",
    snapshotTitle: "Engineering Snapshot",
    snapshotSubtitle: "Systems, Backend & Security Focus",
    snapshotFields: [
      { label: "Location", value: "Sri Lanka" },
      {
        label: "Core Focus",
        value: "Backend Architecture, Full-Stack Systems & Cybersecurity",
      },
      {
        label: "Availability",
        value: "Open to Software Engineering & Security Roles",
      },
    ] satisfies readonly SnapshotField[],
  },
  workflow: {
    index: "01",
    eyebrow: "METHODOLOGY",
    title: "How I Work With Clients & Teams",
    subtitle:
      "A structured engineering workflow from initial problem framing to verified production handoff.",
    steps: [
      {
        number: "01",
        title: "Discovery & Scoping",
        description:
          "Clarify operational constraints, user roles, edge cases, and non-negotiable security or compliance requirements before writing code.",
      },
      {
        number: "02",
        title: "Systems Planning",
        description:
          "Define relational data schemas, API contracts, authentication boundaries, and storage topologies tailored to real workloads.",
      },
      {
        number: "03",
        title: "Architecture & Prototype",
        description:
          "Establish modular layers, type-safe interfaces, and an end-to-end vertical slice to validate critical workflows early.",
      },
      {
        number: "04",
        title: "Clean Development",
        description:
          "Implement readable, maintainable modules across backend services, database triggers, and responsive frontend or desktop UIs.",
      },
      {
        number: "05",
        title: "Security & Quality Checks",
        description:
          "Verify role-based access rules, input validation, build pipelines, responsive layouts, and automated test coverage.",
      },
      {
        number: "06",
        title: "Delivery & Support",
        description:
          "Ship documented repositories, production deployments, and clear architectural handoff notes for long-term maintainability.",
      },
    ] satisfies readonly WorkflowStepItem[],
    deliverablesTitle: "What a Typical Delivery Includes",
    deliverables: [
      "Clean Git repository & documentation",
      "Role-based auth & database schema",
      "Responsive production build",
      "Deployment & handoff walkthrough",
    ] as const,
  },
  philosophy: {
    index: "02",
    eyebrow: "PRINCIPLES",
    title: "Engineering Philosophy",
    subtitle:
      "Core technical standards applied across backend services, desktop software, and web applications.",
    items: [
      {
        title: "Type-Safe & Deterministic by Default",
        description:
          "Using TypeScript, C#, and Pydantic schemas to catch contract mismatches at compile time or system boundaries before they reach runtime.",
        stackNote: "TypeScript · C# · Pydantic",
      },
      {
        title: "Security & Auditability Built In",
        description:
          "Treating PostgreSQL Row-Level Security, role-based access control, OTP step-up verification, and immutable JSONB audit trails as foundational architecture.",
        stackNote: "PostgreSQL RLS · RBAC · Audit Trails",
      },
      {
        title: "Practical AI With Guardrails",
        description:
          "Applying LLMs for structured extraction, incident triage, and classification while keeping core business logic, calculations, and risk limits strictly deterministic.",
        stackNote: "Structured JSON · Deterministic Guardrails",
      },
    ] satisfies readonly PhilosophyItem[],
  },
  foundation: {
    index: "03",
    eyebrow: "BACKGROUND",
    title: "Academic Foundation",
    subtitle:
      "Formal computer science study paired with hands-on systems engineering.",
    items: [
      {
        eyebrow: "UNDERGRADUATE DEGREE",
        title: "BSc (Hons) in Computer Science & Software Engineering",
        institutionOrRole: "SLIIT City University",
        description:
          "Building on an HND in IT with focused study in software architecture, distributed systems, database engineering, and secure software development.",
      },
      {
        eyebrow: "APPLIED ENGINEERING",
        title: "Applied Systems & Startup Engineering",
        institutionOrRole: "Co-founder & Backend Engineer",
        description:
          "Architecting and shipping multi-branch enterprise practice management software, role-governed supply chain ledgers, offline PWAs, and quantitative market analytics systems.",
      },
    ] satisfies readonly FoundationItem[],
  },
  growth: {
    index: "04",
    eyebrow: "DIRECTION",
    title: "Where I'm Growing: Systems, Backend & Cybersecurity",
    subtitle:
      "Areas where I am actively deepening architectural depth and production engineering rigor.",
    items: [
      {
        title: "Production Backend & Cloud Architecture",
        description:
          "Designing fault-tolerant REST APIs, relational schemas, object storage pipelines, and automated CI/CD workflows across .NET, Node.js, and Python.",
        focusTags: [".NET 10", "FastAPI", "PostgreSQL", "Cloudflare R2"],
      },
      {
        title: "Application & Infrastructure Security",
        description:
          "Hardening authentication flows, least-privilege database policies, secret hygiene, and verifiable audit logging across multi-role systems.",
        focusTags: ["RBAC & RLS", "OTP Step-Up", "OWASP Practices"],
      },
      {
        title: "Reliable Full-Stack & Quantitative Systems",
        description:
          "Combining responsive React interfaces with real-time WebSocket streams, deterministic backtesting engines, and offline-first client persistence.",
        focusTags: ["React", "TypeScript", "WebSockets", "Offline PWA"],
      },
    ] satisfies readonly GrowthAreaItem[],
  },
  closing: {
    eyebrow: "NEXT STEP",
    title: "Let's build something dependable.",
    description:
      "Available to discuss software engineering roles, backend architecture, and security-focused systems work.",
  },
} as const;
