export function HeroFallback() {
  return (
    <div
      aria-hidden="true"
      className="relative flex h-[280px] w-full items-center justify-center overflow-hidden rounded-2xl border border-[rgba(220,228,238,0.12)] bg-[#0C0C0E]/90 architectural-grid-bg sm:h-[340px] lg:h-[420px]"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(220,228,238,0.16),rgba(142,155,174,0.08)_45%,transparent_75%)]" />
      <svg
        viewBox="0 0 360 360"
        className="relative z-10 h-64 w-64 sm:h-72 sm:w-72 lg:h-80 lg:w-80"
        fill="none"
      >
        <circle
          cx="180"
          cy="180"
          r="128"
          stroke="rgba(220,228,238,0.12)"
          strokeWidth="1"
          strokeDasharray="4 6"
        />
        <circle
          cx="180"
          cy="180"
          r="92"
          stroke="rgba(220,228,238,0.34)"
          strokeWidth="1.2"
        />
        <polygon
          points="180,62 282,121 282,239 180,298 78,239 78,121"
          stroke="rgba(142,155,174,0.45)"
          strokeWidth="1.2"
        />
        <polygon
          points="180,96 253,138 253,222 180,264 107,222 107,138"
          stroke="rgba(220,228,238,0.55)"
          strokeWidth="1"
        />
        <line
          x1="180"
          y1="62"
          x2="180"
          y2="298"
          stroke="rgba(220,228,238,0.12)"
          strokeWidth="1"
        />
        <line
          x1="78"
          y1="121"
          x2="282"
          y2="239"
          stroke="rgba(220,228,238,0.12)"
          strokeWidth="1"
        />
        <line
          x1="282"
          y1="121"
          x2="78"
          y2="239"
          stroke="rgba(220,228,238,0.12)"
          strokeWidth="1"
        />
        <circle cx="180" cy="180" r="5" fill="#DCE4EE" />
        <circle cx="180" cy="62" r="3.5" fill="#C8D3E0" />
        <circle cx="282" cy="121" r="3.5" fill="#DCE4EE" />
        <circle cx="282" cy="239" r="3.5" fill="#C8D3E0" />
        <circle cx="180" cy="298" r="3.5" fill="#DCE4EE" />
        <circle cx="78" cy="239" r="3.5" fill="#C8D3E0" />
        <circle cx="78" cy="121" r="3.5" fill="#DCE4EE" />
      </svg>
      <div className="pointer-events-none absolute bottom-4 left-4 right-4 flex items-center justify-between font-mono text-[11px] text-[#8E9BAE]">
        <span>ARCH.LATTICE // NODE_GRAPH</span>
        <span>01 — 04</span>
      </div>
    </div>
  );
}
