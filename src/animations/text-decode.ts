import { gsap } from "./gsap-config";

const DECODE_GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/_-.#@";
const SCRAMBLE_STEP_MS = 60;

export interface DecodeTextOptions {
  duration?: number;
  delay?: number;
  scrollTrigger?: gsap.DOMTarget | ScrollTrigger.Vars;
}

export function createTextDecodeTween(
  element: HTMLElement,
  options: DecodeTextOptions = {}
): () => void {
  const originalText = element.dataset.decodeOriginal ?? element.textContent ?? "";
  if (!originalText.trim()) {
    return () => {};
  }

  element.dataset.decodeOriginal = originalText;
  if (!element.getAttribute("aria-label")) {
    element.setAttribute("aria-label", originalText.trim());
  }

  const state = { progress: 0 };
  const length = originalText.length;
  const duration = options.duration ?? Math.min(2.0, Math.max(1.2, length * 0.05));

  let lastScrambleAt = 0;
  let lastResolvedCount = -1;
  let scrambledPool = Array.from({ length }, (_, idx) => {
    const char = originalText[idx] ?? "";
    if (/\s/.test(char)) return char;
    return DECODE_GLYPHS[Math.floor(Math.random() * DECODE_GLYPHS.length)] ?? char;
  });

  const renderFrame = (progress: number) => {
    const now = performance.now();
    const resolvedCount = Math.floor(progress * length);
    const shouldReshuffle = now - lastScrambleAt >= SCRAMBLE_STEP_MS;

    if (!shouldReshuffle && resolvedCount === lastResolvedCount) {
      return;
    }

    if (shouldReshuffle) {
      lastScrambleAt = now;
      scrambledPool = scrambledPool.map((prevGlyph, i) => {
        const char = originalText[i] ?? "";
        if (/\s/.test(char) || i < resolvedCount) return char;
        return DECODE_GLYPHS[Math.floor(Math.random() * DECODE_GLYPHS.length)] ?? prevGlyph;
      });
    }

    lastResolvedCount = resolvedCount;

    let output = "";
    for (let i = 0; i < length; i++) {
      const char = originalText[i] ?? "";
      if (/\s/.test(char) || i < resolvedCount) {
        output += char;
      } else {
        output += scrambledPool[i] ?? char;
      }
    }

    if (element.textContent !== output) {
      element.textContent = output;
    }
  };

  const tween = gsap.to(state, {
    progress: 1,
    duration,
    delay: options.delay ?? 0,
    ease: "power2.out",
    scrollTrigger: options.scrollTrigger,
    onUpdate: () => {
      renderFrame(state.progress);
    },
    onComplete: () => {
      element.textContent = originalText;
    },
  });

  return () => {
    tween.kill();
    if (element.isConnected) {
      element.textContent = originalText;
    }
    delete element.dataset.decodeOriginal;
  };
}
