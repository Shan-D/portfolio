import { useEffect, useState, type RefObject } from "react";

export function useIntersectionState(
  ref: RefObject<HTMLElement | null>,
  rootMargin = "120px"
): { isIntersecting: boolean; hasIntersected: boolean } {
  const [isIntersecting, setIsIntersecting] = useState(false);
  const [hasIntersected, setHasIntersected] = useState(false);

  useEffect(() => {
    const target = ref.current;
    if (!target || typeof IntersectionObserver === "undefined") {
      setIsIntersecting(true);
      setHasIntersected(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        setIsIntersecting(entry.isIntersecting);
        if (entry.isIntersecting) {
          setHasIntersected(true);
        }
      },
      { rootMargin }
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, [ref, rootMargin]);

  return { isIntersecting, hasIntersected };
}
