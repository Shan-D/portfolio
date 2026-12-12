import { useRef } from "react";
import { ArrowDownRight, ArrowRight } from "lucide-react";
import { useGSAP } from "../animations/gsap-config";
import { setupHeroAnimations } from "../animations/hero-animations";
import { profileData } from "../data/profile";
import { Container } from "../components/layout/Container";
import { HeroSceneCanvas } from "../components/three/HeroSceneCanvas";

const roleSegments = profileData.descriptor.split(" | ");

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (!sectionRef.current) return;
      return setupHeroAnimations(sectionRef.current);
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative overflow-hidden border-b border-[rgba(242,244,248,0.08)] hero-atmosphere"
    >
      <Container className="py-12 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <div
              data-hero-descriptor
              className="mb-6 flex flex-wrap items-center gap-x-3 gap-y-2.5"
            >
              <span className="inline-flex items-center gap-2 rounded-md border border-[rgba(242,244,248,0.14)] bg-[#151924]/90 px-3 py-1 font-mono text-xs text-[#7AA7FF]">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-[#4F8BFF]"
                />
                <span>{profileData.name}</span>
              </span>
              <p className="flex flex-wrap items-center gap-2 font-mono text-xs text-[#8D97AB]">
                {roleSegments.map((role) => (
                  <span
                    key={role}
                    className="inline-flex items-center rounded-md border border-[rgba(242,244,248,0.08)] bg-[#0E1118] px-2.5 py-1"
                  >
                    {role}
                  </span>
                ))}
              </p>
            </div>

            <h1 className="font-display text-[clamp(2.4rem,5.4vw,4.65rem)] font-bold leading-[1.04] tracking-[-0.03em] text-[#F2F4F8]">
              <span data-hero-headline-line className="block">
                I Build Things{" "}
              </span>
              <span data-hero-headline-line className="block text-[#F2F4F8]">
                That <span className="text-[#7AA7FF]">Matter.</span>
              </span>
            </h1>

            <p
              data-hero-supporting
              className="mt-5 max-w-[54ch] text-base leading-relaxed text-[#A0A8B8] sm:mt-6 sm:text-lg md:text-xl"
            >
              {profileData.heroSupportingText}
            </p>

            <div
              data-hero-actions
              className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5"
            >
              <a
                href="#projects"
                data-cursor="magnetic"
                className="group inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-xl bg-[#F2F4F8] px-6 py-3 text-sm font-semibold text-[#07080C] transition-colors duration-200 hover:bg-[#4F8BFF] hover:text-[#07080C] sm:w-auto"
              >
                <span>Explore My Work</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>

              <a
                href="#contact"
                data-cursor="magnetic"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl border border-[rgba(242,244,248,0.18)] bg-[#151924]/70 px-6 py-3 text-sm font-medium text-[#F2F4F8] transition-colors duration-200 hover:border-[#4F8BFF]/50 hover:bg-[#1C2230] sm:w-auto"
              >
                <span>Get In Touch</span>
                <ArrowDownRight className="h-4 w-4 text-[#7AA7FF]" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div data-hero-visual className="lg:col-span-5">
            <HeroSceneCanvas />
          </div>
        </div>
      </Container>
    </section>
  );
}
