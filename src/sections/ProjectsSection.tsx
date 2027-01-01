import { ArrowRight, ArrowUpRight, Clock, FolderGit2, Info } from "lucide-react";
import { Link } from "react-router";
import { projects } from "../data/projects";
import type { Project } from "../types/portfolio";
import { cn } from "../lib/cn";
import { Container } from "../components/layout/Container";
import { SectionHeader } from "../components/shared/SectionHeader";
import { StatusBadge } from "../components/shared/StatusBadge";
import { TechTag } from "../components/shared/TechTag";
import { ConceptVisualFrame } from "../components/shared/ConceptVisualFrame";

function ProjectActionMeta({
  project,
  alignBottom = false,
}: {
  project: Project;
  alignBottom?: boolean;
}) {
  return (
    <div
      className={cn(
        "flex flex-wrap items-center gap-4 border-t border-white/[0.08] pt-5",
        alignBottom ? "mt-auto pt-6" : "mt-6"
      )}
    >
      {project.links.caseStudyReady ? (
        <Link
          to={`/projects/${project.slug}`}
          data-cursor="magnetic"
          className="group/link inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#DCE4EE] px-4 py-2.5 text-sm font-semibold text-[#050506] transition-colors duration-200 hover:bg-[#EFF4FA] hover:text-[#050506]"
        >
          <span>{project.links.caseStudyStatusNote}</span>
          <ArrowRight
            className="h-4 w-4 transition-transform duration-200 group-hover/link:translate-x-0.5"
            aria-hidden="true"
          />
        </Link>
      ) : (
        <span className="inline-flex min-h-[36px] items-center gap-2 font-mono text-xs text-[#8E9BAE]">
          <Clock className="h-3.5 w-3.5 shrink-0 text-[#DCE4EE]" aria-hidden="true" />
          <span>{project.links.caseStudyStatusNote}</span>
        </span>
      )}

      {project.links.liveDemoUrl ? (
        <a
          href={project.links.liveDemoUrl}
          target="_blank"
          rel="noreferrer noopener"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[rgba(220,228,238,0.2)] bg-[#0C0C0E] px-4 py-2.5 font-mono text-xs text-[#DCE4EE] transition-colors hover:border-[#DCE4EE]/50 hover:bg-[#1A1A1F]"
        >
          <span>{project.links.liveDemoStatusNote ?? "Live Demo"}</span>
          <ArrowUpRight className="h-3.5 w-3.5 text-[#DCE4EE]" aria-hidden="true" />
        </a>
      ) : null}

      {project.links.repositoryUrl ? (
        <a
          href={project.links.repositoryUrl}
          target="_blank"
          rel="noreferrer noopener"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[rgba(220,228,238,0.16)] bg-[#1A1A1F] px-4 py-2.5 font-mono text-xs text-[#F2F4F8] transition-colors hover:border-[#DCE4EE]/50"
        >
          <FolderGit2 className="h-3.5 w-3.5 text-[#DCE4EE]" aria-hidden="true" />
          <span>View Repository</span>
        </a>
      ) : (
        <span className="inline-flex items-center gap-2 font-mono text-xs text-[#8E9BAE]">
          <FolderGit2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>{project.links.repositoryStatusNote}</span>
        </span>
      )}
    </div>
  );
}

const domainCategoryLabels: Record<Project["projectNumber"], string> = {
  "01": "Desktop & API",
  "02": "Full-Stack Ledger",
  "03": "Quantitative AI",
  "04": "Offline PWA",
  "05": "Multi-Tenant SaaS",
};

function ProjectDomainPill({ project }: { project: Project }) {
  const label = domainCategoryLabels[project.projectNumber];
  return (
    <span className="inline-flex items-center rounded-full border border-[rgba(220,228,238,0.14)] bg-[#0C0C0E] px-2.5 py-0.5 font-mono text-[11px] font-medium tracking-wide text-[#DCE4EE]">
      {label}
    </span>
  );
}

function ProjectCategoryHeader({ project }: { project: Project }) {
  return (
    <p className="font-mono text-xs leading-relaxed text-[#8E9BAE]">
      <span className="text-sm font-semibold text-[#DCE4EE]">
        {project.projectNumber}
      </span>
      {" / "}
      <span>{project.category}</span>
    </p>
  );
}

function FlagshipProjectCard({ project }: { project: Project }) {
  return (
    <article
      id={`project-${project.slug}`}
      data-reveal-block
      className="surface-glow card-hover-zoom group rounded-2xl border border-white/[0.08] bg-[#131316] p-5 sm:p-8 lg:p-10"
    >
      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <ProjectCategoryHeader project={project} />
            <div className="flex flex-wrap items-center gap-2">
              {project.status.badges.map((badge) => (
                <StatusBadge key={badge.key} badge={badge} />
              ))}
            </div>
          </div>

          <div className="mt-4">
            <ProjectDomainPill project={project} />
          </div>

          <h3 className="mt-2.5 font-display text-2xl font-semibold tracking-tight text-[#F2F4F8] sm:text-3xl">
            {project.name}
          </h3>

          <p className="mt-3 max-w-[60ch] text-base leading-relaxed text-[#A4ACB8]">
            {project.shortDescription}
          </p>

          <ul className="mt-5 space-y-2 text-sm text-[#A4ACB8]">
            {project.keyContributions.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span
                  aria-hidden="true"
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#DCE4EE]"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-5 flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <TechTag key={tech} label={tech} />
            ))}
          </div>

          <ProjectActionMeta project={project} />
        </div>

        <div className="lg:col-span-5">
          <ConceptVisualFrame
            projectName={project.name}
            projectNumber={project.projectNumber}
            screenshot={project.screenshot}
            conceptVisual={project.conceptVisual}
            softenBrightUi={project.slug === "restaurant-os"}
            variant="preview"
          />
        </div>
      </div>
    </article>
  );
}

function CompactEditorialProjectCard({ project }: { project: Project }) {
  const isTradeX = project.slug === "tradex";

  return (
    <article
      id={`project-${project.slug}`}
      data-reveal-block
      className="surface-glow card-hover-zoom group flex h-full flex-col rounded-2xl border border-white/[0.08] bg-[#131316] p-5 sm:p-8"
    >
      <ProjectCategoryHeader project={project} />

      <div className="mt-3.5 flex flex-wrap items-center gap-2">
        {isTradeX ? (
          <span className="inline-flex items-start gap-2 rounded-md border border-[#FBBF24]/35 bg-[#FBBF24]/12 px-2.5 py-1 font-mono text-xs font-medium text-[#FBBF24]">
            <span
              aria-hidden="true"
              className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FBBF24]"
            />
            <span>{project.status.summaryLabel}</span>
          </span>
        ) : (
          project.status.badges.map((badge) => (
            <StatusBadge key={badge.key} badge={badge} />
          ))
        )}
      </div>

      <div className="mt-4">
        <ProjectDomainPill project={project} />
      </div>

      <h3 className="mt-2.5 font-display text-2xl font-semibold tracking-tight text-[#F2F4F8]">
        {project.name}
      </h3>

      <p className="mt-2.5 text-sm leading-relaxed text-[#A4ACB8] sm:text-base">
        {project.shortDescription}
      </p>

      <ul className="mt-4 space-y-2 text-sm text-[#A4ACB8]">
        {project.keyContributions.map((item) => (
          <li key={item} className="flex items-start gap-2.5">
            <span
              aria-hidden="true"
              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#DCE4EE]"
            />
            <span>{item}</span>
          </li>
        ))}
      </ul>

      <div className="mt-5">
        <ConceptVisualFrame
          projectName={project.name}
          projectNumber={project.projectNumber}
          screenshot={project.screenshot}
          conceptVisual={project.conceptVisual}
          softenBrightUi={project.slug === "supply-management-system"}
          variant="preview"
        />
      </div>

      {project.disclaimer ? (
        <p className="mt-4 flex items-start gap-2 rounded-lg border border-white/[0.08] bg-[#0C0C0E]/80 p-3 text-xs leading-relaxed text-[#8E9BAE]">
          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#8E9BAE]" aria-hidden="true" />
          <span>{project.disclaimer}</span>
        </p>
      ) : null}

      <div className="mb-6 mt-5 flex flex-wrap gap-2">
        {project.technologies.map((tech) => (
          <TechTag key={tech} label={tech} />
        ))}
      </div>

      <ProjectActionMeta project={project} alignBottom />
    </article>
  );
}

function UtilitySpotlightCard({ project }: { project: Project }) {
  return (
    <article
      id={`project-${project.slug}`}
      data-reveal-block
      className="surface-glow card-hover-zoom group rounded-2xl border border-white/[0.08] bg-[#131316] p-5 sm:p-8 lg:p-10"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <ProjectCategoryHeader project={project} />
        <div className="flex flex-wrap items-center gap-2">
          {project.status.badges.map((badge) => (
            <StatusBadge key={badge.key} badge={badge} />
          ))}
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <div className="mb-2.5">
            <ProjectDomainPill project={project} />
          </div>
          <h3 className="font-display text-2xl font-semibold tracking-tight text-[#F2F4F8] sm:text-3xl">
            {project.name}
          </h3>
          <p className="mt-3 max-w-[62ch] text-base leading-relaxed text-[#A4ACB8]">
            {project.shortDescription}
          </p>
        </div>

        <div className="lg:col-span-5">
          <ul className="space-y-2 text-sm text-[#A4ACB8]">
            {project.keyContributions.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span
                  aria-hidden="true"
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#DCE4EE]"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-6">
        <ConceptVisualFrame
          projectName={project.name}
          projectNumber={project.projectNumber}
          screenshot={project.screenshot}
          conceptVisual={project.conceptVisual}
          layout="horizontal"
          constrainAspect={project.slug === "vat-fuel-tax-invoice-generator"}
          softenBrightUi={project.slug === "vat-fuel-tax-invoice-generator"}
          variant="preview"
        />
      </div>

      {project.disclaimer ? (
        <p className="mt-4 flex items-start gap-2 rounded-lg border border-[rgba(220,228,238,0.09)] bg-[#0C0C0E]/80 p-3 text-xs leading-relaxed text-[#8E9BAE]">
          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#8E9BAE]" aria-hidden="true" />
          <span>{project.disclaimer}</span>
        </p>
      ) : null}

      <div className="mt-5 flex flex-wrap gap-2">
        {project.technologies.map((tech) => (
          <TechTag key={tech} label={tech} />
        ))}
      </div>

      <ProjectActionMeta project={project} />
    </article>
  );
}

export function ProjectsSection() {
  const flagship = projects[0];
  const pairLeft = projects[1];
  const pairRight = projects[2];
  const spotlight = projects[3];
  const fifth = projects[4];

  return (
    <section
      id="projects"
      className="border-b border-white/[0.08] py-24"
    >
      <Container>
        <SectionHeader
          index="01"
          eyebrow="SELECTED PROJECTS"
          title="Engineered Systems & Applications"
          description="Five practical software projects spanning desktop engineering, full-stack inventory management, financial analytics simulation, offline progressive web applications, and multi-tenant SaaS."
        />

        <div className="space-y-8">
          {flagship ? <FlagshipProjectCard project={flagship} /> : null}

          <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-2">
            {pairLeft ? <CompactEditorialProjectCard project={pairLeft} /> : null}
            {pairRight ? <CompactEditorialProjectCard project={pairRight} /> : null}
          </div>

          {spotlight ? <UtilitySpotlightCard project={spotlight} /> : null}

          {fifth ? <FlagshipProjectCard project={fifth} /> : null}
        </div>
      </Container>
    </section>
  );
}
