import { gsap } from "./gsap-config";
import { createTextDecodeTween } from "./text-decode";

export function setupHeroAnimations(container: HTMLElement): () => void {
  const mm = gsap.matchMedia();

  mm.add("(prefers-reduced-motion: no-preference)", () => {
    const tl = gsap.timeline({ defaults: { ease: "expo.out" } });

    tl.from("[data-hero-descriptor]", {
      opacity: 0,
      y: 16,
      duration: 0.5,
      clearProps: "transform,opacity",
    })
      .from(
        "[data-hero-headline-line]",
        {
          opacity: 0,
          y: 26,
          stagger: 0.06,
          duration: 0.65,
          clearProps: "transform,opacity",
        },
        0.08
      )
      .from(
        "[data-hero-supporting]",
        {
          opacity: 0,
          y: 18,
          duration: 0.55,
          ease: "power3.out",
          clearProps: "transform,opacity",
        },
        0.24
      )
      .from(
        "[data-hero-actions]",
        {
          opacity: 0,
          y: 16,
          duration: 0.5,
          ease: "power3.out",
          clearProps: "transform,opacity",
        },
        0.34
      )
      .from(
        "[data-hero-visual]",
        {
          opacity: 0,
          scale: 0.96,
          duration: 0.75,
          ease: "power3.out",
          clearProps: "transform,opacity",
        },
        0.18
      );

    const decodeCleanups: Array<() => void> = [];
    const decodeTargets = container.querySelectorAll<HTMLElement>("[data-decode-hero]");
    decodeTargets.forEach((el, index) => {
      decodeCleanups.push(
        createTextDecodeTween(el, {
          delay: 0.08 + index * 0.09,
          duration: 0.65,
        })
      );
    });

    return () => {
      decodeCleanups.forEach((dispose) => dispose());
    };
  });

  mm.add("(prefers-reduced-motion: reduce)", () => {
    const heroElements = container.querySelectorAll<HTMLElement>(
      "[data-hero-descriptor], [data-hero-headline-line], [data-hero-supporting], [data-hero-actions], [data-hero-visual], [data-hero-parallax]"
    );
    if (heroElements.length > 0) {
      gsap.set(heroElements, { clearProps: "opacity,transform" });
    }
  });

  mm.add("(pointer: fine) and (prefers-reduced-motion: no-preference) and (min-width: 768px)", () => {
    const visualEl = container.querySelector<HTMLElement>("[data-hero-parallax]");
    if (!visualEl) return;

    const xTo = gsap.quickTo(visualEl, "x", { duration: 0.65, ease: "power2.out" });
    const yTo = gsap.quickTo(visualEl, "y", { duration: 0.65, ease: "power2.out" });

    const handleMove = (event: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const relX = (event.clientX - rect.left) / rect.width - 0.5;
      const relY = (event.clientY - rect.top) / rect.height - 0.5;
      xTo(relX * 14);
      yTo(relY * 14);
    };

    const handleLeave = () => {
      xTo(0);
      yTo(0);
    };

    container.addEventListener("pointermove", handleMove, { passive: true });
    container.addEventListener("pointerleave", handleLeave, { passive: true });

    return () => {
      container.removeEventListener("pointermove", handleMove);
      container.removeEventListener("pointerleave", handleLeave);
    };
  });

  return () => {
    mm.revert();
  };
}
