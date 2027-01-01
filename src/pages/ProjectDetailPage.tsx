import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Clock, FileText, FolderGit2, Lock } from "lucide-react";
import { Link, useParams } from "react-router";
import { ScrollTrigger, useGSAP } from "../animations/gsap-config";
import {
  refreshScrollTriggersOnFonts,
  setupSectionScrollAnimations,
} from "../animations/scroll-animations";
import { useSmoothHashLinks } from "../animations/smooth-scroll";
import { getProjectBySlug, projects } from "../data/projects";
import { profileData } from "../data/profile";
import { applyDocumentMeta } from "../lib/seo";
import { SkipLink } from "../components/layout/SkipLink";
import { Navbar } from "../components/layout/Navbar";
import { Footer } from "../components/layout/Footer";
import { Container } from "../components/layout/Container";
import { StatusBadge } from "../components/shared/StatusBadge";
import { CaseStudyRenderer } from "../components/case-study/CaseStudyRenderer";
import { StickyTOC, type TocSectionItem } from "../components/case-study/StickyTOC";

export function ProjectDetailPage() {
  const { slug = "" } = useParams();
  const project = getProjectBySlug(slug);
  const pageRef = useRef<HTMLDivElement>(null);
  const mainRef = useRef<HTMLElement>(null);

  const tocItems = useMemo<TocSectionItem[]>(() => {
    if (!project?.caseStudy) return [];
    const list: TocSectionItem[] = [
      { id: "overview", number: "01", label: "Overview" },
      { id: "objectives", number: "02", label: "Objectives" },
      { id: "architecture", number: "03", label: "Architecture" },
      { id: "technology-stack", number: "04", label: "Technology Stack" },
      { id: "implementation", number: "05", label: "Core Implementation" },
      { id: "decisions", number: "06", label: "Challenges & Decisions" },
    ];
    const hasRealScreenshots = Boolean(
      project.screenshot || (project.screenshots && project.screenshots.length > 0)
    );
    const visualsTocLabel = hasRealScreenshots
      ? "Terminal Screenshots"
      : "Concept Visuals";

    if (project.caseStudy.scopeMaturity) {
      list.push({
        id: "maturity",
        number: "07",
        label: project.caseStudy.scopeMaturity.tocLabel,
      });
      list.push({ id: "visuals", number: "08", label: visualsTocLabel });
      list.push({ id: "links", number: "09", label: "Stack & Links" });
    } else {
      list.push({ id: "visuals", number: "07", label: visualsTocLabel });
      list.push({ id: "links", number: "08", label: "Stack & Links" });
    }
    return list;
  }, [project]);

  const [activeSelection, setActiveSelection] = useState<{
    slug: string;
    sectionId: string;
  }>({ slug, sectionId: "overview" });

  const activeSectionId =
    activeSelection.slug === slug ? activeSelection.sectionId : "overview";

  useSmoothHashLinks();

  useEffect(() => {
    window.scrollTo(0, 0);
    mainRef.current?.focus({ preventScroll: true });
    ScrollTrigger.refresh();
  }, [slug]);

  useEffect(() => {
    if (tocItems.length === 0) return;

    const elements = tocItems
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              Math.abs(a.boundingClientRect.top) -
              Math.abs(b.boundingClientRect.top)
          );
        const top = visible[0];
        if (top?.target.id) {
          setActiveSelection({ slug, sectionId: top.target.id });
        }
      },
      { rootMargin: "-20% 0px -55% 0px", threshold: [0, 0.25] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [slug, tocItems]);

  useGSAP(
    () => {
      if (!pageRef.current) return;
      return setupSectionScrollAnimations(pageRef.current);
    },
    { scope: pageRef, dependencies: [slug], revertOnUpdate: true }
  );

  useEffect(() => {
    return refreshScrollTriggersOnFonts();
  }, [slug]);

  const pageTitle = project
    ? `${project.name} Case Study — ${profileData.name}`
    : `Project Not Found — ${profileData.name}`;
  const pageDescription = project
    ? project.shortDescription
    : "No portfolio project matches that identifier. Return to Shanaka Dilsara's portfolio.";

  useEffect(() => {
    applyDocumentMeta(
      pageTitle,
      pageDescription,
      project ? undefined : { robots: "noindex" }
    );
  }, [pageTitle, pageDescription, project]);

  return (
    <div ref={pageRef} className="relative z-10 min-h-screen text-[#F2F4F8]">
      <SkipLink />
      <Navbar />

      <main id="main-content" ref={mainRef} tabIndex={-1} className="outline-none">
        {!project ? (
          <Container className="py-24">
            <div className="mx-auto max-w-2xl rounded-2xl border border-[rgba(220,228,238,0.12)] bg-[#131316] p-8">
              <p className="font-mono text-xs text-[#DCE4EE]">404 // PROJECT NOT FOUND</p>
              <h1 className="mt-3 font-display text-3xl font-bold text-[#F2F4F8]">
                Case study route unavailable
              </h1>
              <p className="mt-3 text-base text-[#A4ACB8]">
                No portfolio project matches that identifier. Return to the homepage or
                view the completed AATS case study.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  to="/#projects"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#DCE4EE] px-5 py-2.5 text-sm font-semibold text-[#050506] transition-colors hover:bg-[#EFF4FA]"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Back to Projects</span>
                </Link>
                <Link
                  to="/projects/aats"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[rgba(220,228,238,0.18)] bg-[#0C0C0E] px-5 py-2.5 text-sm font-medium text-[#F2F4F8] hover:border-[#DCE4EE]/50"
                >
                  <span>View AATS Case Study</span>
                  <ArrowRight className="h-4 w-4 text-[#DCE4EE]" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </Container>
        ) : !project.caseStudy ? (
          <Container className="py-24">
            <div className="mx-auto max-w-2xl rounded-2xl border border-[rgba(220,228,238,0.12)] bg-[#131316] p-8">
              <p className="font-mono text-xs text-[#DCE4EE]">
                {project.projectNumber} / {project.category}
              </p>
              <h1 className="mt-3 font-display text-3xl font-bold text-[#F2F4F8]">
                {project.name} Case Study
              </h1>
              <p className="mt-3 text-base text-[#A4ACB8]">
                Detailed documentation for this case study is currently unavailable.
                Return to Selected Projects or browse the AATS architecture study.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  to="/#projects"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#DCE4EE] px-5 py-2.5 text-sm font-semibold text-[#050506] transition-colors hover:bg-[#EFF4FA]"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Back to Projects</span>
                </Link>
                <Link
                  to="/projects/aats"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[rgba(220,228,238,0.18)] bg-[#0C0C0E] px-5 py-2.5 text-sm font-medium text-[#F2F4F8] hover:border-[#DCE4EE]/50"
                >
                  <span>Read AATS Case Study</span>
                  <ArrowRight className="h-4 w-4 text-[#DCE4EE]" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </Container>
        ) : (
          <>
            <section className="border-b border-[rgba(220,228,238,0.09)] hero-atmosphere py-12 sm:py-16 lg:py-20">
              <Container>
                <Link
                  to="/#projects"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg font-mono text-xs text-[#A4ACB8] transition-colors hover:text-[#F2F4F8]"
                >
                  <ArrowLeft className="h-4 w-4 text-[#DCE4EE]" aria-hidden="true" />
                  <span>Back to Selected Projects</span>
                </Link>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                  <p className="font-mono text-xs text-[#8E9BAE] sm:text-sm">
                    <span className="font-semibold text-[#DCE4EE]">
                      {project.projectNumber}
                    </span>
                    {" / "}
                    <span>{project.category}</span>
                  </p>

                  <div className="flex flex-wrap items-center gap-2">
                    {project.slug === "tradex" ? (
                      <span className="inline-flex items-start gap-2 rounded-md border border-[#FBBF24]/35 bg-[#FBBF24]/12 px-2.5 py-1 font-mono text-xs font-medium text-[#FBBF24]">
                        <span
                          aria-hidden="true"
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FBBF24]"
                        />
                        <span>{project.status.summaryLabel}</span>
                      </span>
                    ) : null}
                    {project.status.badges.map((badge) => (
                      <StatusBadge key={badge.key} badge={badge} />
                    ))}
                  </div>
                </div>

                <h1
                  key={project.slug}
                  data-decode-immediate
                  className="mt-5 font-display text-[clamp(2.25rem,4.5vw,3.75rem)] font-bold leading-[1.06] tracking-[-0.025em] text-[#F2F4F8]"
                >
                  {project.name}
                </h1>

                <p className="mt-4 max-w-[65ch] text-base leading-relaxed text-[#A4ACB8] sm:text-xl">
                  {project.shortDescription}
                </p>

                {(project.slug === "aats" && project.links.repositoryUrl) ||
                project.links.liveDemoUrl ? (
                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    {project.slug === "aats" && project.links.repositoryUrl ? (
                      <>
                        <span className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[rgba(220,228,238,0.14)] bg-[#0C0C0E] px-3.5 py-2 font-mono text-xs text-[#8E9BAE]">
                          <Lock className="h-3.5 w-3.5 text-[#DCE4EE]" aria-hidden="true" />
                          <span>{project.links.repositoryStatusNote}</span>
                        </span>
                        <a
                          href={project.links.repositoryUrl}
                          target="_blank"
                          rel="noreferrer noopener"
                          data-cursor="magnetic"
                          className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#DCE4EE] px-4 py-2 text-xs font-semibold text-[#050506] transition-colors hover:bg-[#EFF4FA]"
                        >
                          <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>View Architecture &amp; Case Study Repo</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                        <a
                          href={`${project.links.repositoryUrl}/blob/main/docs/architecture.md`}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[rgba(220,228,238,0.14)] bg-[#131316] px-3.5 py-2 font-mono text-xs text-[#A4ACB8] transition-colors hover:border-[#DCE4EE]/40 hover:text-[#F2F4F8]"
                        >
                          <FileText className="h-3.5 w-3.5 text-[#DCE4EE]" aria-hidden="true" />
                          <span>architecture.md</span>
                        </a>
                        <a
                          href={`${project.links.repositoryUrl}/blob/main/docs/engineering-decisions.md`}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[rgba(220,228,238,0.14)] bg-[#131316] px-3.5 py-2 font-mono text-xs text-[#A4ACB8] transition-colors hover:border-[#DCE4EE]/40 hover:text-[#F2F4F8]"
                        >
                          <FileText className="h-3.5 w-3.5 text-[#DCE4EE]" aria-hidden="true" />
                          <span>engineering-decisions.md</span>
                        </a>
                      </>
                    ) : null}
                    {project.links.liveDemoUrl ? (
                      <a
                        href={project.links.liveDemoUrl}
                        target="_blank"
                        rel="noreferrer noopener"
                        data-cursor="magnetic"
                        className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#DCE4EE] px-4 py-2 text-xs font-semibold text-[#050506] transition-colors hover:bg-[#EFF4FA]"
                      >
                        <span>{project.links.liveDemoStatusNote ?? "Live Demo"}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : null}
                    {project.links.apiHealthUrl ? (
                      <a
                        href={project.links.apiHealthUrl}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[rgba(220,228,238,0.16)] bg-[#131316] px-3.5 py-2 font-mono text-xs text-[#DCE4EE] transition-colors hover:border-[#DCE4EE]/40 hover:bg-[#1A1A1F]"
                      >
                        <span>API Health</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : null}
                    {project.slug !== "aats" && project.links.repositoryUrl ? (
                      <a
                        href={project.links.repositoryUrl}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[rgba(220,228,238,0.16)] bg-[#131316] px-3.5 py-2 font-mono text-xs text-[#A4ACB8] transition-colors hover:border-[#DCE4EE]/40 hover:text-[#F2F4F8]"
                      >
                        <FolderGit2 className="h-3.5 w-3.5 text-[#DCE4EE]" aria-hidden="true" />
                        <span>Repository</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : null}
                  </div>
                ) : null}
              </Container>
            </section>

            <section className="py-12 sm:py-16 lg:py-20">
              <Container>
                <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
                  <div className="lg:col-span-3">
                    <StickyTOC
                      items={tocItems}
                      activeSectionId={activeSectionId}
                    />
                  </div>

                  <div className="lg:col-span-9">
                    <CaseStudyRenderer
                      project={project}
                      caseStudy={project.caseStudy}
                    />
                  </div>
                </div>
              </Container>
            </section>

            <section
              aria-label="Project navigation"
              className="border-t border-[rgba(220,228,238,0.09)] bg-[#0C0C0E]/60 py-14"
            >
              <Container>
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="font-mono text-xs text-[#8E9BAE]">
                      PORTFOLIO PROJECTS (01 — 05)
                    </p>
                    <h2 className="mt-1 font-display text-xl font-semibold text-[#F2F4F8]">
                      Explore Other Projects
                    </h2>
                  </div>
                  <Link
                    to="/#projects"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[rgba(220,228,238,0.16)] bg-[#131316] px-4 py-2 text-sm font-medium text-[#F2F4F8] transition-colors hover:border-[#DCE4EE]/50"
                  >
                    <ArrowLeft className="h-4 w-4 text-[#DCE4EE]" aria-hidden="true" />
                    <span>All Selected Projects</span>
                  </Link>
                </div>

                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
                  {projects.map((item) => {
                    const isCurrent = item.slug === project.slug;
                    if (isCurrent) {
                      return (
                        <div
                          key={item.slug}
                          aria-current="page"
                          className="rounded-xl border border-[#DCE4EE]/50 bg-[#1A1A1F] p-4"
                        >
                          <p className="font-mono text-xs text-[#DCE4EE]">
                            {item.projectNumber} · Current
                          </p>
                          <p className="mt-1 font-display text-base font-semibold text-[#F2F4F8]">
                            {item.name}
                          </p>
                          {item.slug === "tradex" ? (
                            <p className="mt-1 font-mono text-[11px] text-[#FBBF24]">
                              {item.status.summaryLabel}
                            </p>
                          ) : null}
                        </div>
                      );
                    }

                    if (item.links.caseStudyReady) {
                      return (
                        <Link
                          key={item.slug}
                          to={`/projects/${item.slug}`}
                          className="surface-glow card-hover-zoom group rounded-xl border border-[rgba(220,228,238,0.12)] bg-[#131316] p-4"
                        >
                          <div className="flex items-center justify-between gap-2 font-mono text-xs text-[#DCE4EE]">
                            <span>{item.projectNumber}</span>
                            <span className="inline-flex items-center gap-1 transition-transform group-hover:translate-x-0.5">
                              <span>Read</span>
                              <ArrowRight className="h-3 w-3" aria-hidden="true" />
                            </span>
                          </div>
                          <p className="mt-1 font-display text-base font-semibold text-[#F2F4F8]">
                            {item.name}
                          </p>
                          {item.slug === "tradex" ? (
                            <p className="mt-1 font-mono text-[11px] text-[#FBBF24]">
                              {item.status.summaryLabel}
                            </p>
                          ) : null}
                        </Link>
                      );
                    }

                    const isWipProject = item.slug === "tradex";

                    return (
                      <div
                        key={item.slug}
                        className="rounded-xl border border-[rgba(220,228,238,0.09)] bg-[#131316]/70 p-4"
                      >
                        <div className="flex items-center justify-between gap-2 font-mono text-xs text-[#8E9BAE]">
                          <span>{item.projectNumber}</span>
                          <span
                            className={
                              isWipProject
                                ? "inline-flex items-center gap-1 text-[#FBBF24]"
                                : "inline-flex items-center gap-1"
                            }
                          >
                            <Clock className="h-3 w-3" aria-hidden="true" />
                            <span>{isWipProject ? "In Progress" : "Next"}</span>
                          </span>
                        </div>
                        <p className="mt-1 font-display text-base font-medium text-[#A4ACB8]">
                          {item.name}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </Container>
            </section>
          </>
        )}
      </main>

      <Footer />
    </div>
  );
}
