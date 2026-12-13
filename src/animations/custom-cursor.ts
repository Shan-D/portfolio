import { gsap } from "./gsap-config";

export type CursorState = "default" | "link" | "button" | "project" | "interactive";

const FINE_POINTER_QUERY =
  "(any-hover: hover) and (any-pointer: fine) and (prefers-reduced-motion: no-preference)";
const MAGNETIC_MAX_SHIFT = 6;
const MAGNETIC_SELECTOR =
  'button:not([disabled]), [data-cursor="magnetic"]';
const PROJECT_CARD_SELECTOR = 'article[id^="project-"], [data-cursor-project]';
const OTHER_INTERACTIVE_SELECTOR =
  '[role="tab"], [role="button"], summary, input, textarea, select';

export interface CustomCursorRefs {
  root: HTMLElement;
  dot: HTMLElement;
  ring: HTMLElement;
}

/**
 * Centralized pointer & custom cursor controller.
 *
 * Uses a single global `pointermove` listener, GSAP `quickTo` for GPU-composited
 * dot/ring interpolation, subtle magnetic attraction on eligible buttons,
 * contextual `"VIEW PROJECT"` indicator on project cards, and `.surface-glow`
 * card sheen—with zero React re-renders.
 */
export function setupCustomCursor(refs: CustomCursorRefs): () => void {
  if (typeof window === "undefined") return () => undefined;

  const { root, dot, ring } = refs;
  const mql = window.matchMedia(FINE_POINTER_QUERY);
  let teardown: (() => void) | null = null;

  const enable = () => {
    let activeState: CursorState = "default";
    let glowEl: HTMLElement | null = null;
    let magneticEl: HTMLElement | null = null;

    const dotX = gsap.quickTo(dot, "x", { duration: 0.02, ease: "power1.out" });
    const dotY = gsap.quickTo(dot, "y", { duration: 0.02, ease: "power1.out" });
    const ringX = gsap.quickTo(ring, "x", { duration: 0.24, ease: "power3.out" });
    const ringY = gsap.quickTo(ring, "y", { duration: 0.24, ease: "power3.out" });
    const docRoot = document.documentElement;

    const setCursorState = (next: CursorState) => {
      if (activeState === next) return;
      activeState = next;
      root.setAttribute("data-state", next);
    };

    const clearGlow = () => {
      if (glowEl) {
        glowEl.removeAttribute("data-glow-active");
        glowEl = null;
      }
    };

    const releaseMagnetic = () => {
      if (!magneticEl) return;
      const el = magneticEl;
      magneticEl = null;
      gsap.to(el, {
        x: 0,
        y: 0,
        duration: 0.35,
        ease: "power3.out",
        overwrite: "auto",
        clearProps: "x,y",
      });
    };

    const applyMagnetic = (el: HTMLElement, clientX: number, clientY: number) => {
      if (magneticEl && magneticEl !== el) {
        releaseMagnetic();
      }
      magneticEl = el;
      const rect = el.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      const relX = (clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
      const relY = (clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
      const clampedX = Math.max(-1, Math.min(1, relX)) * MAGNETIC_MAX_SHIFT;
      const clampedY = Math.max(-1, Math.min(1, relY)) * MAGNETIC_MAX_SHIFT;

      gsap.to(el, {
        x: clampedX,
        y: clampedY,
        duration: 0.24,
        ease: "power2.out",
        overwrite: "auto",
      });
    };

    const handleMove = (event: PointerEvent) => {
      if (document.hidden) return;
      if (event.pointerType === "touch") {
        docRoot.classList.remove("has-custom-cursor");
        handleLeave();
        return;
      }
      if (event.pointerType !== "mouse" && event.pointerType !== "pen") return;

      docRoot.classList.add("has-custom-cursor");
      const targetX = event.clientX;
      const targetY = event.clientY;

      root.setAttribute("data-active", "true");
      dotX(targetX);
      dotY(targetY);
      ringX(targetX);
      ringY(targetY);

      const target = event.target instanceof Element ? event.target : null;

      const surface = target?.closest<HTMLElement>(".surface-glow") ?? null;
      if (surface !== glowEl) {
        clearGlow();
        glowEl = surface;
        glowEl?.setAttribute("data-glow-active", "true");
      }
      if (surface) {
        const rect = surface.getBoundingClientRect();
        surface.style.setProperty(
          "--mx",
          `${(targetX - rect.left).toFixed(1)}px`
        );
        surface.style.setProperty(
          "--my",
          `${(targetY - rect.top).toFixed(1)}px`
        );
      }

      const magneticTarget = target?.closest<HTMLElement>(MAGNETIC_SELECTOR) ?? null;
      if (magneticTarget) {
        setCursorState("button");
        applyMagnetic(magneticTarget, targetX, targetY);
        return;
      }

      releaseMagnetic();

      const linkTarget = target?.closest<HTMLElement>("a[href]") ?? null;
      if (linkTarget) {
        setCursorState("link");
        return;
      }

      const interactiveTarget =
        target?.closest<HTMLElement>(OTHER_INTERACTIVE_SELECTOR) ?? null;
      if (interactiveTarget) {
        setCursorState("interactive");
        return;
      }

      const projectTarget =
        target?.closest<HTMLElement>(PROJECT_CARD_SELECTOR) ?? null;
      if (projectTarget) {
        setCursorState("project");
        return;
      }

      setCursorState("default");
    };

    const handleLeave = () => {
      root.removeAttribute("data-active");
      setCursorState("default");
      releaseMagnetic();
      clearGlow();
    };

    const handleVisibility = () => {
      if (document.hidden) {
        handleLeave();
      }
    };

    docRoot.classList.add("has-custom-cursor");
    root.setAttribute("data-state", "default");
    window.addEventListener("pointermove", handleMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", handleLeave, {
      passive: true,
    });
    window.addEventListener("blur", handleLeave);
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      window.removeEventListener("pointermove", handleMove);
      document.documentElement.removeEventListener("pointerleave", handleLeave);
      window.removeEventListener("blur", handleLeave);
      document.removeEventListener("visibilitychange", handleVisibility);

      gsap.killTweensOf(dot);
      gsap.killTweensOf(ring);
      gsap.set([dot, ring], { clearProps: "transform" });

      if (magneticEl) {
        gsap.killTweensOf(magneticEl);
        gsap.set(magneticEl, { clearProps: "x,y" });
        magneticEl = null;
      }

      clearGlow();
      docRoot.classList.remove("has-custom-cursor");
      root.removeAttribute("data-active");
      root.removeAttribute("data-state");
    };
  };

  const sync = () => {
    if (mql.matches && !teardown) {
      teardown = enable();
    } else if (!mql.matches && teardown) {
      teardown();
      teardown = null;
    }
  };

  sync();
  mql.addEventListener("change", sync);

  return () => {
    mql.removeEventListener("change", sync);
    teardown?.();
    teardown = null;
  };
}
