import { useEffect } from "react";
import { gsap, ScrollTrigger } from "./gsap-config";

const DEFAULT_HEADER_OFFSET = 88;
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

export interface SmoothScrollOptions {
  updateHash?: boolean;
  offset?: number;
  focusTarget?: boolean;
}

function getHeaderOffset(explicitOffset?: number): number {
  if (typeof explicitOffset === "number") return explicitOffset;
  if (typeof document === "undefined") return DEFAULT_HEADER_OFFSET;
  const header = document.querySelector<HTMLElement>("header");
  if (!header) return DEFAULT_HEADER_OFFSET;
  const rect = header.getBoundingClientRect();
  return rect.height > 0 ? Math.round(rect.height + 16) : DEFAULT_HEADER_OFFSET;
}

export function smoothScrollToSection(
  targetId: string,
  options: SmoothScrollOptions = {}
): () => void {
  if (typeof window === "undefined" || typeof document === "undefined") {
    return () => undefined;
  }

  const target = document.getElementById(targetId);
  if (!target) return () => undefined;

  const { updateHash = true, offset, focusTarget = false } = options;
  const headerOffset = getHeaderOffset(offset);
  const rawY =
    targetId === "home"
      ? 0
      : Math.max(
          0,
          target.getBoundingClientRect().top + window.scrollY - headerOffset
        );
  const maxScroll = Math.max(
    0,
    document.documentElement.scrollHeight - window.innerHeight
  );
  const targetY = Math.min(rawY, maxScroll);

  if (updateHash && window.location.hash !== `#${targetId}`) {
    window.history.pushState(null, "", `#${targetId}`);
  }

  const prefersReducedMotion = window.matchMedia(REDUCED_MOTION_QUERY).matches;
  if (prefersReducedMotion) {
    window.scrollTo(0, targetY);
    if (focusTarget) {
      target.focus({ preventScroll: true });
    }
    ScrollTrigger.refresh();
    return () => undefined;
  }

  const distance = Math.abs(targetY - window.scrollY);
  const duration = Math.min(1.0, Math.max(0.75, 0.72 + distance / 3600));

  const tween = gsap.to(window, {
    scrollTo: { y: targetY, autoKill: true },
    duration,
    ease: "power3.inOut",
    overwrite: "auto",
    onComplete: () => {
      if (focusTarget) {
        target.focus({ preventScroll: true });
      }
      ScrollTrigger.refresh();
    },
  });

  return () => {
    tween.kill();
  };
}

/**
 * Intercepts same-page anchor links (`href="#..."`) cleanly inside the active route
 * and animates scroll using GSAP ScrollToPlugin with sticky-header offset.
 */
export function useSmoothHashLinks(): void {
  useEffect(() => {
    if (typeof document === "undefined") return;

    const handleClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const target = event.target instanceof Element ? event.target : null;
      const anchor = target?.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!anchor) return;

      const href = anchor.getAttribute("href");
      if (!href || href === "#") return;

      const targetId = href.slice(1);
      if (!document.getElementById(targetId)) return;

      event.preventDefault();
      window.dispatchEvent(new CustomEvent("portfolio:close-mobile-nav"));
      smoothScrollToSection(targetId, { updateHash: true, focusTarget: false });
    };

    document.addEventListener("click", handleClick);
    return () => {
      document.removeEventListener("click", handleClick);
    };
  }, []);
}
