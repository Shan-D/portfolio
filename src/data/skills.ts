import type { SkillCategory } from "../types/portfolio";

export const skillCategories: SkillCategory[] = [
  {
    id: "programming-languages",
    label: "Programming Languages",
    shortLabel: "Languages",
    summary:
      "Core languages used across desktop platforms, backend services, web interfaces, and systems or interactive tooling.",
    iconKey: "code",
    items: [
      { name: "C#", relatedProjectSlugs: ["aats"] },
      {
        name: "JavaScript",
        relatedProjectSlugs: [
          "supply-management-system",
          "tradex",
          "vat-fuel-tax-invoice-generator",
        ],
      },
      { name: "Python", relatedProjectSlugs: ["tradex"] },
      { name: "Lua", relatedProjectSlugs: [] },
      { name: "C", relatedProjectSlugs: [] },
      { name: "C++", relatedProjectSlugs: [] },
    ],
  },
  {
    id: "frontend-development",
    label: "Frontend Development",
    shortLabel: "Frontend",
    summary:
      "Component-driven interfaces focused on responsiveness, clarity in data-heavy workflows, and clean state handling.",
    iconKey: "layout",
    items: [
      {
        name: "React",
        relatedProjectSlugs: [
          "supply-management-system",
          "tradex",
          "vat-fuel-tax-invoice-generator",
        ],
      },
      { name: "Vite", relatedProjectSlugs: ["supply-management-system"] },
      {
        name: "HTML",
        relatedProjectSlugs: [
          "supply-management-system",
          "tradex",
          "vat-fuel-tax-invoice-generator",
        ],
      },
      {
        name: "CSS",
        relatedProjectSlugs: [
          "supply-management-system",
          "tradex",
          "vat-fuel-tax-invoice-generator",
        ],
      },
      {
        name: "JavaScript",
        relatedProjectSlugs: [
          "supply-management-system",
          "tradex",
          "vat-fuel-tax-invoice-generator",
        ],
      },
      { name: "Tailwind CSS", relatedProjectSlugs: [] },
    ],
  },
  {
    id: "backend-development",
    label: "Backend Development",
    shortLabel: "Backend",
    summary:
      "API services, authentication layers, business logic, and asynchronous processing pipelines.",
    iconKey: "server",
    items: [
      { name: "Node.js", relatedProjectSlugs: ["supply-management-system", "vat-fuel-tax-invoice-generator"] },
      { name: "ASP.NET Core Web API", relatedProjectSlugs: ["aats"] },
      { name: "Python", relatedProjectSlugs: ["tradex"] },
      { name: "FastAPI", relatedProjectSlugs: ["tradex"] },
      {
        name: "REST API development",
        relatedProjectSlugs: ["aats", "supply-management-system", "tradex"],
      },
    ],
  },
  {
    id: "desktop-application-development",
    label: "Desktop Application Development",
    shortLabel: "Desktop",
    summary:
      "Cross-platform desktop engineering tailored for structured operational workflows and responsive client state.",
    iconKey: "monitor",
    items: [
      { name: "C#", relatedProjectSlugs: ["aats"] },
      { name: ".NET", relatedProjectSlugs: ["aats"] },
      { name: "Avalonia UI", relatedProjectSlugs: ["aats"] },
    ],
  },
  {
    id: "game-interactive-technologies",
    label: "Game Development and Interactive Technologies",
    shortLabel: "Interactive & 3D",
    summary:
      "Real-time engines and scripting environments for interactive simulations and spatial experiences.",
    iconKey: "gamepad",
    items: [
      { name: "Unity", relatedProjectSlugs: [] },
      { name: "Unreal Engine 5", relatedProjectSlugs: [] },
      { name: "Lua", relatedProjectSlugs: [] },
    ],
  },
  {
    id: "databases-cloud-infrastructure",
    label: "Databases and Cloud Infrastructure",
    shortLabel: "Data & Cloud",
    summary:
      "Relational persistence, client-side offline storage, object storage buckets, and managed cloud hosting.",
    iconKey: "database",
    items: [
      { name: "PostgreSQL", relatedProjectSlugs: ["aats", "supply-management-system"] },
      { name: "Supabase", relatedProjectSlugs: ["aats", "supply-management-system"] },
      { name: "Cloudflare R2", relatedProjectSlugs: ["aats", "supply-management-system"] },
      { name: "LocalStorage", relatedProjectSlugs: ["vat-fuel-tax-invoice-generator"] },
      { name: "Railway", relatedProjectSlugs: ["supply-management-system"] },
    ],
  },
  {
    id: "development-engineering",
    label: "Development and Engineering",
    shortLabel: "Architecture & Security",
    summary:
      "Engineering disciplines spanning system design, access control, offline resilience, and secure development practices.",
    iconKey: "shield",
    items: [
      { name: "Git", relatedProjectSlugs: ["aats", "supply-management-system", "tradex", "vat-fuel-tax-invoice-generator"] },
      { name: "GitHub", relatedProjectSlugs: ["aats", "supply-management-system", "tradex", "vat-fuel-tax-invoice-generator"] },
      { name: "API architecture", relatedProjectSlugs: ["aats", "supply-management-system", "tradex"] },
      { name: "Authentication and authorization", relatedProjectSlugs: ["aats", "supply-management-system"] },
      { name: "Role-based access control", relatedProjectSlugs: ["aats", "supply-management-system"] },
      { name: "Software architecture", relatedProjectSlugs: ["aats", "supply-management-system", "tradex", "vat-fuel-tax-invoice-generator"] },
      { name: "Application security", relatedProjectSlugs: ["aats", "supply-management-system"] },
      { name: "Responsive interface development", relatedProjectSlugs: ["supply-management-system", "tradex", "vat-fuel-tax-invoice-generator"] },
      { name: "Offline-first application architecture", relatedProjectSlugs: ["aats", "vat-fuel-tax-invoice-generator"] },
    ],
  },
];
