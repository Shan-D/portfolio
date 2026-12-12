const FINE_POINTER_QUERY =
  "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";
const SMOOTHING = 0.16;
const SETTLE_EPSILON = 0.4;

/**
 * Pointer-reactive spotlight + surface illumination.
 * Writes CSS custom properties directly (no React state) via a single rAF loop.
 * Active only on fine-pointer hover devices without reduced-motion preference.
 */
export function setupPointerEffects(layer: HTMLElement): () => void {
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

    const root = document.documentElement;

    const apply = () => {
      root.style.setProperty("--cursor-x", currentX.toFixed(1));
      root.style.setProperty("--cursor-y", currentY.toFixed(1));
    };

    const tick = () => {
      frame = 0;
      currentX += (targetX - currentX) * SMOOTHING;
      currentY += (targetY - currentY) * SMOOTHING;
      apply();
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

    const handleMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" && event.pointerType !== "pen") return;
      targetX = event.clientX;
      targetY = event.clientY;
      layer.setAttribute("data-active", "true");
      if (!frame) frame = requestAnimationFrame(tick);

      const target = event.target instanceof Element ? event.target : null;
      const surface = target?.closest<HTMLElement>(".surface-glow") ?? null;
      if (surface !== glowEl) {
        clearGlow();
        glowEl = surface;
        glowEl?.setAttribute("data-glow-active", "true");
      }
      if (surface) {
        const rect = surface.getBoundingClientRect();
        surface.style.setProperty("--mx", `${(event.clientX - rect.left).toFixed(1)}px`);
        surface.style.setProperty("--my", `${(event.clientY - rect.top).toFixed(1)}px`);
      }
    };

    const handleLeave = () => {
      layer.removeAttribute("data-active");
      clearGlow();
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", handleLeave, {
      passive: true,
    });
    window.addEventListener("blur", handleLeave);

    return () => {
      window.removeEventListener("pointermove", handleMove);
      document.documentElement.removeEventListener("pointerleave", handleLeave);
      window.removeEventListener("blur", handleLeave);
      if (frame) cancelAnimationFrame(frame);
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
