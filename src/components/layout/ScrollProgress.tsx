import { useEffect, useRef } from "react";
import { useLocation } from "react-router";
import { gsap, ScrollTrigger, useGSAP } from "../../animations/gsap-config";

/**
 * 3px scroll-progress hairline pinned to the bottom edge of the sticky navbar.
 * Uses GSAP ScrollTrigger scrub when motion is enabled, and direct instant
 * scroll-ratio updates when prefers-reduced-motion: reduce is active.
 */
export function ScrollProgress() {
  const barRef = useRef<HTMLDivElement>(null);
  const { pathname } = useLocation();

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

      mm.add("(prefers-reduced-motion: reduce)", () => {
        const updateDirect = () => {
          const maxScroll = Math.max(
            1,
            document.documentElement.scrollHeight - window.innerHeight
          );
          const ratio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
          bar.style.transformOrigin = "left center";
          bar.style.transform = `scaleX(${ratio.toFixed(4)})`;
        };

        updateDirect();
        window.addEventListener("scroll", updateDirect, { passive: true });
        window.addEventListener("resize", updateDirect, { passive: true });

        return () => {
          window.removeEventListener("scroll", updateDirect);
          window.removeEventListener("resize", updateDirect);
        };
      });

      return () => mm.revert();
    },
    { scope: barRef, dependencies: [pathname], revertOnUpdate: true }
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
    <div aria-hidden="true" className="scroll-progress-track">
      <div
        ref={barRef}
        data-scroll-progress
        className="scroll-progress"
      />
    </div>
  );
}
