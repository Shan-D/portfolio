import { ArrowRight, Clock, FolderGit2, Info } from "lucide-react";
import { Link } from "react-router";
import { projects } from "../data/projects";
import type { Project } from "../types/portfolio";
import { Container } from "../components/layout/Container";
import { SectionHeader } from "../components/shared/SectionHeader";
import { StatusBadge } from "../components/shared/StatusBadge";
import { TechTag } from "../components/shared/TechTag";
import { ConceptVisualFrame } from "../components/shared/ConceptVisualFrame";

function ProjectActionMeta({ project }: { project: Project }) {
  return (
    <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-[rgba(242,244,248,0.08)] pt-5">
      {project.links.caseStudyReady ? (
        <Link
          to={`/projects/${project.slug}`}
          data-cursor="magnetic"
          className="group/link inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#F2F4F8] px-4 py-2.5 text-sm font-semibold text-[#07080C] transition-colors duration-200 hover:bg-[#4F8BFF] hover:text-[#07080C]"
        >
          <span>{project.links.caseStudyStatusNote}</span>
          <ArrowRight
            className="h-4 w-4 transition-transform duration-200 group-hover/link:translate-x-0.5"
            aria-hidden="true"
          />
        </Link>
      ) : (
        <span className="inline-flex min-h-[36px] items-center gap-2 font-mono text-xs text-[#8D97AB]">
          <Clock className="h-3.5 w-3.5 shrink-0 text-[#7AA7FF]" aria-hidden="true" />
          <span>{project.links.caseStudyStatusNote}</span>
        </span>
      )}

      {project.links.repositoryUrl ? (
        <a
          href={project.links.repositoryUrl}
          target="_blank"
          rel="noreferrer noopener"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[rgba(242,244,248,0.16)] bg-[#1C2230] px-4 py-2.5 font-mono text-xs text-[#F2F4F8] transition-colors hover:border-[#4F8BFF]/50"
        >
          <FolderGit2 className="h-3.5 w-3.5 text-[#7AA7FF]" aria-hidden="true" />
          <span>View Repository</span>
        </a>
      ) : (
        <span className="inline-flex items-center gap-2 font-mono text-xs text-[#8D97AB]">
          <FolderGit2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>{project.links.repositoryStatusNote}</span>
        </span>
      )}
    </div>
  );
}

function ProjectCategoryHeader({ project }: { project: Project }) {
  return (
    <p className="font-mono text-xs leading-relaxed text-[#8D97AB]">
      <span className="text-sm font-semibold text-[#7AA7FF]">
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
      className="surface-glow group rounded-2xl border border-[rgba(242,244,248,0.12)] bg-[#151924] p-5 transition-[transform,border-color,box-shadow] duration-300 ease-[cubic-bezier(0.2,0,0,1)] hover:-translate-y-0.5 hover:border-[#4F8BFF]/40 hover:shadow-[0_16px_40px_-16px_rgba(79,139,255,0.16)] sm:p-8 lg:p-10"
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

          <h3 className="mt-4 font-display text-2xl font-semibold tracking-tight text-[#F2F4F8] sm:text-3xl">
            {project.name}
          </h3>

          <p className="mt-3 max-w-[60ch] text-base leading-relaxed text-[#A0A8B8]">
            {project.shortDescription}
          </p>

          <ul className="mt-5 space-y-2 text-sm text-[#A0A8B8]">
            {project.keyContributions.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span
                  aria-hidden="true"
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#4F8BFF]"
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
      className="surface-glow group flex flex-col rounded-2xl border border-[rgba(242,244,248,0.12)] bg-[#151924] p-5 transition-[transform,border-color,box-shadow] duration-300 ease-[cubic-bezier(0.2,0,0,1)] hover:-translate-y-0.5 hover:border-[#4F8BFF]/40 hover:shadow-[0_16px_40px_-16px_rgba(79,139,255,0.16)] sm:p-8"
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

      <h3 className="mt-4 font-display text-2xl font-semibold tracking-tight text-[#F2F4F8]">
        {project.name}
      </h3>

      <p className="mt-2.5 text-sm leading-relaxed text-[#A0A8B8] sm:text-base">
        {project.shortDescription}
      </p>

      <ul className="mt-4 space-y-2 text-sm text-[#A0A8B8]">
        {project.keyContributions.map((item) => (
          <li key={item} className="flex items-start gap-2.5">
            <span
              aria-hidden="true"
              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#4F8BFF]"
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
          variant="preview"
        />
      </div>

      {project.disclaimer ? (
        <p className="mt-4 flex items-start gap-2 rounded-lg border border-[rgba(242,244,248,0.08)] bg-[#0E1118]/80 p-3 text-xs leading-relaxed text-[#8D97AB]">
          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#8D97AB]" aria-hidden="true" />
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

function UtilitySpotlightCard({ project }: { project: Project }) {
  return (
    <article
      id={`project-${project.slug}`}
      data-reveal-block
      className="surface-glow group rounded-2xl border border-[rgba(242,244,248,0.12)] bg-[#151924] p-5 transition-[transform,border-color,box-shadow] duration-300 ease-[cubic-bezier(0.2,0,0,1)] hover:-translate-y-0.5 hover:border-[#4F8BFF]/40 hover:shadow-[0_16px_40px_-16px_rgba(79,139,255,0.16)] sm:p-8 lg:p-10"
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
          <h3 className="font-display text-2xl font-semibold tracking-tight text-[#F2F4F8] sm:text-3xl">
            {project.name}
          </h3>
          <p className="mt-3 max-w-[62ch] text-base leading-relaxed text-[#A0A8B8]">
            {project.shortDescription}
          </p>
        </div>

        <div className="lg:col-span-5">
          <ul className="space-y-2 text-sm text-[#A0A8B8]">
            {project.keyContributions.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span
                  aria-hidden="true"
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#4F8BFF]"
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
          variant="preview"
        />
      </div>

      {project.disclaimer ? (
        <p className="mt-4 flex items-start gap-2 rounded-lg border border-[rgba(242,244,248,0.08)] bg-[#0E1118]/80 p-3 text-xs leading-relaxed text-[#8D97AB]">
          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#8D97AB]" aria-hidden="true" />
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

  return (
    <section
      id="projects"
      className="border-b border-[rgba(242,244,248,0.08)] py-16 sm:py-24 lg:py-28"
    >
      <Container>
        <SectionHeader
          index="01"
          eyebrow="SELECTED PROJECTS"
          title="Engineered Systems & Applications"
          description="Four practical software projects spanning desktop engineering, full-stack inventory management, financial analytics simulation, and offline progressive web applications."
        />

        <div className="space-y-8">
          {flagship ? <FlagshipProjectCard project={flagship} /> : null}

          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-2">
            {pairLeft ? <CompactEditorialProjectCard project={pairLeft} /> : null}
            {pairRight ? <CompactEditorialProjectCard project={pairRight} /> : null}
          </div>

          {spotlight ? <UtilitySpotlightCard project={spotlight} /> : null}
        </div>
      </Container>
    </section>
  );
}
