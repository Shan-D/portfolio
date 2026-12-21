import {
  Activity,
  ArrowRight,
  Calculator,
  CheckCircle2,
  Compass,
  Database,
  FileText,
  FolderGit2,
  GitBranch,
  Info,
  Layers,
  ShieldCheck,
} from "lucide-react";
import type { CaseStudyData, Project } from "../../types/portfolio";
import { cn } from "../../lib/cn";
import { ConceptVisualFrame } from "../shared/ConceptVisualFrame";
import { TechTag } from "../shared/TechTag";

const layerToneClasses: Record<
  CaseStudyData["architecture"]["layers"][number]["tone"],
  string
> = {
  blue: "border-[#DCE4EE]/40 bg-[#DCE4EE]/10 text-[#DCE4EE]",
  violet: "border-[#C8D3E0]/40 bg-[#8E9BAE]/12 text-[#C8D3E0]",
  emerald: "border-[#34D399]/40 bg-[#34D399]/10 text-[#34D399]",
  amber: "border-[#FBBF24]/40 bg-[#FBBF24]/10 text-[#FBBF24]",
  neutral: "border-[rgba(220,228,238,0.18)] bg-[#1A1A1F] text-[#F2F4F8]",
};

interface CaseStudyRendererProps {
  project: Project;
  caseStudy: CaseStudyData;
}

export function CaseStudyRenderer({
  project,
  caseStudy,
}: CaseStudyRendererProps) {
  const isLogistics = caseStudy.presentationVariant === "fullstack-logistics";
  const isUtility = caseStudy.presentationVariant === "offline-pwa-utility";
  const isAnalytical = caseStudy.presentationVariant === "analytical-simulation";
  const maturity = caseStudy.scopeMaturity;
  const hasMaturity = Boolean(maturity);
  const visualsNum = hasMaturity ? "08" : "07";
  const linksNum = hasMaturity ? "09" : "08";

  return (
    <div className="space-y-16 sm:space-y-20">
      <section id="overview" data-reveal-block className="scroll-mt-24">
        <div className="mb-5 flex items-center gap-3 font-mono text-xs text-[#8E9BAE]">
          <span className="text-[#DCE4EE]">01</span>
          <span aria-hidden="true" className="h-px w-6 bg-[rgba(220,228,238,0.18)]" />
          <span>PROJECT OVERVIEW</span>
        </div>
        <h2 className="font-display text-2xl font-semibold leading-snug text-[#F2F4F8] sm:text-3xl">
          {caseStudy.overview.headline}
        </h2>
        <div className="mt-5 space-y-4">
          {caseStudy.overview.paragraphs.map((paragraph) => (
            <p
              key={paragraph}
              className="max-w-[68ch] text-base leading-relaxed text-[#A4ACB8]"
            >
              {paragraph}
            </p>
          ))}
        </div>

        <dl
          className={cn(
            "mt-8 grid grid-cols-1 gap-4",
            isLogistics || isUtility || isAnalytical
              ? "sm:grid-cols-2 lg:grid-cols-4"
              : "sm:grid-cols-2"
          )}
        >
          {caseStudy.overview.scopeMetadata.map((item) => (
            <div
              key={item.label}
              className="rounded-xl border border-[rgba(220,228,238,0.09)] bg-[#131316] p-4"
            >
              <dt className="font-mono text-xs text-[#8E9BAE]">{item.label}</dt>
              <dd className="mt-1.5 font-display text-sm font-medium text-[#F2F4F8] sm:text-base">
                {item.value}
              </dd>
            </div>
          ))}
        </dl>

        {caseStudy.disclaimer ? (
          <div className="mt-6 flex items-start gap-3 rounded-xl border border-[rgba(220,228,238,0.12)] bg-[#0C0C0E] p-4 text-sm leading-relaxed text-[#A4ACB8]">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#DCE4EE]" aria-hidden="true" />
            <span>{caseStudy.disclaimer}</span>
          </div>
        ) : null}
      </section>

      <section
        id="objectives"
        data-reveal-block
        className="scroll-mt-24 border-t border-[rgba(220,228,238,0.09)] pt-14"
      >
        <div className="mb-5 flex items-center gap-3 font-mono text-xs text-[#8E9BAE]">
          <span className="text-[#DCE4EE]">02</span>
          <span aria-hidden="true" className="h-px w-6 bg-[rgba(220,228,238,0.18)]" />
          <span>OBJECTIVES</span>
        </div>
        <h2 className="font-display text-2xl font-semibold text-[#F2F4F8]">
          Engineering Goals &amp; Operational Priorities
        </h2>
        <ul
          className={cn(
            "mt-6 gap-3",
            isLogistics ? "grid grid-cols-1 md:grid-cols-2" : "space-y-3"
          )}
        >
          {caseStudy.objectives.map((objective, idx) => {
            const isOddTail =
              isLogistics &&
              caseStudy.objectives.length % 2 === 1 &&
              idx === caseStudy.objectives.length - 1;
            return (
              <li
                key={objective}
                className={cn(
                  "flex items-start gap-3 rounded-xl border border-[rgba(220,228,238,0.09)] bg-[#0C0C0E] p-4 text-sm leading-relaxed text-[#A4ACB8] sm:text-base",
                  isOddTail && "md:col-span-2"
                )}
              >
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#34D399]"
                  aria-hidden="true"
                />
                <span>{objective}</span>
              </li>
            );
          })}
        </ul>
      </section>

      <section
        id="architecture"
        data-reveal-block
        className="scroll-mt-24 border-t border-[rgba(220,228,238,0.09)] pt-14"
      >
        <div className="mb-5 flex items-center gap-3 font-mono text-xs text-[#8E9BAE]">
          <span className="text-[#DCE4EE]">03</span>
          <span aria-hidden="true" className="h-px w-6 bg-[rgba(220,228,238,0.18)]" />
          <span>SYSTEM ARCHITECTURE</span>
        </div>
        <h2 className="font-display text-2xl font-semibold text-[#F2F4F8]">
          {caseStudy.architecture.heading}
        </h2>
        <p className="mt-4 max-w-[68ch] text-base leading-relaxed text-[#A4ACB8]">
          {caseStudy.architecture.summary}
        </p>

        <div
          className={cn(
            "mt-8 grid grid-cols-1 gap-4",
            isLogistics || isUtility ? "lg:grid-cols-3" : "sm:grid-cols-2"
          )}
        >
          {caseStudy.architecture.layers.map((layer) => (
            <div
              key={layer.id}
              className="flex flex-col justify-between rounded-2xl border border-[rgba(220,228,238,0.12)] bg-[#131316] p-5"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={cn(
                      "inline-flex items-center rounded-md border px-2.5 py-1 font-mono text-xs font-medium",
                      layerToneClasses[layer.tone]
                    )}
                  >
                    {layer.layer}
                  </span>
                </div>
                <p className="mt-3 font-mono text-xs font-medium text-[#F2F4F8]">
                  {layer.technology}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#A4ACB8]">
                  {layer.responsibility}
                </p>
              </div>
              {layer.connectsTo ? (
                <p className="mt-4 flex items-start gap-2 border-t border-[rgba(220,228,238,0.09)] pt-3 font-mono text-xs text-[#8E9BAE]">
                  <ArrowRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#DCE4EE]" aria-hidden="true" />
                  <span>{layer.connectsTo}</span>
                </p>
              ) : null}
            </div>
          ))}
        </div>

        <div className="mt-6 rounded-2xl border border-[rgba(220,228,238,0.09)] bg-[#0C0C0E] p-5 sm:p-6">
          <div className="flex items-center gap-2 font-mono text-xs text-[#DCE4EE]">
            <GitBranch className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{caseStudy.architecture.flowTitle}</span>
          </div>
          <ol className="mt-4 space-y-3">
            {caseStudy.architecture.dataFlowSteps.map((step, index) => (
              <li key={step} className="flex items-start gap-3 text-sm text-[#A4ACB8]">
                <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded border border-[#DCE4EE]/35 bg-[#DCE4EE]/10 font-mono text-xs text-[#DCE4EE]">
                  {index + 1}
                </span>
                <span className="leading-relaxed">{step}</span>
              </li>
            ))}
          </ol>
        </div>

        {caseStudy.relationalSchema ? (
          <div className="mt-6 rounded-2xl border border-[rgba(220,228,238,0.09)] bg-[#0C0C0E] p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 font-mono text-xs text-[#DCE4EE]">
                <Database className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{caseStudy.relationalSchema.title}</span>
              </div>
              <span className="font-mono text-[11px] text-[#8E9BAE]">
                CONCEPT SCHEMA
              </span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-[#A4ACB8]">
              {caseStudy.relationalSchema.subtitle}
            </p>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {caseStudy.relationalSchema.entities.map((item) => (
                <div
                  key={item.entity}
                  className="flex flex-col justify-between rounded-xl border border-[rgba(220,228,238,0.09)] bg-[#131316] p-4"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={cn(
                          "rounded-md border px-2.5 py-0.5 font-mono text-xs font-medium",
                          layerToneClasses[item.tone]
                        )}
                      >
                        {item.entity}
                      </span>
                    </div>
                    <p className="mt-2 text-xs text-[#A4ACB8]">{item.role}</p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {item.keyFields.map((field) => (
                        <span
                          key={field}
                          className="rounded border border-[rgba(220,228,238,0.09)] bg-[#050506] px-2 py-0.5 font-mono text-[11px] text-[#F2F4F8]"
                        >
                          {field}
                        </span>
                      ))}
                    </div>
                  </div>
                  <p className="mt-3 border-t border-[rgba(220,228,238,0.09)] pt-2.5 font-mono text-[11px] text-[#8E9BAE]">
                    {item.linksTo}
                  </p>
                </div>
              ))}
            </div>
          </div>
        ) : null}

        {caseStudy.calculationBlueprint ? (
          <div className="mt-6 rounded-2xl border border-[rgba(220,228,238,0.09)] bg-[#0C0C0E] p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 font-mono text-xs text-[#DCE4EE]">
                <Calculator className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{caseStudy.calculationBlueprint.title}</span>
              </div>
              <span className="font-mono text-[11px] text-[#8E9BAE]">
                CONCEPT BLUEPRINT
              </span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-[#A4ACB8]">
              {caseStudy.calculationBlueprint.subtitle}
            </p>

            <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
              {caseStudy.calculationBlueprint.modes.map((item) => (
                <div
                  key={item.mode}
                  className="rounded-xl border border-[rgba(220,228,238,0.09)] bg-[#131316] p-4"
                >
                  <span
                    className={cn(
                      "inline-flex rounded-md border px-2.5 py-0.5 font-mono text-xs font-medium",
                      layerToneClasses[item.tone]
                    )}
                  >
                    {item.mode}
                  </span>
                  <p className="mt-3 rounded-lg border border-[rgba(220,228,238,0.09)] bg-[#050506] px-3 py-2 font-mono text-xs text-[#F2F4F8]">
                    {item.formula}
                  </p>
                  <p className="mt-2.5 text-xs leading-relaxed text-[#A4ACB8]">
                    {item.precisionNote}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-4 rounded-xl border border-[rgba(220,228,238,0.09)] bg-[#131316] p-4">
              <div className="flex items-center gap-2 font-mono text-xs text-[#F2F4F8]">
                <FileText className="h-3.5 w-3.5 shrink-0 text-[#DCE4EE]" aria-hidden="true" />
                <span>Standard A4 Document Layout Zones (Concept)</span>
              </div>
              <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {caseStudy.calculationBlueprint.a4Zones.map((zone) => (
                  <div
                    key={zone.zone}
                    className="rounded-lg border border-[rgba(220,228,238,0.09)] bg-[#0C0C0E] p-3"
                  >
                    <p className="font-mono text-[11px] font-medium text-[#DCE4EE]">
                      {zone.zone}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#A4ACB8]">
                      {zone.content}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : null}

        {caseStudy.simulationBlueprint ? (
          <div className="mt-6 rounded-2xl border border-[rgba(220,228,238,0.09)] bg-[#0C0C0E] p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 font-mono text-xs text-[#DCE4EE]">
                <Activity className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{caseStudy.simulationBlueprint.title}</span>
              </div>
              <span className="font-mono text-[11px] text-[#8E9BAE]">
                CONCEPT ARCHITECTURE
              </span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-[#A4ACB8]">
              {caseStudy.simulationBlueprint.subtitle}
            </p>
            <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-3">
              {caseStudy.simulationBlueprint.streams.map((stream) => (
                <div
                  key={stream.id}
                  className="flex flex-col justify-between rounded-xl border border-[rgba(220,228,238,0.09)] bg-[#131316] p-4"
                >
                  <div>
                    <span
                      className={cn(
                        "inline-flex rounded-md border px-2.5 py-0.5 font-mono text-[11px] font-medium",
                        layerToneClasses[stream.tone]
                      )}
                    >
                      {stream.stateLabel}
                    </span>
                    <p className="mt-2.5 font-display text-base font-medium text-[#F2F4F8]">
                      {stream.label}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#A4ACB8]">
                      {stream.description}
                    </p>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-1.5 border-t border-[rgba(220,228,238,0.09)] pt-3">
                    {stream.inputsOutputs.map((tag) => (
                      <span
                        key={tag}
                        className="rounded border border-[rgba(220,228,238,0.09)] bg-[#050506] px-2 py-0.5 font-mono text-[11px] text-[#F2F4F8]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : null}
      </section>

      <section
        id="technology-stack"
        data-reveal-block
        className="scroll-mt-24 border-t border-[rgba(220,228,238,0.09)] pt-14"
      >
        <div className="mb-5 flex items-center gap-3 font-mono text-xs text-[#8E9BAE]">
          <span className="text-[#DCE4EE]">04</span>
          <span aria-hidden="true" className="h-px w-6 bg-[rgba(220,228,238,0.18)]" />
          <span>TECHNOLOGY STACK</span>
        </div>
        <h2 className="font-display text-2xl font-semibold text-[#F2F4F8]">
          Stack Selection &amp; Responsibilities
        </h2>
        <div className="mt-6 divide-y divide-[rgba(220,228,238,0.09)] rounded-2xl border border-[rgba(220,228,238,0.12)] bg-[#131316]">
          {caseStudy.technologyStack.map((tech) => (
            <div
              key={tech.name}
              className="grid grid-cols-1 gap-3 p-5 sm:grid-cols-12 sm:items-start sm:gap-6"
            >
              <div className="sm:col-span-4">
                <p className="font-mono text-sm font-semibold text-[#F2F4F8]">
                  {tech.name}
                </p>
                <p className="mt-1 font-mono text-xs text-[#DCE4EE]">
                  {tech.category}
                </p>
              </div>
              <p className="text-sm leading-relaxed text-[#A4ACB8] sm:col-span-8">
                {tech.role}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section
        id="implementation"
        data-reveal-block
        className="scroll-mt-24 border-t border-[rgba(220,228,238,0.09)] pt-14"
      >
        <div className="mb-5 flex items-center gap-3 font-mono text-xs text-[#8E9BAE]">
          <span className="text-[#DCE4EE]">05</span>
          <span aria-hidden="true" className="h-px w-6 bg-[rgba(220,228,238,0.18)]" />
          <span>CORE IMPLEMENTATION</span>
        </div>
        <h2 className="font-display text-2xl font-semibold text-[#F2F4F8]">
          {caseStudy.coreImplementation.heading}
        </h2>
        {isUtility ? (
          <div className="mt-6 divide-y divide-[rgba(220,228,238,0.09)] rounded-2xl border border-[rgba(220,228,238,0.12)] bg-[#131316]">
            {caseStudy.coreImplementation.areas.map((area, index) => (
              <article
                key={area.id}
                className="grid grid-cols-1 gap-4 p-5 sm:p-6 lg:grid-cols-12 lg:gap-8"
              >
                <div className="lg:col-span-5">
                  <span className="font-mono text-xs text-[#DCE4EE]">
                    {String(index + 1).padStart(2, "0")} · MODULE
                  </span>
                  <h3 className="mt-1.5 font-display text-lg font-semibold text-[#F2F4F8]">
                    {area.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#A4ACB8]">
                    {area.summary}
                  </p>
                </div>
                <ul className="space-y-2.5 text-sm text-[#A4ACB8] lg:col-span-7">
                  {area.details.map((detail) => (
                    <li key={detail} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#34D399]"
                      />
                      <span className="leading-relaxed">{detail}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        ) : (
          <div
            className={cn(
              "mt-6 gap-5",
              isLogistics || isAnalytical ? "grid grid-cols-1 md:grid-cols-2" : "space-y-5"
            )}
          >
            {caseStudy.coreImplementation.areas.map((area) => (
              <article
                key={area.id}
                className="flex flex-col rounded-2xl border border-[rgba(220,228,238,0.12)] bg-[#131316] p-5 sm:p-6"
              >
                {area.stateBadge ? (
                  <span
                    className={cn(
                      "mb-3 w-fit rounded-md border px-2.5 py-0.5 font-mono text-[11px] font-medium",
                      layerToneClasses[area.stateBadge.tone]
                    )}
                  >
                    {area.stateBadge.label}
                  </span>
                ) : null}
                <h3 className="font-display text-lg font-semibold text-[#F2F4F8]">
                  {area.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#A4ACB8] sm:text-base">
                  {area.summary}
                </p>
                <ul className="mt-4 space-y-2 border-t border-[rgba(220,228,238,0.09)] pt-4 text-sm text-[#A4ACB8]">
                  {area.details.map((detail) => (
                    <li key={detail} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#DCE4EE]"
                      />
                      <span className="leading-relaxed">{detail}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        )}
      </section>

      <section
        id="decisions"
        data-reveal-block
        className="scroll-mt-24 border-t border-[rgba(220,228,238,0.09)] pt-14"
      >
        <div className="mb-5 flex items-center gap-3 font-mono text-xs text-[#8E9BAE]">
          <span className="text-[#DCE4EE]">06</span>
          <span aria-hidden="true" className="h-px w-6 bg-[rgba(220,228,238,0.18)]" />
          <span>CHALLENGES &amp; DECISIONS</span>
        </div>
        <h2 className="font-display text-2xl font-semibold text-[#F2F4F8]">
          {caseStudy.challengesAndDecisions.heading}
        </h2>
        <div className="mt-6 space-y-4">
          {caseStudy.challengesAndDecisions.items.map((entry) => (
            <div
              key={entry.challenge}
              className="rounded-2xl border border-[rgba(220,228,238,0.12)] bg-[#131316] p-5 sm:p-6"
            >
              <p className="font-mono text-xs text-[#FBBF24]">CHALLENGE</p>
              <p className="mt-1.5 font-display text-base font-medium text-[#F2F4F8]">
                {entry.challenge}
              </p>

              <div className="mt-4 grid grid-cols-1 gap-4 border-t border-[rgba(220,228,238,0.09)] pt-4 sm:grid-cols-2">
                <div>
                  <p className="font-mono text-xs text-[#DCE4EE]">DECISION</p>
                  <p className="mt-1 text-sm leading-relaxed text-[#A4ACB8]">
                    {entry.decision}
                  </p>
                </div>
                <div>
                  <p className="font-mono text-xs text-[#34D399]">RATIONALE</p>
                  <p className="mt-1 text-sm leading-relaxed text-[#A4ACB8]">
                    {entry.rationale}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {maturity ? (
        <section
          id="maturity"
          data-reveal-block
          className="scroll-mt-24 border-t border-[rgba(220,228,238,0.09)] pt-14"
        >
          <div className="mb-5 flex items-center gap-3 font-mono text-xs text-[#8E9BAE]">
            <span className="text-[#DCE4EE]">07</span>
            <span aria-hidden="true" className="h-px w-6 bg-[rgba(220,228,238,0.18)]" />
            <span>{maturity.eyebrow}</span>
          </div>
          <h2 className="font-display text-2xl font-semibold text-[#F2F4F8]">
            {maturity.heading}
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-2">
            <div
              className={cn(
                "rounded-2xl border bg-[#131316] p-5 sm:p-6",
                isAnalytical ? "border-[#C8D3E0]/30" : "border-[#34D399]/25"
              )}
            >
              <div
                className={cn(
                  "flex items-center gap-2 font-mono text-xs font-medium",
                  isAnalytical ? "text-[#C8D3E0]" : "text-[#34D399]"
                )}
              >
                <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{maturity.implementedTitle}</span>
              </div>
              <ul className="mt-4 space-y-2.5 text-sm text-[#A4ACB8]">
                {maturity.implemented.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className={cn(
                        "mt-2 h-1.5 w-1.5 shrink-0 rounded-full",
                        isAnalytical ? "bg-[#C8D3E0]" : "bg-[#34D399]"
                      )}
                    />
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div
              className={cn(
                "rounded-2xl border bg-[#0C0C0E] p-5 sm:p-6",
                maturity.futureTone === "amber"
                  ? "border-[#FBBF24]/30"
                  : "border-[rgba(220,228,238,0.12)]"
              )}
            >
              <div
                className={cn(
                  "flex items-center gap-2 font-mono text-xs font-medium",
                  maturity.futureTone === "amber"
                    ? "text-[#FBBF24]"
                    : "text-[#DCE4EE]"
                )}
              >
                <Compass className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{maturity.futureTitle}</span>
              </div>
              <ul className="mt-4 space-y-2.5 text-sm text-[#A4ACB8]">
                {maturity.futureImprovements.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className={cn(
                        "mt-2 h-1.5 w-1.5 shrink-0 rounded-full",
                        maturity.futureTone === "amber"
                          ? "bg-[#FBBF24]"
                          : "bg-[#DCE4EE]"
                      )}
                    />
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      ) : null}

      <section
        id="visuals"
        data-reveal-block
        className="scroll-mt-24 border-t border-[rgba(220,228,238,0.09)] pt-14"
      >
        <div className="mb-5 flex items-center gap-3 font-mono text-xs text-[#8E9BAE]">
          <span className="text-[#DCE4EE]">{visualsNum}</span>
          <span aria-hidden="true" className="h-px w-6 bg-[rgba(220,228,238,0.18)]" />
          <span>
            {project.screenshots && project.screenshots.length > 0
              ? "APPLICATION SCREENSHOTS"
              : "CONCEPT VISUALS & SCREENSHOTS"}
          </span>
        </div>
        <h2 className="font-display text-2xl font-semibold text-[#F2F4F8]">
          {project.screenshots && project.screenshots.length > 0
            ? "Captured Terminal & Simulation Interfaces"
            : "System Topology & Visual Documentation"}
        </h2>
        <p className="mt-3 max-w-[68ch] text-sm leading-relaxed text-[#A4ACB8] sm:text-base">
          {caseStudy.visualsNote}
        </p>

        {project.screenshots && project.screenshots.length > 0 ? (
          <div className="mt-6 space-y-6">
            {project.screenshots.map((shot) => {
              const isMobileShot = shot.width < 600;
              return (
                <figure
                  key={shot.src}
                  className="card-hover-zoom overflow-hidden rounded-2xl border border-[rgba(220,228,238,0.12)] bg-[#0C0C0E]"
                >
                  <div
                    className={
                      isMobileShot
                        ? "flex justify-center bg-[#050506] p-6"
                        : "bg-[#050506]"
                    }
                  >
                    <img
                      src={shot.src}
                      alt={shot.alt}
                      width={shot.width}
                      height={shot.height}
                      loading="lazy"
                      decoding="async"
                      className={
                        isMobileShot
                          ? "h-auto w-full max-w-[360px] rounded-xl border border-[rgba(220,228,238,0.12)] object-contain"
                          : "h-auto w-full object-cover"
                      }
                    />
                  </div>
                  {shot.caption ? (
                    <figcaption className="border-t border-[rgba(220,228,238,0.09)] bg-[#131316] px-4 py-3 font-mono text-xs leading-relaxed text-[#8E9BAE] sm:px-5">
                      {shot.caption}
                    </figcaption>
                  ) : null}
                </figure>
              );
            })}
          </div>
        ) : (
          <div className="mt-6">
            <ConceptVisualFrame
              projectName={project.name}
              projectNumber={project.projectNumber}
              screenshot={project.screenshot}
              conceptVisual={project.conceptVisual}
              layout={isLogistics || isUtility || isAnalytical ? "horizontal" : "vertical"}
              variant="detailed"
            />
          </div>
        )}

        <div className="mt-6 rounded-2xl border border-[rgba(220,228,238,0.09)] bg-[#0C0C0E] p-5 architectural-grid-bg sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-[#8E9BAE]">
            <span className="inline-flex items-center gap-2">
              <Layers className="h-3.5 w-3.5 shrink-0 text-[#DCE4EE]" aria-hidden="true" />
              <span>{caseStudy.workflowSchematic.label}</span>
            </span>
            <span className="shrink-0 whitespace-nowrap">
              {caseStudy.workflowSchematic.tag}
            </span>
          </div>
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-4">
            {caseStudy.workflowSchematic.stages.map((stage) => (
              <div
                key={stage.step}
                className="rounded-xl border border-[rgba(220,228,238,0.09)] bg-[#131316] p-4"
              >
                <span className="font-mono text-xs text-[#DCE4EE]">{stage.step}</span>
                <p className="mt-1 font-display text-sm font-medium text-[#F2F4F8]">
                  {stage.title}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#A4ACB8]">
                  {stage.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="links"
        data-reveal-block
        className="scroll-mt-24 border-t border-[rgba(220,228,238,0.09)] pt-14"
      >
        <div className="mb-5 flex items-center gap-3 font-mono text-xs text-[#8E9BAE]">
          <span className="text-[#DCE4EE]">{linksNum}</span>
          <span aria-hidden="true" className="h-px w-6 bg-[rgba(220,228,238,0.18)]" />
          <span>TECHNOLOGIES &amp; LINKS</span>
        </div>
        <h2 className="font-display text-2xl font-semibold text-[#F2F4F8]">
          Stack Summary &amp; Source Availability
        </h2>
        <div className="mt-5 flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <TechTag key={tech} label={tech} />
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[rgba(220,228,238,0.12)] bg-[#131316] p-5">
          <div className="flex flex-wrap items-center gap-3">
            <FolderGit2 className="h-5 w-5 shrink-0 text-[#DCE4EE]" aria-hidden="true" />
            {project.links.repositoryUrl ? (
              <div className="flex flex-wrap items-center gap-3">
                {project.slug === "aats" ? (
                  <span className="rounded-md border border-[rgba(220,228,238,0.14)] bg-[#0C0C0E] px-2.5 py-1 font-mono text-xs text-[#8E9BAE]">
                    {project.links.repositoryStatusNote}
                  </span>
                ) : null}
                <a
                  href={project.links.repositoryUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="font-mono text-sm text-[#F2F4F8] underline decoration-[#DCE4EE]/50 underline-offset-4 hover:text-[#DCE4EE]"
                >
                  {project.slug === "aats"
                    ? "View Architecture & Case Study Repo ↗"
                    : project.links.repositoryUrl}
                </a>
              </div>
            ) : (
              <p className="font-mono text-xs text-[#A4ACB8] sm:text-sm">
                {project.links.repositoryStatusNote}
              </p>
            )}
          </div>
          {project.links.liveDemoUrl || project.links.apiHealthUrl ? (
            <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
              {project.links.liveDemoUrl ? (
                <a
                  href={project.links.liveDemoUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="underline decoration-[rgba(220,228,238,0.35)] underline-offset-4 text-[#DCE4EE] hover:text-[#EFF4FA]"
                >
                  {project.links.liveDemoStatusNote ?? "Live Demo"} ↗
                </a>
              ) : null}
              {project.links.apiHealthUrl ? (
                <a
                  href={project.links.apiHealthUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="underline decoration-[rgba(220,228,238,0.25)] underline-offset-4 text-[#8E9BAE] hover:text-[#DCE4EE]"
                >
                  API Health ↗
                </a>
              ) : null}
            </div>
          ) : null}
          {project.slug === "aats" && project.links.repositoryUrl ? (
            <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-[#8E9BAE]">
              <a
                href={`${project.links.repositoryUrl}/blob/main/docs/architecture.md`}
                target="_blank"
                rel="noreferrer noopener"
                className="underline decoration-[rgba(220,228,238,0.25)] underline-offset-4 hover:text-[#DCE4EE]"
              >
                architecture.md
              </a>
              <a
                href={`${project.links.repositoryUrl}/blob/main/docs/engineering-decisions.md`}
                target="_blank"
                rel="noreferrer noopener"
                className="underline decoration-[rgba(220,228,238,0.25)] underline-offset-4 hover:text-[#DCE4EE]"
              >
                engineering-decisions.md
              </a>
            </div>
          ) : null}
        </div>
      </section>
    </div>
  );
}
