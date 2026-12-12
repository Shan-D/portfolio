import { useEffect, useRef } from "react";
import { setupPointerEffects } from "../../animations/pointer-effects";

export function PointerSpotlight() {
  const layerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!layerRef.current) return;
    return setupPointerEffects(layerRef.current);
  }, []);

  return <div ref={layerRef} aria-hidden="true" className="pointer-spotlight" />;
}
