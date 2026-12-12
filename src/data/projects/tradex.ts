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
    caseStudyReady: true,
    caseStudyStatusNote: "Explore Case Study",
  },
  caseStudy: {
    presentationVariant: "analytical-simulation",
    overview: {
      headline:
        "Analytical simulation engine and market-charting workspace with a completed Python/FastAPI backend and an actively developing React interface.",
      paragraphs: [
        "TradeX is an analytical dashboard project designed to bring together market time-series charting, probabilistic income and deposit outcome modelling, and live news and incident feeds inside one coherent interface.",
        "The asynchronous Python and FastAPI backend—covering Monte Carlo simulation execution, projection modeling, and feed aggregation—is complete. The React frontend and TradingView Lightweight Charts analytical views remain in active development, so TradeX is explicitly presented as Backend Complete · Frontend In Progress rather than a finished product.",
      ],
      scopeMetadata: [
        { label: "Application Type", value: "Financial Analytics & Simulation" },
        { label: "Current Status", value: "Backend Complete · Frontend In Progress" },
        { label: "Completed Backend", value: "Python · Asynchronous FastAPI" },
        { label: "WIP Frontend", value: "React · TradingView Lightweight Charts" },
      ],
    },
    disclaimer:
      "Non-Advisory Disclosure: All probabilistic projections, deposit outcome ranges, and Monte Carlo simulations in TradeX are exploratory analytical modeling tools. They do not constitute investment advice, financial recommendations, or guaranteed financial returns.",
    objectives: [
      "Execute probabilistic income and deposit outcome modelling via asynchronous Python and FastAPI simulation endpoints.",
      "Integrate responsive time-series market charting using TradingView Lightweight Charts.",
      "Surface live news and incident feeds alongside analytical charts so qualitative events can be viewed in context.",
      "Maintain a strict architectural separation between completed backend computation and the evolving React frontend.",
    ],
    architecture: {
      heading: "Completed Simulation Backend & In-Progress Charting Surface",
      summary:
        "TradeX decouples compute-heavy simulation logic and feed ingestion inside FastAPI from the browser visualization layer, allowing the analytical frontend to iterate independently against stable backend endpoints.",
      flowTitle: "MONTE CARLO & INCIDENT FEED DATA PIPELINE",
      layers: [
        {
          id: "backend-engine",
          layer: "01 · Backend Simulation & API [Complete]",
          technology: "Python · Asynchronous FastAPI",
          responsibility:
            "Runs Monte Carlo simulation iterations, computes probabilistic deposit outcome distributions, and exposes async REST endpoints alongside live news and incident feed aggregation.",
          connectsTo: "Serves JSON projection arrays & normalized feed events to React",
          tone: "violet",
        },
        {
          id: "frontend-surface",
          layer: "02 · Analytical Dashboard UI [In Progress]",
          technology: "React · TradingView Lightweight Charts",
          responsibility:
            "Renders interactive market price series, simulation parameter controls, probability distribution overlays, and contextual incident timelines (currently under active build).",
          connectsTo: "Consumes completed FastAPI endpoints as frontend views mature",
          tone: "amber",
        },
      ],
      dataFlowSteps: [
        "Analytical client submits simulation parameters (horizon, recurring deposit assumptions, and variance inputs) to FastAPI.",
        "Asynchronous Python simulation engine executes Monte Carlo trials and aggregates distribution percentiles.",
        "Backend feed layer normalizes incoming live news and incident items for time-aligned analytical display.",
        "React interface (in progress) renders market series via TradingView Lightweight Charts alongside simulation bands and incident markers.",
      ],
    },
    simulationBlueprint: {
      title: "ANALYTICAL ENGINE & FEED INTEGRATION ARCHITECTURE",
      subtitle:
        "Conceptual data streams connecting backend probabilistic computation, market charting, and live incident context (no live trading claims or fabricated backtests).",
      streams: [
        {
          id: "monte-carlo",
          label: "Monte Carlo & Deposit Modelling",
          stateLabel: "Backend Complete",
          tone: "violet",
          description:
            "Models probabilistic income and deposit accumulation scenarios across repeated stochastic iterations rather than relying on single-line deterministic assumptions.",
          inputsOutputs: ["Input parameters", "Stochastic runs", "Percentile bands"],
        },
        {
          id: "charting",
          label: "Market Charting Surface",
          stateLabel: "Frontend In Progress",
          tone: "amber",
          description:
            "Canvas-accelerated time-series visualization powered by TradingView Lightweight Charts for smooth pan/zoom market inspection.",
          inputsOutputs: ["OHLC / line series", "Chart overlays", "Viewport sync"],
        },
        {
          id: "incident-feed",
          label: "Live News & Incident Feeds",
          stateLabel: "Backend Complete · UI Integrating",
          tone: "blue",
          description:
            "Aggregates external market news and incident updates into structured API payloads so qualitative events appear beside quantitative charts.",
          inputsOutputs: ["Feed polling", "Normalized items", "Contextual panel"],
        },
      ],
    },
    technologyStack: [
      {
        name: "Python",
        category: "Simulation & Numerical Core",
        role: "Implements Monte Carlo simulation runs, probabilistic income models, and deposit outcome calculations.",
      },
      {
        name: "FastAPI",
        category: "Asynchronous Backend API",
        role: "Provides async REST endpoints, typed schema validation, simulation orchestration, and live incident feed delivery.",
      },
      {
        name: "React",
        category: "Frontend Dashboard (In Progress)",
        role: "Powers interactive parameter controls, analytical view layouts, and live feed integration currently under active development.",
      },
      {
        name: "TradingView Lightweight Charts",
        category: "Market Visualization Library",
        role: "Renders responsive financial time-series charts with low rendering overhead inside the analytical dashboard.",
      },
    ],
    coreImplementation: {
      heading: "Backend Simulation Engine & In-Progress Frontend Boundary",
      areas: [
        {
          id: "async-fastapi",
          title: "Asynchronous Python & FastAPI Backend",
          stateBadge: { label: "Backend Completed", tone: "violet" },
          summary:
            "Completed non-blocking API layer exposing simulation, projection, and feed endpoints.",
          details: [
            "Structures simulation requests with validated input schemas so invalid parameter ranges are caught cleanly before computation.",
            "Separates numerical modeling functions from HTTP routing so simulation logic stays modular and testable.",
          ],
        },
        {
          id: "monte-carlo-modelling",
          title: "Monte Carlo & Deposit Outcome Modelling",
          stateBadge: { label: "Backend Completed", tone: "violet" },
          summary:
            "Probabilistic income and deposit modeling exploring outcome distributions rather than fixed forecasts.",
          details: [
            "Executes randomized simulation paths to illustrate variance and percentile spreads over configured horizons.",
            "Outputs structured distribution summaries designed for clear analytical visualization without implying guaranteed returns.",
          ],
        },
        {
          id: "incident-feeds",
          title: "Live News & Incident Feed Integration",
          stateBadge: { label: "Backend Completed", tone: "violet" },
          summary:
            "Aggregates live news and operational incident signals into structured payloads for analytical review.",
          details: [
            "Normalizes disparate feed items into consistent timestamps and categories for side-by-side chart inspection.",
            "Designed to pair market price movements with real-time incident context.",
          ],
        },
        {
          id: "lightweight-charts",
          title: "TradingView Lightweight Charts & React UI",
          stateBadge: { label: "Frontend In Progress", tone: "amber" },
          summary:
            "Interactive charting surface and dashboard composition currently in active development.",
          details: [
            "Integrates TradingView Lightweight Charts for responsive time-series rendering alongside simulation parameter controls.",
            "Ongoing work focuses on completing chart-to-simulation synchronization, incident feed panels, and responsive dashboard polish.",
          ],
        },
      ],
    },
    challengesAndDecisions: {
      heading: "Engineering Challenges & Architectural Decisions",
      items: [
        {
          challenge:
            "Communicating probabilistic financial modeling clearly without misleading users into treating outputs as predictions.",
          decision:
            "Present Monte Carlo simulation results as spread distributions across assumptions paired with explicit non-advisory context.",
          rationale:
            "Keeps the tool intellectually honest as exploratory analytics rather than predictive financial advice.",
        },
        {
          challenge:
            "Keeping the browser UI responsive while running multi-iteration simulations and rendering dense market charts.",
          decision:
            "Offload Monte Carlo computation to asynchronous Python/FastAPI endpoints and pair with canvas-based TradingView Lightweight Charts.",
          rationale:
            "Prevents heavy numerical loops from stalling main-thread chart pan/zoom interactions.",
        },
        {
          challenge:
            "Iterating on complex analytical UI views while the underlying computation contract stabilizes.",
          decision:
            "Finalize and verify the FastAPI simulation and feed contracts first while keeping the React frontend modular and clearly scoped as in-progress.",
          rationale:
            "Allows visual layout and chart interactions to evolve cleanly without breaking backend modeling integrity.",
        },
      ],
    },
    scopeMaturity: {
      tocLabel: "Backend vs. Frontend",
      eyebrow: "DEVELOPMENT BOUNDARY",
      heading: "Completed Backend vs. In-Progress Frontend Boundary",
      implementedTitle: "BACKEND COMPLETED · PYTHON & FASTAPI",
      futureTitle: "FRONTEND IN PROGRESS · REACT & LIGHTWEIGHT CHARTS",
      futureTone: "amber",
      implemented: [
        "Asynchronous FastAPI service endpoints and typed request/response schemas",
        "Python Monte Carlo simulation engine for probabilistic income & deposit modelling",
        "Live news and incident feed ingestion and normalization pipelines",
        "Clean REST API boundary ready for dashboard consumption",
      ],
      futureImprovements: [
        "Finalizing React dashboard views and simulation parameter controls",
        "Completing TradingView Lightweight Charts layout & distribution overlays",
        "Connecting live incident feed panels cleanly across desktop and mobile viewports",
      ],
    },
    workflowSchematic: {
      label: "Concept Simulation & Charting Schematic — WIP Frontend Preview Pending",
      tag: "SIMULATION FLOW",
      stages: [
        {
          step: "01",
          title: "Model Inputs",
          desc: "Deposit, income & horizon assumptions validated by FastAPI",
        },
        {
          step: "02",
          title: "Monte Carlo Run",
          desc: "Async Python engine computes probabilistic outcome spreads",
        },
        {
          step: "03",
          title: "Feed Aggregation",
          desc: "Live news & incident feeds normalized for analytical context",
        },
        {
          step: "04",
          title: "Chart UI [WIP]",
          desc: "React + Lightweight Charts surface actively under development",
        },
      ],
    },
    visualsNote:
      "TradeX's backend simulation and feed services are complete while the React frontend remains in progress, and genuine dashboard screenshots have not yet been supplied. The concept diagrams below represent the implemented backend architecture and in-progress UI boundary without fabricating trading metrics or finished screenshots.",
  },
};
