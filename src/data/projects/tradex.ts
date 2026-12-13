import type { Project } from "../../types/portfolio";

export const tradexProject: Project = {
  slug: "tradex",
  projectNumber: "03",
  name: "TradeX",
  category: "Web Application / Financial Analytics and Simulation",
  shortDescription:
    "An institutional-grade quantitative market analysis terminal combining real-time Binance WebSocket charting, probabilistic Monte Carlo modeling, and a multi-tiered Gemini AI risk-incident pipeline.",
  homeLayout: "architectural-panel",
  status: {
    summaryLabel: "Backend Complete · Core Terminal Live (~85% Overall)",
    badges: [
      { key: "backend-completed", label: "Backend Completed" },
      { key: "frontend-in-progress", label: "Frontend In Progress" },
    ],
    parts: [
      {
        area: "Python FastAPI + .NET 10 Quantitative Core",
        state: "completed",
        summary:
          "~95% complete — live Binance WebSockets, 1,000-path Monte Carlo, 3-tier Gemini AI pipeline, ccxt paper execution, and 75 passing tests.",
      },
      {
        area: "React 19 + Lightweight Charts Terminal",
        state: "in-progress",
        summary:
          "~75% complete — live terminal, AI Outcome & Monte Carlo fan charts live; backtest UI, order ticket & mobile polish remaining.",
      },
    ],
  },
  technologies: [
    "React 19",
    "TypeScript",
    "Tailwind CSS v4",
    "TradingView Lightweight Charts v5",
    "Recharts",
    "Python",
    "FastAPI",
    "Google GenAI",
    "WebSockets",
    "ccxt",
    ".NET 10",
    "Parquet.Net",
  ],
  keyContributions: [
    "Real-time Binance WebSocket (200-bar ring buffer) + ccxt paper execution with drawdown & macro kill-switches",
    "1,000-path Monte Carlo compounding engine + 2-input Gemini AI Outcome Forecaster",
    "Parallel Clean Architecture .NET 10 quantitative core (8 zero-lookahead indicators, 75 passing tests)",
  ],
  disclaimer:
    "Built strictly for quantitative research, probability modeling, and paper-trading simulation—not live financial or investment advice.",
  screenshot: {
    src: "/images/projects/tradex/tradex-dashboard-1440.png",
    alt: "TradeX 1440x900 dark-mode quantitative market terminal showing live BTC/USDT TradingView Lightweight Charts candlesticks, AI Outcome Calculator, and Open Positions ledger",
    width: 1440,
    height: 900,
    caption:
      "Primary 1440x900 Terminal — Live BTC/USDT TradingView Lightweight Charts v5 candlesticks, portfolio telemetry, Open Positions ledger, and 2-Input AI Outcome Calculator.",
  },
  screenshots: [
    {
      src: "/images/projects/tradex/tradex-dashboard-1440.png",
      alt: "TradeX 1440x900 dark-mode quantitative market terminal showing live BTC/USDT TradingView Lightweight Charts candlesticks, AI Outcome Calculator, and Open Positions ledger",
      width: 1440,
      height: 900,
      caption:
        "Primary Terminal & AI Outcome Calculator (1440x900) — Live Binance WebSocket feed (`BTC/USDT`), portfolio guardrails, and 30-day balance trajectory fan chart.",
    },
    {
      src: "/images/projects/tradex/tradex-simulation-1440.png",
      alt: "TradeX 1440x900 1,000-Path Monte Carlo Simulator view showing projected net income, probability of ruin, 5th/50th/95th Recharts percentile fan chart, and Gemini AI Incident Pipeline",
      width: 1440,
      height: 900,
      caption:
        "1,000-Path Monte Carlo Simulator & Incident Feed (1440x900) — 5th/50th/95th percentile Recharts fan chart, DCA sliders, and Tier 3 Gemini AI macro alert.",
    },
    {
      src: "/images/projects/tradex/tradex-mobile-390.png",
      alt: "TradeX 390x844 mobile responsive terminal showing symbol selector, equity/daily P&L telemetry, AI Guard badge, and resized TradingView candlestick chart",
      width: 390,
      height: 844,
      caption:
        "Mobile Responsive Terminal (390x844) — Stacked header telemetry, `AI GUARD: ACTIVE`, auto-trader controls, and auto-resized TradingView candlestick + volume chart.",
    },
  ],
  conceptVisual: {
    badgeLabel: "System Architecture — Live Terminal Captures Below",
    title: "FastAPI + .NET 10 Core ↔ React 19 Terminal",
    subtitle:
      "Separating deterministic market data processing from AI-assisted risk analysis and interactive visualization.",
    nodes: [
      {
        id: "engine",
        label: "FastAPI + .NET 10 Core [~95% Complete]",
        shortLabel: "FastAPI + .NET 10 [~95%]",
        detail: "Binance WebSocket, Monte Carlo, 3-tier Gemini AI & ccxt",
        tone: "violet",
      },
      {
        id: "frontend",
        label: "React 19 + Lightweight Charts v5 [~75% Complete]",
        shortLabel: "React Terminal [~75%]",
        detail: "Live candlesticks, AI Outcome & Monte Carlo fan charts",
        tone: "amber",
      },
    ],
    footerNote:
      "~85% overall completion — real terminal screenshots captured against running FastAPI + React build.",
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
        "Full-stack quantitative market analysis terminal and automated paper-trading platform (~85% complete: ~95% backend & .NET core, ~75% React terminal).",
      paragraphs: [
        "TradeX is a full-stack quantitative market analysis and automated paper-trading platform engineered to separate deterministic market data processing from AI-assisted risk analysis and interactive visualization. Its Python/FastAPI backend ingests live 1-minute OHLCV streams from Binance public WebSockets into a 200-bar in-memory ring buffer, runs 1,000-iteration Monte Carlo compounding simulations and structured Gemini AI regime forecasts, and enforces automated risk guardrails (drawdown circuit breakers and macro kill-switches) over a ccxt Binance Spot Testnet paper-execution ledger.",
        "Alongside the Python service, a Clean Architecture .NET 10 core library provides zero-lookahead technical indicators, dual-mode vectorized/event-driven backtesting, and local Parquet time-series storage. The React 19 and TypeScript frontend presents live TradingView Lightweight Charts v5 candlesticks, interactive percentile fan charts, and real-time AI news incident telemetry in a dark-mode analytical interface designed strictly for research and paper-trading simulation.",
      ],
      scopeMetadata: [
        { label: "Overall Completion", value: "~85% (Backend ~95% · UI ~75%)" },
        { label: "Status", value: "Backend Complete · Core Terminal Live" },
        { label: "Backend & Core", value: "Python FastAPI · .NET 10 · Parquet" },
        { label: "Automated Tests", value: "75 Passing (19 pytest · 56 xUnit)" },
      ],
    },
    disclaimer:
      "Non-Advisory Disclosure: TradeX is built strictly for quantitative research, probability modeling, and paper-trading simulation—not live financial or investment advice. All Monte Carlo fan charts, AI regime forecasts, and testnet executions are exploratory analytical tools.",
    objectives: [
      "Separate deterministic market data ingestion and zero-lookahead indicator computation from AI-assisted risk analysis and interactive visualization.",
      "Stream real-time 1-minute Binance public WebSocket OHLCV bars into a 200-bar ring buffer with closed-candle (`k.x == true`) indicator evaluation.",
      "Combine 1,000-path Monte Carlo compounding projections with a 2-input Gemini AI Outcome Forecaster and a 3-tier macro incident pipeline.",
      "Enforce strict paper-trading safety guardrails via drawdown circuit breakers, AI macro kill-switches, and `ccxt` Binance Spot Testnet sandbox execution.",
    ],
    architecture: {
      heading: "FastAPI Simulation Engine, .NET 10 Core & React 19 Terminal",
      summary:
        "TradeX pairs an asynchronous Python/FastAPI runtime (real-time WebSockets, Monte Carlo, Gemini AI incident triage, and ccxt testnet execution) with a parallel Clean Architecture / DDD `.NET 10` quantitative library and a 12-column React 19 + TradingView Lightweight Charts v5 terminal.",
      flowTitle: "REAL-TIME INGESTION, SIMULATION & RISK PIPELINE",
      layers: [
        {
          id: "backend-engine",
          layer: "01 · Python FastAPI Service [~95% Complete]",
          technology: "FastAPI · WebSockets · Google GenAI · ccxt",
          responsibility:
            "Ingests live Binance 1-minute OHLCV streams (`wss://stream.binance.com:9443`) into a 200-bar ring buffer, executes 1,000-path Monte Carlo & 2-input AI Outcome forecasts, runs the 3-tier Gemini RSS/yfinance incident pipeline, and enforces drawdown/kill-switch guardrails over Binance Spot Testnet.",
          connectsTo: "Serves REST & live stream telemetry to the React 19 terminal",
          tone: "violet",
        },
        {
          id: "dotnet-core",
          layer: "02 · .NET 10 Quantitative Core [Complete]",
          technology: ".NET 10 · Clean Architecture / DDD · Parquet.Net 6.1.0",
          responsibility:
            "Implements 8 zero-lookahead closed-bar indicators (SMA, EMA, RSI, MACD, ATR, Supertrend, Bollinger Bands, VWAP), dual-mode vectorized & event-driven backtesters with slippage/fee modeling, and local Parquet storage verified by 56 xUnit tests.",
          connectsTo: "Provides deterministic quantitative research & backtesting core",
          tone: "emerald",
        },
        {
          id: "frontend-surface",
          layer: "03 · React 19 Analytical Terminal [~75% Complete]",
          technology: "React 19 · TypeScript · Lightweight Charts v5 · Recharts",
          responsibility:
            "Renders the 12-column dark terminal with live candlesticks & volume histogram, symbol switcher (`BTC/USDT`, `ETH/USDT`, `SOL/USDT`), dual-mode AI Outcome / Monte Carlo fan chart panel, live Gemini incident feed, and Open Positions ledger.",
          connectsTo: "Backtesting Workbench UI, manual order ticket & 390px polish remain (~25% UI)",
          tone: "amber",
        },
      ],
      dataFlowSteps: [
        "Binance WebSocket (`wss://stream.binance.com:9443`) streams live 1-minute OHLCV ticks into FastAPI's 200-bar ring buffer; closed candles (`k.x == true`) trigger indicator snapshots (EMA 20/50, RSI 14, ATR %, Bollinger %B).",
        "Monte Carlo (`services/income_calculator.py`) runs 1,000 compounding paths with monthly DCA to compute Expected Value, 5th/50th/95th percentile curves, and probability of ruin.",
        "3-tier Gemini pipeline (`gemini-3.5-flash-lite` triage → `gemini-3.8-flash` JSON extraction → `gemini-4-argon` / `gemini-3.1-pro` macro kill-switch) evaluates RSS (`feedparser`) and `yfinance` feeds with deterministic offline fallback.",
        "React 19 terminal hydrates 200 bars into TradingView Lightweight Charts v5, overlays Recharts percentile fan charts, and exposes `Start Auto-Trader` + two-step `EMERGENCY STOP` guardrails.",
      ],
    },
    simulationBlueprint: {
      title: "ANALYTICAL ENGINE & FEED INTEGRATION ARCHITECTURE",
      subtitle:
        "Three coordinated computation streams verified against the running FastAPI backend (:8000) and React 19 frontend (:5173).",
      streams: [
        {
          id: "monte-carlo",
          label: "1,000-Path Monte Carlo & AI Forecaster",
          stateLabel: "Backend Complete (~95%)",
          tone: "violet",
          description:
            "Simulates 1,000 stochastic compounding paths with DCA contributions (`income_calculator.py`) alongside the 2-input AI Outcome Forecaster (`ai_forecaster.py`) using closed-bar technical regimes and Pydantic schema outputs.",
          inputsOutputs: ["Deposit + Horizon", "1,000 Stochastic Paths", "5th/50th/95th Fan"],
        },
        {
          id: "charting",
          label: "TradingView v5 & Recharts Terminal",
          stateLabel: "Core Terminal Live (~75%)",
          tone: "amber",
          description:
            "12-column dark interface pairing sub-second TradingView Lightweight Charts v5 candlesticks + volume histogram with Recharts percentile fan charts, symbol switcher, and Open Positions ledger.",
          inputsOutputs: ["200-Bar Ring Buffer", "Live OHLCV Crosshair", "Fan Chart Panel"],
        },
        {
          id: "incident-feed",
          label: "3-Tier Gemini Incident & Risk Pipeline",
          stateLabel: "Backend Complete · Live Polling",
          tone: "blue",
          description:
            "Routes RSS & `yfinance` feeds through noise triage (`3.5-flash-lite`), structured JSON extraction (`3.8-flash`), and macro kill-switch alerts (`4-argon` / `3.1-pro`) with Discord webhook & drawdown circuit breakers.",
          inputsOutputs: ["RSS + yfinance", "3-Tier Gemini Triage", "Kill-Switch Veto"],
        },
      ],
    },
    technologyStack: [
      {
        name: "React 19 & TypeScript",
        category: "Frontend Terminal (~75%)",
        role: "Drives the 12-column responsive terminal, dual-mode AI Outcome / Monte Carlo panel, and live telemetry controls.",
      },
      {
        name: "TradingView Lightweight Charts v5 & Recharts",
        category: "Market & Distribution Visualization",
        role: "Renders sub-second WebSocket candlestick + volume charts alongside 50-point percentile fan charts.",
      },
      {
        name: "Python & FastAPI",
        category: "Backend API & Simulation (~95%)",
        role: "Exposes REST & WebSocket stream endpoints, 1,000-path Monte Carlo compounding, and ccxt testnet paper execution.",
      },
      {
        name: "Google GenAI (3-Tier Gemini Pipeline)",
        category: "AI Risk & Regime Telemetry",
        role: "Combines `gemini-3.5-flash-lite`, `gemini-3.8-flash`, and `gemini-4-argon` / `3.1-pro` with structured Pydantic output and offline fallbacks.",
      },
      {
        name: "WebSockets & ccxt",
        category: "Live Feed & Paper Execution",
        role: "Maintains a 200-bar Binance public stream ring buffer and enforces drawdown + kill-switch guards on Binance Spot Testnet.",
      },
      {
        name: ".NET 10 & Parquet.Net",
        category: "Clean Architecture Quantitative Core",
        role: "Implements 8 zero-lookahead indicators, dual-mode vectorized/event-driven backtesters, and Parquet time-series storage (56 xUnit tests).",
      },
    ],
    coreImplementation: {
      heading: "Implemented Core Systems & Remaining ~15% Roadmap",
      areas: [
        {
          id: "async-fastapi",
          title: "FastAPI REST API, WebSocket Ring Buffer & ccxt Ledger",
          stateBadge: { label: "Backend Completed (~95%)", tone: "violet" },
          summary:
            "CORS-enabled endpoints (`api/app.py`, `api/routes.py`) covering stream control, 200-bar history, portfolio telemetry, and testnet paper execution.",
          details: [
            "Ingests `wss://stream.binance.com:9443` ticks into a 200-bar ring buffer with closed-candle (`k.x == true`) indicator updates.",
            "Enforces daily drawdown circuit breakers, position-sizing caps, two-step `EMERGENCY STOP`, and Discord webhook alerts.",
          ],
        },
        {
          id: "monte-carlo-modelling",
          title: "1,000-Path Monte Carlo & 2-Input AI Outcome Forecaster",
          stateBadge: { label: "Backend Completed (~95%)", tone: "violet" },
          summary:
            "Probabilistic compounding engine (`income_calculator.py`) paired with closed-bar technical regime forecasting (`ai_forecaster.py`).",
          details: [
            "Computes monthly DCA compounding, theoretical EV, 5th/50th/95th equity percentiles, and probability of ruin.",
            "Combines EMA 20/50, RSI 14, ATR %, and Bollinger Band %B with structured `PatternForecastSchema` output and deterministic offline fallback.",
          ],
        },
        {
          id: "dotnet-quant-core",
          title: ".NET 10 Clean Architecture Core & 75 Automated Tests",
          stateBadge: { label: "Verified (75 Tests Passing)", tone: "emerald" },
          summary:
            "DDD quantitative engine (`src/TradeX.*`) with 8 zero-lookahead indicators, dual-mode backtesting, and Parquet storage (`Parquet.Net 6.1.0`).",
          details: [
            "Implements SMA, EMA, RSI, MACD, ATR, Supertrend, Bollinger Bands, and VWAP alongside vectorized and event-driven backtesters.",
            "Verified across 19 Python `pytest` tests (`tests_py/`) and 56 `.NET` xUnit tests (`tests/TradeX.Tests/`).",
          ],
        },
        {
          id: "lightweight-charts",
          title: "React 19 Terminal & Remaining ~25% UI Polish",
          stateBadge: { label: "Core Live (~75%) · Polish Remaining", tone: "amber" },
          summary:
            "Live TradingView v5 candlestick terminal, fan charts, and incident feed are operational; backtest UI, order ticket, and 390px polish remain.",
          details: [
            "Top telemetry bar, live BTC/ETH/SOL switcher, AI Outcome / Monte Carlo toggle, and Open Positions ledger are live.",
            "Remaining work (~15% overall): Backtesting Workbench UI, manual paper order ticket modal, `390px` badge/table polish, and persistent SQLite/Parquet ledger.",
          ],
        },
      ],
    },
    challengesAndDecisions: {
      heading: "Engineering Challenges & Architectural Decisions",
      items: [
        {
          challenge:
            "Preventing lookahead bias when streaming sub-second WebSocket ticks alongside technical indicator calculations.",
          decision:
            "Evaluate indicators (EMA 20/50, RSI 14, ATR %, Bollinger %B) strictly on closed candles (`k.x == true`) while letting the UI render live intra-bar ticks.",
          rationale:
            "Guarantees indicator signals and AI regime inputs match historical backtest semantics with zero future-bar leakage.",
        },
        {
          challenge:
            "Preventing LLM latency or rate limits from stalling market data ingestion or blocking emergency safety controls.",
          decision:
            "Route feeds through a 3-tier Gemini cascade (`flash-lite` → `flash` → `argon`/`pro`) with deterministic offline heuristic fallbacks and independent drawdown circuit breakers.",
          rationale:
            "Keeps risk guardrails deterministic and operational even if external AI endpoints are throttled or offline.",
        },
        {
          challenge:
            "Communicating probabilistic financial modeling honestly while surfacing a partially finished frontend alongside a mature backend.",
          decision:
            "Present percentile fan spreads with explicit non-advisory disclosure and track completion transparently (~85% overall: ~95% backend, ~75% frontend).",
          rationale:
            "Accurately showcases completed engineering work and real terminal captures without overstating unfinished UI modules.",
        },
      ],
    },
    scopeMaturity: {
      tocLabel: "Completion (~85%)",
      eyebrow: "DEVELOPMENT BREAKDOWN (~85% OVERALL)",
      heading: "Completed Systems (~95% Backend / ~75% UI) vs. Remaining ~15%",
      implementedTitle: "COMPLETED HIGHLIGHTS (~85% OVERALL)",
      futureTitle: "REMAINING ROADMAP (~15%)",
      futureTone: "amber",
      implemented: [
        "FastAPI REST API (`api/app.py`, `api/routes.py`) for live streams, bars, portfolio guardrails, paper execution, Gemini news, Monte Carlo & AI Forecaster",
        "1,000-path Monte Carlo compounding engine (`services/income_calculator.py`) + 2-input AI Outcome Forecaster (`services/ai_forecaster.py`)",
        "3-tier Google Gemini incident pipeline (`3.5-flash-lite` → `3.8-flash` → `4-argon` / `3.1-pro`) over RSS & `yfinance`",
        "Binance WebSocket 200-bar ring buffer + `ccxt` Binance Spot Testnet paper trader with drawdown circuit breakers & Discord alerts",
        "Clean Architecture .NET 10 core (`src/TradeX.*`) with 8 zero-lookahead indicators, dual-mode backtesters & Parquet storage (75 tests passing: 19 pytest + 56 xUnit)",
        "Responsive 12-column React 19 + TradingView Lightweight Charts v5 terminal with fan charts, incident feed & positions ledger",
      ],
      futureImprovements: [
        "Backtesting Workbench UI wired to the dual-mode backtester for strategy configuration, equity curves, and Sharpe/Sortino metrics",
        "Client-side manual paper order ticket modal (`POST /api/v1/trader/execute`)",
        "Mobile layout polish at `390px` (preventing `PRO v2.0` badge wrapping, tightening symbol switcher spacing, and converting open positions to mobile cards)",
        "Persistent SQLite/Parquet session ledger & multi-symbol backend WebSocket tracking across server restarts",
      ],
    },
    workflowSchematic: {
      label: "End-to-End Quantitative & Risk Pipeline",
      tag: "TERMINAL FLOW",
      stages: [
        {
          step: "01",
          title: "Binance Stream",
          desc: "200-bar 1m OHLCV ring buffer with closed-candle (`k.x == true`) checks",
        },
        {
          step: "02",
          title: "Monte Carlo + AI",
          desc: "1,000-path compounding & 2-input Gemini regime forecast",
        },
        {
          step: "03",
          title: "3-Tier Incident Guard",
          desc: "RSS & yfinance triage with drawdown & macro kill-switch vetoes",
        },
        {
          step: "04",
          title: "React 19 Terminal",
          desc: "TradingView v5 candlesticks, fan charts & testnet positions",
        },
      ],
    },
    visualsNote:
      "All three captures below were taken directly from the running TradeX terminal (:5173) connected to the FastAPI backend (:8000) and live Binance public WebSocket stream, illustrating the primary 1440×900 dashboard, 1,000-path Monte Carlo simulator, and 390×844 mobile layout.",
  },
};
