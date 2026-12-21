export type ProjectNumber = "01" | "02" | "03" | "04" | "05";

export type ProjectStatusKey =
  | "completed"
  | "production-ready"
  | "backend-completed"
  | "frontend-in-progress";

export type HomeLayoutVariant =
  | "flagship-split"
  | "editorial-feature"
  | "architectural-panel"
  | "utility-spotlight";

export type CaseStudyPresentationVariant =
  | "desktop-architecture"
  | "fullstack-logistics"
  | "offline-pwa-utility"
  | "analytical-simulation";

export interface ProjectStatusBadge {
  key: ProjectStatusKey;
  label: string;
}

export interface ProjectStatusPart {
  area: string;
  state: "completed" | "in-progress";
  summary: string;
}

export interface ProjectStatus {
  summaryLabel: string;
  badges: ProjectStatusBadge[];
  parts?: ProjectStatusPart[];
}

export interface ProjectLinks {
  repositoryUrl?: string;
  liveDemoUrl?: string;
  apiHealthUrl?: string;
  repositoryStatusNote: string;
  liveDemoStatusNote?: string;
  caseStudyReady: boolean;
  caseStudyStatusNote: string;
}

export interface ConceptArchitectureNode {
  id: string;
  label: string;
  shortLabel: string;
  detail: string;
  tone: "blue" | "violet" | "emerald" | "amber" | "neutral";
}

export interface ProjectConceptVisual {
  badgeLabel: string;
  title: string;
  subtitle: string;
  nodes: ConceptArchitectureNode[];
  footerNote: string;
}

export interface MediaAsset {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
}

export interface CaseStudyArchitectureLayer {
  id: string;
  layer: string;
  technology: string;
  responsibility: string;
  connectsTo?: string;
  tone: "blue" | "violet" | "emerald" | "amber" | "neutral";
}

export interface CaseStudyTechRole {
  name: string;
  role: string;
  category: string;
}

export interface CaseStudyImplementationArea {
  id: string;
  title: string;
  summary: string;
  details: string[];
  stateBadge?: {
    label: string;
    tone: "violet" | "amber" | "emerald" | "blue";
  };
}

export interface CaseStudyDecision {
  challenge: string;
  decision: string;
  rationale: string;
}

export interface CaseStudyWorkflowStage {
  step: string;
  title: string;
  desc: string;
}

export interface CaseStudySchemaEntity {
  entity: string;
  role: string;
  keyFields: string[];
  linksTo: string;
  tone: "blue" | "violet" | "emerald" | "neutral";
}

export interface CaseStudyCalculationBlueprint {
  title: string;
  subtitle: string;
  modes: Array<{
    mode: string;
    formula: string;
    precisionNote: string;
    tone: "blue" | "emerald";
  }>;
  a4Zones: Array<{
    zone: string;
    content: string;
  }>;
}

export interface CaseStudySimulationBlueprint {
  title: string;
  subtitle: string;
  streams: Array<{
    id: string;
    label: string;
    stateLabel: string;
    tone: "violet" | "amber" | "blue";
    description: string;
    inputsOutputs: string[];
  }>;
}

export interface CaseStudyData {
  presentationVariant: CaseStudyPresentationVariant;
  overview: {
    headline: string;
    paragraphs: string[];
    scopeMetadata: Array<{ label: string; value: string }>;
  };
  objectives: string[];
  architecture: {
    heading: string;
    summary: string;
    flowTitle: string;
    layers: CaseStudyArchitectureLayer[];
    dataFlowSteps: string[];
  };
  relationalSchema?: {
    title: string;
    subtitle: string;
    entities: CaseStudySchemaEntity[];
  };
  calculationBlueprint?: CaseStudyCalculationBlueprint;
  simulationBlueprint?: CaseStudySimulationBlueprint;
  technologyStack: CaseStudyTechRole[];
  coreImplementation: {
    heading: string;
    areas: CaseStudyImplementationArea[];
  };
  challengesAndDecisions: {
    heading: string;
    items: CaseStudyDecision[];
  };
  scopeMaturity?: {
    tocLabel: string;
    eyebrow: string;
    heading: string;
    implementedTitle: string;
    futureTitle: string;
    futureTone: "blue" | "amber";
    implemented: string[];
    futureImprovements: string[];
  };
  workflowSchematic: {
    label: string;
    tag: string;
    stages: CaseStudyWorkflowStage[];
  };
  visualsNote: string;
  disclaimer?: string;
}

export interface Project {
  slug: string;
  projectNumber: ProjectNumber;
  name: string;
  category: string;
  shortDescription: string;
  homeLayout: HomeLayoutVariant;
  status: ProjectStatus;
  technologies: string[];
  keyContributions: string[];
  disclaimer?: string;
  screenshot?: MediaAsset;
  screenshots?: MediaAsset[];
  conceptVisual: ProjectConceptVisual;
  links: ProjectLinks;
  caseStudy?: CaseStudyData;
}

export type SkillCategoryId =
  | "programming-languages"
  | "frontend-development"
  | "backend-development"
  | "desktop-application-development"
  | "game-interactive-technologies"
  | "databases-cloud-infrastructure"
  | "development-engineering";

export interface SkillItem {
  name: string;
  relatedProjectSlugs: string[];
}

export interface SkillCategory {
  id: SkillCategoryId;
  label: string;
  shortLabel: string;
  summary: string;
  iconKey:
    | "code"
    | "layout"
    | "server"
    | "monitor"
    | "gamepad"
    | "database"
    | "shield";
  items: SkillItem[];
}

export interface SocialProfileSlot {
  id: "email" | "github" | "linkedin";
  label: string;
  href: string;
  displayValue: string;
  available: boolean;
}

export interface ProfileContactChannel {
  label: string;
  href: string;
  displayValue: string;
}

export interface ProfileData {
  name: string;
  monogram: string;
  headline: string;
  descriptor: string;
  heroSupportingText: string;
  aboutIntroduction: string;
  aboutPillars: Array<{
    title: string;
    description: string;
  }>;
  contact: {
    email: ProfileContactChannel & { address: string };
    github: ProfileContactChannel;
    linkedin: ProfileContactChannel;
  };
  cvUrl?: string;
}
