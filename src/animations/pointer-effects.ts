import { gsap } from "./gsap-config";

const FINE_POINTER_QUERY =
  "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";
const SMOOTHING = 0.18;
const SETTLE_EPSILON = 0.35;
const INTERACTIVE_SELECTOR = 'a, button, [role="tab"], .surface-glow';

/**
 * Coordinates the pointer-reactive architectural lattice spotlight,
 * `.surface-glow` card sheen, and precision tech cursor hover reticle.
 *
 * Strictly active only on fine-pointer desktop devices when
 * `prefers-reduced-motion: no-preference` is set, pauses when hidden,
 * keeps the native OS cursor intact, and cleans up all GSAP tweens & listeners.
 */
export function setupPointerEffects(
  layer: HTMLElement,
  reticle: HTMLElement | null
): () => void {
  if (typeof window === "undefined") return () => undefined;

  const mql = window.matchMedia(FINE_POINTER_QUERY);
  let teardown: (() => void) | null = null;

  const enable = () => {
    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let currentX = targetX;
    let currentY = targetY;
    let frame = 0;
    let glowEl: HTMLElement | null = null;
    let hoveringInteractive = false;

    const root = document.documentElement;

    const xTo = reticle
      ? gsap.quickTo(reticle, "x", { duration: 0.24, ease: "power3.out" })
      : null;
    const yTo = reticle
      ? gsap.quickTo(reticle, "y", { duration: 0.24, ease: "power3.out" })
      : null;

    const applySpotlight = () => {
      root.style.setProperty("--cursor-x", currentX.toFixed(1));
      root.style.setProperty("--cursor-y", currentY.toFixed(1));
    };

    const tick = () => {
      frame = 0;
      if (document.hidden) return;
      currentX += (targetX - currentX) * SMOOTHING;
      currentY += (targetY - currentY) * SMOOTHING;
      applySpotlight();
      if (
        Math.abs(targetX - currentX) > SETTLE_EPSILON ||
        Math.abs(targetY - currentY) > SETTLE_EPSILON
      ) {
        frame = requestAnimationFrame(tick);
      }
    };

    const clearGlow = () => {
      if (glowEl) {
        glowEl.removeAttribute("data-glow-active");
        glowEl = null;
      }
    };

    const setReticleHover = (next: boolean) => {
      if (hoveringInteractive === next) return;
      hoveringInteractive = next;
      if (!reticle) return;
      if (next) {
        reticle.setAttribute("data-hover", "true");
      } else {
        reticle.removeAttribute("data-hover");
      }
    };

    const handleMove = (event: PointerEvent) => {
      if (document.hidden) return;
      if (event.pointerType !== "mouse" && event.pointerType !== "pen") return;

      targetX = event.clientX;
      targetY = event.clientY;
      layer.setAttribute("data-active", "true");
      reticle?.setAttribute("data-active", "true");

      xTo?.(targetX);
      yTo?.(targetY);

      if (!frame) frame = requestAnimationFrame(tick);

      const target = event.target instanceof Element ? event.target : null;
      setReticleHover(Boolean(target?.closest(INTERACTIVE_SELECTOR)));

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
          `${(event.clientX - rect.left).toFixed(1)}px`
        );
        surface.style.setProperty(
          "--my",
          `${(event.clientY - rect.top).toFixed(1)}px`
        );
      }
    };

    const handleLeave = () => {
      if (frame) {
        cancelAnimationFrame(frame);
        frame = 0;
      }
      layer.removeAttribute("data-active");
      reticle?.removeAttribute("data-active");
      setReticleHover(false);
      clearGlow();
    };

    const handleVisibility = () => {
      if (document.hidden) {
        handleLeave();
      }
    };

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
      if (frame) cancelAnimationFrame(frame);
      if (reticle) {
        gsap.killTweensOf(reticle);
        gsap.set(reticle, { clearProps: "transform" });
        reticle.removeAttribute("data-active");
        reticle.removeAttribute("data-hover");
      }
      clearGlow();
      layer.removeAttribute("data-active");
      root.style.removeProperty("--cursor-x");
      root.style.removeProperty("--cursor-y");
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
