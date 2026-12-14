import { useEffect, useRef } from "react";
import { useLocation } from "react-router";
import { ScrollTrigger, useGSAP } from "../animations/gsap-config";
import {
  refreshScrollTriggersOnFonts,
  setupSectionScrollAnimations,
} from "../animations/scroll-animations";
import {
  smoothScrollToSection,
  useSmoothHashLinks,
} from "../animations/smooth-scroll";
import { profileData } from "../data/profile";
import { applyDocumentMeta } from "../lib/seo";
import { SkipLink } from "../components/layout/SkipLink";
import { Navbar } from "../components/layout/Navbar";
import { Footer } from "../components/layout/Footer";
import { HeroSection } from "../sections/HeroSection";
import { ProjectsSection } from "../sections/ProjectsSection";
import { AboutSection } from "../sections/AboutSection";
import { SkillsSection } from "../sections/SkillsSection";
import { ContactSection } from "../sections/ContactSection";

export function HomePage() {
  const pageRef = useRef<HTMLDivElement>(null);
  const { hash } = useLocation();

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
    applyDocumentMeta(
      `${profileData.name} — Software Developer`,
      "Personal developer portfolio of Shanaka Dilsara — Software Developer, Technology Enthusiast, and Content Creator."
    );
  }, []);

  useSmoothHashLinks();

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
      ScrollTrigger.refresh();
      return;
    }

    const targetId = hash.replace(/^#/, "");
    let cancelScroll: (() => void) | null = null;
    const rafId = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
      cancelScroll = smoothScrollToSection(targetId, {
        updateHash: false,
        focusTarget: false,
      });
    });

    return () => {
      window.cancelAnimationFrame(rafId);
      cancelScroll?.();
    };
  }, [hash]);

  return (
    <div ref={pageRef} className="relative z-10 min-h-screen text-[#F2F4F8]">
      <SkipLink />
      <Navbar />
      <main id="main-content" tabIndex={-1} className="outline-none">
        <HeroSection />
        <ProjectsSection />
        <AboutSection />
        <SkillsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
