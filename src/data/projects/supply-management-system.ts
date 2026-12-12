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
    caseStudyReady: false,
    caseStudyStatusNote: "Case study scheduled next",
  },
};
