import { useEffect, useRef } from "react";
import { setupPointerEffects } from "../../animations/pointer-effects";

export function PointerSpotlight() {
  const layerRef = useRef<HTMLDivElement>(null);
  const reticleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!layerRef.current) return;
    return setupPointerEffects(layerRef.current, reticleRef.current);
  }, []);

  return (
    <>
      <div ref={layerRef} aria-hidden="true" className="pointer-spotlight" />
      <div ref={reticleRef} aria-hidden="true" data-cursor-reticle className="cursor-reticle">
        <span className="cursor-reticle__corner cursor-reticle__corner--tl" />
        <span className="cursor-reticle__corner cursor-reticle__corner--tr" />
        <span className="cursor-reticle__corner cursor-reticle__corner--bl" />
        <span className="cursor-reticle__corner cursor-reticle__corner--br" />
      </div>
    </>
  );
}
