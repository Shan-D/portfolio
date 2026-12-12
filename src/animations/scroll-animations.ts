import { gsap, ScrollTrigger } from "./gsap-config";

export function setupSectionScrollAnimations(container: HTMLElement): () => void {
  const mm = gsap.matchMedia();

  mm.add("(prefers-reduced-motion: no-preference)", () => {
    const headers = container.querySelectorAll<HTMLElement>("[data-reveal-header]");
    headers.forEach((header) => {
      gsap.from(header, {
        opacity: 0,
        y: 22,
        duration: 0.6,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: header,
          start: "top 88%",
          once: true,
        },
      });
    });

    const cards = container.querySelectorAll<HTMLElement>("[data-reveal-block]");
    cards.forEach((card) => {
      gsap.from(card, {
        opacity: 0,
        y: 26,
        duration: 0.65,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: card,
          start: "top 86%",
          once: true,
        },
      });
    });
  });

  mm.add("(prefers-reduced-motion: reduce)", () => {
    const revealTargets = container.querySelectorAll<HTMLElement>(
      "[data-reveal-header], [data-reveal-block], [data-parallax-media]"
    );
    if (revealTargets.length > 0) {
      gsap.set(revealTargets, { clearProps: "opacity,transform" });
    }
  });

  mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
    const mediaLayers = container.querySelectorAll<HTMLElement>("[data-parallax-media]");
    mediaLayers.forEach((layer) => {
      gsap.fromTo(
        layer,
        { yPercent: -3 },
        {
          yPercent: 3,
          ease: "none",
          scrollTrigger: {
            trigger: layer.parentElement ?? layer,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.5,
          },
        }
      );
    });
  });

  return () => {
    mm.revert();
  };
}

export function refreshScrollTriggersOnFonts(): () => void {
  let cancelled = false;
  if (typeof document !== "undefined" && document.fonts?.ready) {
    document.fonts.ready.then(() => {
      if (!cancelled) {
        ScrollTrigger.refresh();
      }
    });
  }
  return () => {
    cancelled = true;
  };
}
