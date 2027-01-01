import { gsap } from "./gsap-config";

const DECODE_GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/_-.#@";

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
  const duration = options.duration ?? Math.min(0.85, Math.max(0.45, length * 0.018));

  const renderFrame = (progress: number) => {
    const resolvedCount = Math.floor(progress * length);
    let output = "";

    for (let i = 0; i < length; i++) {
      const char = originalText[i] ?? "";
      if (/\s/.test(char) || i < resolvedCount) {
        output += char;
      } else {
        const glyphIndex = Math.floor(Math.random() * DECODE_GLYPHS.length);
        output += DECODE_GLYPHS[glyphIndex] ?? char;
      }
    }

    element.textContent = output;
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
