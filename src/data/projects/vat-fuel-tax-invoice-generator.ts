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
        detail: "Rapid entry & validation",
        tone: "blue",
      },
      {
        id: "math",
        label: "18% VAT Engine + LocalStorage",
        shortLabel: "18% VAT + LocalStorage",
        detail: "Precision math & invoice IDs",
        tone: "emerald",
      },
      {
        id: "pdf",
        label: "Client-Side A4 PDF Renderer",
        shortLabel: "A4 PDF Generator",
        detail: "Offline print-ready layout",
        tone: "neutral",
      },
    ],
    footerNote: "Concept schematic shown until genuine invoice previews are supplied.",
  },
  links: {
    repositoryUrl: undefined,
    liveDemoUrl: undefined,
    repositoryStatusNote: "Repository link not yet published",
    caseStudyReady: false,
    caseStudyStatusNote: "Case study scheduled next",
  },
};
