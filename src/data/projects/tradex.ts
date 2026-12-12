import type { Project } from "../../types/portfolio";

export const tradexProject: Project = {
  slug: "tradex",
  projectNumber: "03",
  name: "TradeX",
  category: "Web Application / Financial Analytics and Simulation",
  shortDescription:
    "An interactive financial analytics dashboard combining real-time market charting, probabilistic income modelling and live incident feeds.",
  homeLayout: "architectural-panel",
  status: {
    summaryLabel: "Backend Complete · Frontend In Progress",
    badges: [
      { key: "backend-completed", label: "Backend Completed" },
      { key: "frontend-in-progress", label: "Frontend In Progress" },
    ],
    parts: [
      {
        area: "Simulation Engine & API",
        state: "completed",
        summary: "Async FastAPI service, Monte Carlo engine, and feed pipelines complete.",
      },
      {
        area: "Interactive Dashboard UI",
        state: "in-progress",
        summary: "React + Lightweight Charts views currently in development.",
      },
    ],
  },
  technologies: [
    "React",
    "FastAPI",
    "Python",
    "TradingView Lightweight Charts",
  ],
  keyContributions: [
    "Completed Python & FastAPI Monte Carlo simulation endpoints",
    "Live news and incident feed ingestion service",
    "In-progress React dashboard with TradingView Lightweight Charts",
  ],
  disclaimer:
    "Exploratory simulation and visualization tool only—no investment advice or guaranteed forecasts.",
  conceptVisual: {
    badgeLabel: "Concept Visual — WIP Preview Pending",
    title: "Async Simulation Backend ↔ Charting UI",
    subtitle: "Separating completed Python/FastAPI backend from active React frontend build.",
    nodes: [
      {
        id: "engine",
        label: "FastAPI + Python Engine [Complete]",
        shortLabel: "FastAPI Engine [Complete]",
        detail: "Monte Carlo modelling & incident feeds",
        tone: "violet",
      },
      {
        id: "frontend",
        label: "React + Lightweight Charts [In Progress]",
        shortLabel: "React Chart UI [In Progress]",
        detail: "Interactive market & projection views",
        tone: "amber",
      },
    ],
    footerNote: "Concept schematic shown while frontend interface is in progress.",
  },
  links: {
    repositoryUrl: undefined,
    liveDemoUrl: undefined,
    repositoryStatusNote: "Repository link not yet published",
    caseStudyReady: false,
    caseStudyStatusNote: "Case study scheduled next",
  },
};
