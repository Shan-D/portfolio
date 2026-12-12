import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "../../animations/gsap-config";

/**
 * 2px scroll-progress hairline pinned to the bottom edge of the sticky navbar.
 * Driven by ScrollTrigger scrub on GPU-composited scaleX; hidden under reduced motion.
 */
export function ScrollProgress() {
  const barRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const bar = barRef.current;
      if (!bar) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.set(bar, { scaleX: 0, transformOrigin: "left center" });

        const tween = gsap.to(bar, {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: document.documentElement,
            start: 0,
            end: () =>
              Math.max(
                1,
                document.documentElement.scrollHeight - window.innerHeight
              ),
            scrub: true,
            invalidateOnRefresh: true,
          },
        });

        return () => {
          tween.scrollTrigger?.kill();
          tween.kill();
        };
      });

      return () => mm.revert();
    },
    { scope: barRef }
  );

  // Keep measurements accurate when fonts load or content height changes.
  useEffect(() => {
    let cancelled = false;
    let timeout = 0;
    const refresh = () => {
      window.clearTimeout(timeout);
      timeout = window.setTimeout(() => {
        if (!cancelled) ScrollTrigger.refresh();
      }, 120);
    };

    document.fonts?.ready.then(() => {
      if (!cancelled) ScrollTrigger.refresh();
    });

    const observer =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(refresh)
        : null;
    observer?.observe(document.body);

    return () => {
      cancelled = true;
      window.clearTimeout(timeout);
      observer?.disconnect();
    };
  }, []);

  return (
    <div
      ref={barRef}
      aria-hidden="true"
      data-scroll-progress
      className="scroll-progress"
    />
  );
}
