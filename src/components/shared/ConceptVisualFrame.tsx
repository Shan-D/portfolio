import { Layers } from "lucide-react";
import type { MediaAsset, ProjectConceptVisual } from "../../types/portfolio";
import { cn } from "../../lib/cn";

interface ConceptVisualFrameProps {
  projectName: string;
  projectNumber: string;
  screenshot?: MediaAsset;
  conceptVisual: ProjectConceptVisual;
  layout?: "vertical" | "horizontal";
  variant?: "preview" | "detailed";
  constrainAspect?: boolean;
  softenBrightUi?: boolean;
}

const nodeToneClasses: Record<
  ProjectConceptVisual["nodes"][number]["tone"],
  string
> = {
  blue: "border-[#DCE4EE]/40 bg-[#DCE4EE]/12 text-[#DCE4EE]",
  violet: "border-[#C8D3E0]/40 bg-[#8E9BAE]/14 text-[#C8D3E0]",
  emerald: "border-[#34D399]/40 bg-[#34D399]/12 text-[#34D399]",
  amber: "border-[#FBBF24]/40 bg-[#FBBF24]/12 text-[#FBBF24]",
  neutral: "border-[rgba(220,228,238,0.18)] bg-[#1A1A1F] text-[#F2F4F8]",
};

export function ConceptVisualFrame({
  projectName,
  projectNumber,
  screenshot,
  conceptVisual,
  layout = "vertical",
  variant = "preview",
  constrainAspect = false,
  softenBrightUi = false,
}: ConceptVisualFrameProps) {
  if (screenshot) {
    return (
      <figure
        className={cn(
          "relative overflow-hidden rounded-xl border border-white/[0.08] bg-[#0C0C0E]",
          softenBrightUi && "ring-1 ring-white/10"
        )}
      >
        <div
          className={cn(
            "w-full overflow-hidden",
            constrainAspect && "aspect-[16/10] rounded-lg"
          )}
        >
          <img
            src={screenshot.src}
            alt={screenshot.alt}
            width={screenshot.width}
            height={screenshot.height}
            loading="lazy"
            decoding="async"
            className={cn(
              "w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.2,0,0,1)] group-hover:scale-[1.02]",
              constrainAspect ? "h-full object-top" : "h-auto",
              softenBrightUi && "brightness-[0.94] contrast-[0.98]"
            )}
          />
        </div>
        {screenshot.caption ? (
          <figcaption className="border-t border-white/[0.08] px-4 py-2.5 font-mono text-xs text-[#8E9BAE]">
            {screenshot.caption}
          </figcaption>
        ) : null}
      </figure>
    );
  }

  if (variant === "preview") {
    return (
      <div className="relative overflow-hidden rounded-xl border border-[rgba(220,228,238,0.12)] bg-[#0C0C0E] p-4 architectural-grid-bg">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-[#DCE4EE]/10 blur-3xl"
        />
        <div data-parallax-media className="relative z-10 flex flex-col gap-3">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[rgba(220,228,238,0.09)] pb-2 font-mono text-[11px] text-[#8E9BAE]">
            <span className="inline-flex items-center gap-1.5">
              <Layers className="h-3.5 w-3.5 shrink-0 text-[#DCE4EE]" aria-hidden="true" />
              <span>{conceptVisual.badgeLabel}</span>
            </span>
            <span>SYS-{projectNumber}</span>
          </div>

          <p className="font-display text-sm font-medium text-[#F2F4F8]">
            {conceptVisual.title}
          </p>

          <ol
            aria-label={`${projectName} concept flow`}
            className={cn(
              "gap-2",
              layout === "horizontal"
                ? conceptVisual.nodes.length === 2
                  ? "grid grid-cols-1 md:grid-cols-2"
                  : "grid grid-cols-1 md:grid-cols-3"
                : "flex flex-col"
            )}
          >
            {conceptVisual.nodes.map((node, idx) => (
              <li
                key={node.id}
                className="flex items-center gap-2.5 rounded-lg border border-[rgba(220,228,238,0.09)] bg-[#050506]/75 px-3 py-2"
              >
                <span
                  className={cn(
                    "inline-flex h-5 w-5 shrink-0 items-center justify-center rounded border font-mono text-[11px] font-medium",
                    nodeToneClasses[node.tone]
                  )}
                >
                  {idx + 1}
                </span>
                <span className="truncate font-mono text-xs text-[#F2F4F8]">
                  {node.shortLabel}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden rounded-xl border border-[rgba(220,228,238,0.12)] bg-[#0C0C0E] p-5 architectural-grid-bg sm:p-6">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-14 -top-14 h-40 w-40 rounded-full bg-[#DCE4EE]/10 blur-3xl"
      />
      <div className="relative z-10 flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[rgba(220,228,238,0.09)] pb-3 font-mono text-xs text-[#8E9BAE]">
          <span className="inline-flex items-center gap-1.5">
            <Layers className="h-3.5 w-3.5 shrink-0 text-[#DCE4EE]" aria-hidden="true" />
            <span>{conceptVisual.badgeLabel}</span>
          </span>
          <span>SYS-{projectNumber}</span>
        </div>

        <div>
          <p className="font-display text-base font-medium text-[#F2F4F8]">
            {conceptVisual.title}
          </p>
          <p className="mt-1 text-sm leading-relaxed text-[#A4ACB8]">
            {conceptVisual.subtitle}
          </p>
        </div>

        <ol
          aria-label={`${projectName} architectural layers`}
          className={cn(
            "rounded-lg border border-[rgba(220,228,238,0.09)] bg-[#050506]/70",
            layout === "horizontal"
              ? conceptVisual.nodes.length === 2
                ? "grid grid-cols-1 divide-y divide-[rgba(220,228,238,0.09)] md:grid-cols-2 md:divide-x md:divide-y-0"
                : "grid grid-cols-1 divide-y divide-[rgba(220,228,238,0.09)] md:grid-cols-3 md:divide-x md:divide-y-0"
              : "divide-y divide-[rgba(220,228,238,0.09)]"
          )}
        >
          {conceptVisual.nodes.map((node, idx) => (
            <li key={node.id} className="flex items-start gap-3 p-4">
              <span
                className={cn(
                  "mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md border font-mono text-xs font-medium",
                  nodeToneClasses[node.tone]
                )}
              >
                {idx + 1}
              </span>
              <div className="min-w-0">
                <p className="font-mono text-xs font-medium text-[#F2F4F8] sm:text-sm">
                  {node.label}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#A4ACB8] sm:text-sm">
                  {node.detail}
                </p>
              </div>
            </li>
          ))}
        </ol>

        <p className="font-mono text-xs text-[#8E9BAE]">
          {conceptVisual.footerNote}
        </p>
      </div>
    </div>
  );
}
