import { gsap, ScrollTrigger } from "./gsap-config";
import { createTextDecodeTween } from "./text-decode";

export function setupSectionScrollAnimations(container: HTMLElement): () => void {
  const mm = gsap.matchMedia();

  mm.add("(prefers-reduced-motion: no-preference)", () => {
    const decodeCleanups: Array<() => void> = [];

    const immediateTargets =
      container.querySelectorAll<HTMLElement>("[data-decode-immediate]");
    immediateTargets.forEach((target, index) => {
      decodeCleanups.push(
        createTextDecodeTween(target, {
          delay: 0.08 + index * 0.16,
          duration: 1.45,
        })
      );
    });

    const headers = container.querySelectorAll<HTMLElement>("[data-reveal-header]");
    headers.forEach((header) => {
      gsap.from(header, {
        opacity: 0,
        y: 24,
        duration: 0.65,
        ease: "expo.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: header,
          start: "top 88%",
          once: true,
        },
      });

      const decodeNodes = header.querySelectorAll<HTMLElement>("[data-decode-text]");
      decodeNodes.forEach((node, idx) => {
        decodeCleanups.push(
          createTextDecodeTween(node, {
            delay: idx * 0.14,
            duration: idx === 0 ? 0.95 : 1.35,
            scrollTrigger: {
              trigger: header,
              start: "top 88%",
              once: true,
            },
          })
        );
      });
    });

    const cards = container.querySelectorAll<HTMLElement>("[data-reveal-block]");
    cards.forEach((card) => {
      gsap.from(card, {
        opacity: 0,
        y: 28,
        duration: 0.7,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: card,
          start: "top 86%",
          once: true,
        },
      });
    });

    return () => {
      decodeCleanups.forEach((dispose) => dispose());
    };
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
