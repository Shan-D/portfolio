import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Gamepad2,
  Mail,
  Shield,
  Terminal,
  Trophy,
  Users,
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
import { cn } from "../lib/cn";
import { applyDocumentMeta } from "../lib/seo";

const beyondIcons = [Gamepad2, Trophy, Users] as const;

export function AboutPage() {
  const pageRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const copyTimerRef = useRef<number | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const layers = aboutPageData.proofMatrix.layers;
  const [activeLayerId, setActiveLayerId] = useState<string>("governance");
  const activeLayer =
    layers.find((layer) => layer.id === activeLayerId) ?? layers[0]!;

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
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileData.contact.email.address);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = profileData.contact.email.address;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      textarea.remove();
    }

    setCopiedEmail(true);
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = window.setTimeout(() => {
      setCopiedEmail(false);
    }, 2000);
  };

  const handleTabKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    let nextIndex = index;
    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      nextIndex = (index + 1) % layers.length;
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      nextIndex = (index - 1 + layers.length) % layers.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = layers.length - 1;
    } else {
      return;
    }

    event.preventDefault();
    const targetLayer = layers[nextIndex];
    if (targetLayer) {
      setActiveLayerId(targetLayer.id);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <div ref={pageRef} className="relative z-10 min-h-screen text-[#F2F4F8]">
      <SkipLink />
      <Navbar />

      <main id="main-content" tabIndex={-1} className="outline-none">
        {/* 1. Hero + Structured System Manifest */}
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
                <h1 className="mt-4 font-display text-3xl font-bold leading-[1.08] tracking-[-0.025em] text-[#F2F4F8] sm:text-4xl lg:text-[2.85rem]">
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
                    to="/#projects"
                    data-cursor="magnetic"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#DCE4EE] px-5 py-2.5 text-sm font-semibold text-[#050506] transition-all duration-200 hover:bg-[#EFF4FA]"
                  >
                    <span>Explore Case Studies</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    to="/#contact"
                    data-cursor="magnetic"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/[0.14] bg-[#131316] px-5 py-2.5 text-sm font-medium text-[#F2F4F8] transition-colors duration-200 hover:border-white/30 hover:bg-[#1A1A1F]"
                  >
                    <span>Get In Touch</span>
                    <ArrowRight className="h-4 w-4 text-[#8E9BAE]" aria-hidden="true" />
                  </Link>
                  {profileData.cvUrl ? (
                    <a
                      href={profileData.cvUrl}
                      download="Shanaka-Dilsara-CV.pdf"
                      data-cursor="magnetic"
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/[0.14] bg-[#0C0C0E] px-5 py-2.5 text-sm font-medium text-[#DCE4EE] transition-colors duration-200 hover:border-white/30 hover:bg-[#1A1A1F]"
                    >
                      <Download className="h-4 w-4 text-[#DCE4EE]" aria-hidden="true" />
                      <span>Download CV</span>
                    </a>
                  ) : null}
                </div>
              </div>

              <aside className="lg:col-span-5">
                <div className="surface-glow card-hover-zoom rounded-2xl border border-[rgba(220,228,238,0.14)] bg-[#0C0C0E] p-6 sm:p-7">
                  <div className="flex items-center justify-between gap-3 border-b border-[rgba(220,228,238,0.09)] pb-4">
                    <div className="flex items-center gap-2.5">
                      <Terminal
                        className="h-4 w-4 text-[#DCE4EE]"
                        aria-hidden="true"
                      />
                      <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#DCE4EE]">
                        {aboutPageData.hero.manifestHeader}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[rgba(220,228,238,0.14)] bg-[#131316] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.1em] text-[#8E9BAE]">
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-[#34D399]"
                      />
                      {aboutPageData.hero.manifestTag}
                    </span>
                  </div>

                  <dl className="mt-4 divide-y divide-[rgba(220,228,238,0.09)]">
                    {aboutPageData.hero.manifestRows.map((row) => (
                      <div
                        key={row.key}
                        className="py-3 first:pt-1 last:pb-1"
                      >
                        <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#8E9BAE]">
                          {row.key}
                        </dt>
                        <dd className="mt-1 font-mono text-xs leading-relaxed text-[#F2F4F8] sm:text-[13px]">
                          {row.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </aside>
            </div>
          </Container>
        </section>

        {/* 2. Defensive Architecture & Proof Matrix */}
        <section className="border-b border-[rgba(220,228,238,0.09)] bg-[#0C0C0E]/60 py-16 sm:py-20 lg:py-24">
          <Container>
            <SectionHeader
              index={aboutPageData.proofMatrix.index}
              eyebrow={aboutPageData.proofMatrix.eyebrow}
              title={aboutPageData.proofMatrix.title}
              description={aboutPageData.proofMatrix.description}
            />

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
              {/* Interactive Layer Selector */}
              <div
                role="tablist"
                aria-label="Defensive architecture layers"
                className="flex flex-col gap-3 lg:col-span-5"
              >
                {layers.map((layer, index) => {
                  const isSelected = layer.id === activeLayer.id;
                  return (
                    <button
                      key={layer.id}
                      ref={(el) => {
                        tabRefs.current[index] = el;
                      }}
                      id={`proof-tab-${layer.id}`}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      aria-controls={`proof-panel-${layer.id}`}
                      onClick={() => setActiveLayerId(layer.id)}
                      onKeyDown={(e) => handleTabKeyDown(e, index)}
                      data-cursor="link"
                      className={cn(
                        "flex w-full flex-col items-start rounded-xl border p-5 text-left transition-all duration-200",
                        isSelected
                          ? "border-[rgba(220,228,238,0.3)] bg-[#131316]"
                          : "border-[rgba(220,228,238,0.09)] bg-[#0C0C0E] hover:border-[rgba(220,228,238,0.2)] hover:bg-[#131316]/70"
                      )}
                    >
                      <div className="flex w-full items-center justify-between gap-3">
                        <span className="font-mono text-xs tracking-[0.12em] text-[#8E9BAE]">
                          {layer.index}
                        </span>
                        <span
                          aria-hidden="true"
                          className={cn(
                            "h-1.5 w-1.5 rounded-full transition-colors",
                            isSelected ? "bg-[#DCE4EE]" : "bg-transparent"
                          )}
                        />
                      </div>
                      <span className="mt-2 font-display text-base font-semibold text-[#F2F4F8] sm:text-lg">
                        {layer.shortTitle}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Active Proof Panel */}
              <div
                id={`proof-panel-${activeLayer.id}`}
                role="tabpanel"
                aria-labelledby={`proof-tab-${activeLayer.id}`}
                className="surface-glow rounded-2xl border border-[rgba(220,228,238,0.14)] bg-[#131316] p-6 sm:p-8 lg:col-span-7"
              >
                <div className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.14em] text-[#8E9BAE]">
                  <Shield className="h-4 w-4 text-[#DCE4EE]" aria-hidden="true" />
                  <span>
                    LAYER {activeLayer.index} · ARCHITECTURAL PROOF
                  </span>
                </div>

                <h3 className="mt-4 font-display text-xl font-semibold text-[#F2F4F8] sm:text-2xl">
                  {activeLayer.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[#A4ACB8] sm:text-base">
                  {activeLayer.summary}
                </p>

                <ul className="mt-6 space-y-3 border-t border-[rgba(220,228,238,0.09)] pt-5">
                  {activeLayer.mechanisms.map((mechanism) => (
                    <li
                      key={mechanism}
                      className="flex items-start gap-3 text-sm leading-relaxed text-[#DCE4EE]"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#8E9BAE]"
                        aria-hidden="true"
                      />
                      <span>{mechanism}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7 border-t border-[rgba(220,228,238,0.09)] pt-5">
                  <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#8E9BAE]">
                    Verified In Portfolio Case Studies
                  </p>
                  <div className="mt-3 flex flex-wrap gap-3">
                    {activeLayer.caseStudies.map((cs) => (
                      <Link
                        key={cs.to}
                        to={cs.to}
                        data-cursor="link"
                        className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[rgba(220,228,238,0.16)] bg-[#0C0C0E] px-3.5 py-2 font-mono text-xs text-[#DCE4EE] transition-colors hover:border-[rgba(220,228,238,0.34)] hover:bg-[#1A1A1F]"
                      >
                        <span>{cs.label}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Container>
        </section>

        {/* 3. Engineering Trajectory Timeline */}
        <section className="border-b border-[rgba(220,228,238,0.09)] py-16 sm:py-20 lg:py-24">
          <Container>
            <SectionHeader
              index={aboutPageData.trajectory.index}
              eyebrow={aboutPageData.trajectory.eyebrow}
              title={aboutPageData.trajectory.title}
              description={aboutPageData.trajectory.description}
            />

            <div className="relative pl-6 sm:pl-9">
              <div
                aria-hidden="true"
                className="absolute bottom-3 left-[7px] top-3 w-px bg-[rgba(220,228,238,0.14)] sm:left-[11px]"
              />

              <div className="space-y-6">
                {aboutPageData.trajectory.milestones.map((milestone) => (
                  <article
                    key={milestone.index}
                    data-reveal-block
                    className="relative"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute -left-6 top-6 flex h-4 w-4 items-center justify-center rounded-full border border-[rgba(220,228,238,0.3)] bg-[#050506] sm:-left-9 sm:h-6 sm:w-6"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-[#DCE4EE]" />
                    </span>

                    <div className="surface-glow card-hover-zoom rounded-xl border border-[rgba(220,228,238,0.12)] bg-[#131316] p-5 sm:p-6">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="font-display text-lg font-semibold text-[#F2F4F8] sm:text-xl">
                          {milestone.title}
                        </h3>
                        <span className="font-mono text-xs text-[#DCE4EE]">
                          {milestone.organization}
                        </span>
                      </div>

                      <p className="mt-3 max-w-[72ch] text-sm leading-relaxed text-[#A4ACB8] sm:text-base">
                        {milestone.summary}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-2">
                        {milestone.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md border border-[rgba(220,228,238,0.1)] bg-[#0C0C0E] px-2.5 py-1 font-mono text-[11px] text-[#8E9BAE]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </Container>
        </section>

        {/* 4. Beyond the Terminal + Closing CTA */}
        <section className="py-16 sm:py-20 lg:py-24">
          <Container>
            <SectionHeader
              index={aboutPageData.beyond.index}
              eyebrow={aboutPageData.beyond.eyebrow}
              title={aboutPageData.beyond.title}
            />

            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {aboutPageData.beyond.items.map((item, index) => {
                const Icon = beyondIcons[index % beyondIcons.length] ?? Gamepad2;
                return (
                  <div
                    key={item.title}
                    data-reveal-block
                    className="surface-glow card-hover-zoom rounded-xl border border-[rgba(220,228,238,0.12)] bg-[#0C0C0E] p-5 sm:p-6"
                  >
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[rgba(220,228,238,0.14)] bg-[#131316] text-[#DCE4EE]">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <h3 className="font-display text-base font-semibold text-[#F2F4F8]">
                        {item.title}
                      </h3>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-[#8E9BAE]">
                      {item.detail}
                    </p>
                  </div>
                );
              })}
            </div>

            <div
              data-reveal-block
              className="surface-glow mt-10 rounded-2xl border border-[rgba(220,228,238,0.14)] bg-[#0C0C0E] p-8 sm:p-10"
            >
              <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                <div className="max-w-2xl">
                  <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#8E9BAE]">
                    {aboutPageData.closing.eyebrow}
                  </p>
                  <h2 className="mt-2.5 font-display text-2xl font-bold tracking-[-0.02em] text-[#F2F4F8] sm:text-3xl">
                    {aboutPageData.closing.title}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#A4ACB8] sm:text-base">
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

              <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-[rgba(220,228,238,0.09)] pt-6">
                <a
                  href={profileData.contact.email.href}
                  data-cursor="link"
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[rgba(220,228,238,0.14)] bg-[#131316] px-3.5 py-2 font-mono text-xs text-[#DCE4EE] transition-colors hover:border-[rgba(220,228,238,0.3)]"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{profileData.contact.email.displayValue}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  data-cursor="link"
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[rgba(220,228,238,0.14)] bg-[#131316] px-3 py-2 font-mono text-xs text-[#DCE4EE] transition-colors hover:border-[rgba(220,228,238,0.3)]"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#34D399]" aria-hidden="true" />
                      <span className="text-[#34D399]">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
                <a
                  href={profileData.contact.github.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  data-cursor="link"
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[rgba(220,228,238,0.14)] bg-[#131316] px-3.5 py-2 font-mono text-xs text-[#A4ACB8] transition-colors hover:border-[rgba(220,228,238,0.3)] hover:text-[#DCE4EE]"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a
                  href={profileData.contact.linkedin.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  data-cursor="link"
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[rgba(220,228,238,0.14)] bg-[#131316] px-3.5 py-2 font-mono text-xs text-[#A4ACB8] transition-colors hover:border-[rgba(220,228,238,0.3)] hover:text-[#DCE4EE]"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </Container>
        </section>
      </main>

      <Footer />
    </div>
  );
}
