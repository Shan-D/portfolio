import { useEffect, useRef } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Cpu,
  GraduationCap,
  Layers,
  Lock,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import { Link } from "react-router";
import { ScrollTrigger, useGSAP } from "../animations/gsap-config";
import {
  refreshScrollTriggersOnFonts,
  setupSectionScrollAnimations,
} from "../animations/scroll-animations";
import { Container } from "../components/layout/Container";
import { Footer } from "../components/layout/Footer";
import { Navbar } from "../components/layout/Navbar";
import { SkipLink } from "../components/layout/SkipLink";
import { SectionHeader } from "../components/shared/SectionHeader";
import { aboutPageData } from "../data/about";
import { profileData } from "../data/profile";
import { applyDocumentMeta } from "../lib/seo";

const philosophyIcons = [Terminal, ShieldCheck, Cpu] as const;
const growthIcons = [Layers, Lock, Cpu] as const;

export function AboutPage() {
  const pageRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!pageRef.current) return;
      return setupSectionScrollAnimations(pageRef.current);
    },
    { scope: pageRef }
  );

  useEffect(() => {
    return refreshScrollTriggersOnFonts();
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
    ScrollTrigger.refresh();
    applyDocumentMeta(
      aboutPageData.seo.title,
      aboutPageData.seo.description,
      { canonicalUrl: aboutPageData.seo.canonicalUrl }
    );
  }, []);

  return (
    <div ref={pageRef} className="relative z-10 min-h-screen text-[#F2F4F8]">
      <SkipLink />
      <Navbar />

      <main id="main-content" tabIndex={-1} className="outline-none">
        {/* 1. Editorial Hero */}
        <section className="border-b border-[rgba(220,228,238,0.09)] py-14 sm:py-20 lg:py-24">
          <Container>
            <div className="mb-8">
              <Link
                to="/"
                className="inline-flex min-h-[44px] items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[#8E9BAE] transition-colors hover:text-[#DCE4EE]"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Back to Homepage</span>
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
              <div className="lg:col-span-7">
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#8E9BAE]">
                  {aboutPageData.hero.eyebrow}
                </p>
                <h1 className="mt-4 font-display text-3xl font-bold leading-[1.1] tracking-[-0.025em] text-[#F2F4F8] sm:text-4xl lg:text-5xl">
                  {aboutPageData.hero.title}
                </h1>

                <div className="mt-6 space-y-4">
                  {aboutPageData.hero.paragraphs.map((paragraph) => (
                    <p
                      key={paragraph}
                      className="max-w-[65ch] text-base leading-relaxed text-[#A4ACB8] sm:text-[17px]"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <Link
                    to="/#contact"
                    data-cursor="magnetic"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#DCE4EE] px-5 py-2.5 text-sm font-semibold text-[#050506] transition-all duration-200 hover:bg-[#EFF4FA]"
                  >
                    <span>Start a Project</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    to="/#projects"
                    data-cursor="magnetic"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[rgba(220,228,238,0.16)] bg-[#131316] px-5 py-2.5 text-sm font-medium text-[#F2F4F8] transition-colors duration-200 hover:border-[rgba(220,228,238,0.3)] hover:bg-[#1A1A1F]"
                  >
                    <span>View Case Studies</span>
                    <ArrowRight className="h-4 w-4 text-[#8E9BAE]" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              <aside className="lg:col-span-5">
                <div className="surface-glow card-hover-zoom rounded-2xl border border-[rgba(220,228,238,0.12)] bg-[#0C0C0E] p-6 sm:p-7">
                  <div className="flex items-center justify-between gap-4 border-b border-[rgba(220,228,238,0.09)] pb-5">
                    <div className="flex items-center gap-3.5">
                      <span
                        aria-hidden="true"
                        className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[rgba(220,228,238,0.16)] bg-[#131316] font-display text-sm font-bold tracking-tight"
                      >
                        <span className="text-[#F2F4F8]">S</span>
                        <span className="text-[#DCE4EE]">D</span>
                      </span>
                      <div>
                        <p className="font-display text-base font-semibold text-[#F2F4F8]">
                          {profileData.name}
                        </p>
                        <p className="font-mono text-xs text-[#8E9BAE]">
                          {aboutPageData.hero.snapshotSubtitle}
                        </p>
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-2 rounded-full border border-[rgba(220,228,238,0.14)] bg-[#131316] px-3 py-1 font-mono text-[11px] uppercase tracking-[0.1em] text-[#DCE4EE]">
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-emerald-400"
                      />
                      Active
                    </span>
                  </div>

                  <div className="mt-5">
                    <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#8E9BAE]">
                      {aboutPageData.hero.snapshotTitle}
                    </p>
                    <dl className="mt-4 space-y-4">
                      {aboutPageData.hero.snapshotFields.map((field) => (
                        <div
                          key={field.label}
                          className="rounded-xl border border-[rgba(220,228,238,0.09)] bg-[#131316] px-4 py-3"
                        >
                          <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#8E9BAE]">
                            {field.label}
                          </dt>
                          <dd className="mt-1 text-sm font-medium leading-relaxed text-[#F2F4F8]">
                            {field.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </div>
              </aside>
            </div>
          </Container>
        </section>

        {/* 2. How I Work With Clients & Teams */}
        <section className="border-b border-[rgba(220,228,238,0.09)] bg-[#0C0C0E]/60 py-16 sm:py-20 lg:py-24">
          <Container>
            <SectionHeader
              index={aboutPageData.workflow.index}
              eyebrow={aboutPageData.workflow.eyebrow}
              title={aboutPageData.workflow.title}
              description={aboutPageData.workflow.subtitle}
            />

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {aboutPageData.workflow.steps.map((step) => (
                <article
                  key={step.number}
                  data-reveal-block
                  className="surface-glow card-hover-zoom flex flex-col justify-between rounded-xl border border-[rgba(220,228,238,0.12)] bg-[#131316] p-6"
                >
                  <div>
                    <span className="font-mono text-xs font-medium tracking-[0.14em] text-[#8E9BAE]">
                      {step.number}
                    </span>
                    <h3 className="mt-3 font-display text-lg font-semibold text-[#F2F4F8]">
                      {step.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#A4ACB8]">
                      {step.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>

            <div
              data-reveal-block
              className="mt-6 rounded-xl border border-[rgba(220,228,238,0.12)] bg-[#0C0C0E] p-5 sm:p-6"
            >
              <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#DCE4EE]">
                  {aboutPageData.workflow.deliverablesTitle}
                </p>
                <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:flex lg:flex-wrap lg:items-center lg:gap-x-6 lg:gap-y-2">
                  {aboutPageData.workflow.deliverables.map((item) => (
                    <li
                      key={item}
                      className="inline-flex items-center gap-2 text-sm text-[#A4ACB8]"
                    >
                      <CheckCircle2
                        className="h-4 w-4 shrink-0 text-[#DCE4EE]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Container>
        </section>

        {/* 3. Engineering Philosophy */}
        <section className="border-b border-[rgba(220,228,238,0.09)] py-16 sm:py-20 lg:py-24">
          <Container>
            <SectionHeader
              index={aboutPageData.philosophy.index}
              eyebrow={aboutPageData.philosophy.eyebrow}
              title={aboutPageData.philosophy.title}
              description={aboutPageData.philosophy.subtitle}
            />

            <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
              {aboutPageData.philosophy.items.map((item, index) => {
                const Icon = philosophyIcons[index % philosophyIcons.length] ?? Terminal;
                return (
                  <article
                    key={item.title}
                    data-reveal-block
                    className="surface-glow card-hover-zoom flex flex-col justify-between rounded-xl border border-[rgba(220,228,238,0.12)] bg-[#131316] p-6"
                  >
                    <div>
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[rgba(220,228,238,0.14)] bg-[#1A1A1F] text-[#DCE4EE]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <h3 className="mt-5 font-display text-lg font-semibold text-[#F2F4F8]">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#A4ACB8]">
                        {item.description}
                      </p>
                    </div>
                    <p className="mt-6 border-t border-[rgba(220,228,238,0.09)] pt-4 font-mono text-xs text-[#8E9BAE]">
                      {item.stackNote}
                    </p>
                  </article>
                );
              })}
            </div>
          </Container>
        </section>

        {/* 4. Academic Foundation */}
        <section className="border-b border-[rgba(220,228,238,0.09)] bg-[#0C0C0E]/60 py-16 sm:py-20 lg:py-24">
          <Container>
            <SectionHeader
              index={aboutPageData.foundation.index}
              eyebrow={aboutPageData.foundation.eyebrow}
              title={aboutPageData.foundation.title}
              description={aboutPageData.foundation.subtitle}
            />

            <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
              {aboutPageData.foundation.items.map((item, index) => (
                <article
                  key={item.title}
                  data-reveal-block
                  className="surface-glow card-hover-zoom rounded-xl border border-[rgba(220,228,238,0.12)] bg-[#131316] p-6 sm:p-7"
                >
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#8E9BAE]">
                      {item.eyebrow}
                    </span>
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[rgba(220,228,238,0.14)] bg-[#1A1A1F] text-[#DCE4EE]">
                      {index === 0 ? (
                        <GraduationCap className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <Layers className="h-4 w-4" aria-hidden="true" />
                      )}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-xl font-semibold text-[#F2F4F8]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 font-mono text-xs text-[#DCE4EE]">
                    {item.institutionOrRole}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-[#A4ACB8] sm:text-base">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </Container>
        </section>

        {/* 5. Where I'm Growing */}
        <section className="border-b border-[rgba(220,228,238,0.09)] py-16 sm:py-20 lg:py-24">
          <Container>
            <SectionHeader
              index={aboutPageData.growth.index}
              eyebrow={aboutPageData.growth.eyebrow}
              title={aboutPageData.growth.title}
              description={aboutPageData.growth.subtitle}
            />

            <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
              {aboutPageData.growth.items.map((item, index) => {
                const Icon = growthIcons[index % growthIcons.length] ?? Layers;
                return (
                  <article
                    key={item.title}
                    data-reveal-block
                    className="surface-glow card-hover-zoom flex flex-col justify-between rounded-xl border border-[rgba(220,228,238,0.12)] bg-[#131316] p-6"
                  >
                    <div>
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[rgba(220,228,238,0.14)] bg-[#1A1A1F] text-[#DCE4EE]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <h3 className="mt-5 font-display text-lg font-semibold text-[#F2F4F8]">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#A4ACB8]">
                        {item.description}
                      </p>
                    </div>
                    <div className="mt-6 flex flex-wrap gap-2 border-t border-[rgba(220,228,238,0.09)] pt-4">
                      {item.focusTags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-[rgba(220,228,238,0.1)] bg-[#0C0C0E] px-2.5 py-1 font-mono text-[11px] text-[#A4ACB8]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </article>
                );
              })}
            </div>
          </Container>
        </section>

        {/* 6. Closing CTA Banner */}
        <section className="py-16 sm:py-20 lg:py-24">
          <Container>
            <div
              data-reveal-block
              className="surface-glow rounded-2xl border border-[rgba(220,228,238,0.14)] bg-[#0C0C0E] p-8 sm:p-10 lg:p-12"
            >
              <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
                <div className="max-w-2xl">
                  <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#8E9BAE]">
                    {aboutPageData.closing.eyebrow}
                  </p>
                  <h2 className="mt-3 font-display text-2xl font-bold tracking-[-0.02em] text-[#F2F4F8] sm:text-3xl lg:text-4xl">
                    {aboutPageData.closing.title}
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-[#A4ACB8]">
                    {aboutPageData.closing.description}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3.5">
                  <Link
                    to="/#contact"
                    data-cursor="magnetic"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#DCE4EE] px-5 py-2.5 text-sm font-semibold text-[#050506] transition-all duration-200 hover:bg-[#EFF4FA]"
                  >
                    <span>Get In Touch</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    to="/#projects"
                    data-cursor="magnetic"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[rgba(220,228,238,0.16)] bg-[#131316] px-5 py-2.5 text-sm font-medium text-[#F2F4F8] transition-colors duration-200 hover:border-[rgba(220,228,238,0.3)] hover:bg-[#1A1A1F]"
                  >
                    <span>Explore Projects</span>
                    <ArrowRight className="h-4 w-4 text-[#8E9BAE]" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </Container>
        </section>
      </main>

      <Footer />
    </div>
  );
}
