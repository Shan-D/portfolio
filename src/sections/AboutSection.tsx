import { ArrowRight, Cpu, Lock, Wrench } from "lucide-react";
import { Link } from "react-router";
import { profileData } from "../data/profile";
import { Container } from "../components/layout/Container";
import { SectionHeader } from "../components/shared/SectionHeader";

const pillarIcons = [Cpu, Lock, Wrench] as const;

export function AboutSection() {
  return (
    <section
      id="about"
      className="border-b border-[rgba(220,228,238,0.09)] bg-[#0C0C0E]/70 py-16 sm:py-24 lg:py-28"
    >
      <Container>
        <SectionHeader
          index="02"
          eyebrow="ABOUT"
          title="Engineering with Clarity, Security, and Maintainability"
        />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div data-reveal-block className="lg:sticky lg:top-28 lg:col-span-6 lg:self-start">
            <p className="max-w-[62ch] text-base leading-relaxed text-[#F2F4F8] sm:text-lg">
              {profileData.aboutIntroduction}
            </p>
            <div className="mt-8 h-px w-full hairline-rule" aria-hidden="true" />
            <p className="mt-6 max-w-[58ch] text-sm leading-relaxed text-[#A4ACB8] sm:text-base">
              Across web, backend API, and desktop engineering, I prioritize clear
              architectural boundaries, practical reliability, and secure-by-default
              design—continuously exploring cybersecurity principles and modern
              systems tooling.
            </p>
            <div className="mt-7">
              <Link
                to="/about"
                data-cursor="magnetic"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[rgba(220,228,238,0.16)] bg-[#131316] px-4 py-2.5 text-sm font-medium text-[#F2F4F8] transition-colors duration-200 hover:border-[rgba(220,228,238,0.3)] hover:bg-[#1A1A1F]"
              >
                <span>Read Full Engineering Profile</span>
                <ArrowRight className="h-4 w-4 text-[#DCE4EE]" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="space-y-4 lg:col-span-6">
            {profileData.aboutPillars.map((pillar, index) => {
              const Icon = pillarIcons[index % pillarIcons.length] ?? Cpu;
              return (
                <div
                  key={pillar.title}
                  data-reveal-block
                  className="surface-glow card-hover-zoom rounded-xl border border-[rgba(220,228,238,0.12)] bg-[#131316] p-5 sm:p-6"
                >
                  <div className="flex items-start gap-4">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[rgba(220,228,238,0.14)] bg-[#1A1A1F] text-[#DCE4EE]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-display text-base font-semibold text-[#F2F4F8] sm:text-lg">
                        {pillar.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#A4ACB8]">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
