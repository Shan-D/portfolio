import { useEffect, useRef } from "react";
import { setupCustomCursor } from "../../animations/custom-cursor";

export function CustomCursor() {
  const spotlightRef = useRef<HTMLDivElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!rootRef.current || !dotRef.current || !ringRef.current) return;
    return setupCustomCursor({
      spotlight: spotlightRef.current,
      root: rootRef.current,
      dot: dotRef.current,
      ring: ringRef.current,
    });
  }, []);

  return (
    <>
      <div
        ref={spotlightRef}
        aria-hidden="true"
        className="pointer-spotlight"
      />
      <div
        ref={rootRef}
        aria-hidden="true"
        data-custom-cursor
        className="custom-cursor"
      >
        <div
          ref={ringRef}
          data-custom-cursor-ring
          className="custom-cursor__ring"
        >
          <span className="custom-cursor__label">VIEW PROJECT</span>
        </div>
        <div
          ref={dotRef}
          data-custom-cursor-dot
          className="custom-cursor__dot"
        >
          <span className="custom-cursor__dot-core" />
        </div>
      </div>
    </>
  );
}
