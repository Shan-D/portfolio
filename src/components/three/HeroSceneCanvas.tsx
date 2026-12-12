import {
  Component,
  Suspense,
  lazy,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { useIntersectionState } from "../../hooks/useIntersectionMount";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { isWebGLAvailable } from "../../lib/webgl";
import { HeroFallback } from "./HeroFallback";

const LazyHeroScene = lazy(() => import("./HeroScene"));

interface ErrorBoundaryState {
  hasError: boolean;
}

class CanvasErrorBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

export function HeroSceneCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { isIntersecting, hasIntersected } = useIntersectionState(containerRef);
  const reducedMotion = useReducedMotion();
  const [contextLost, setContextLost] = useState(false);
  const [canUseEnhanced3D, setCanUseEnhanced3D] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const desktopQuery = window.matchMedia("(min-width: 768px)");
    const evaluate = () => {
      setCanUseEnhanced3D(
        desktopQuery.matches && !reducedMotion && isWebGLAvailable()
      );
    };

    evaluate();
    desktopQuery.addEventListener("change", evaluate);
    return () => desktopQuery.removeEventListener("change", evaluate);
  }, [reducedMotion]);

  const shouldRender3D = canUseEnhanced3D && hasIntersected && !contextLost;

  return (
    <div ref={containerRef} data-hero-parallax className="h-full w-full">
      {shouldRender3D ? (
        <CanvasErrorBoundary fallback={<HeroFallback />}>
          <Suspense fallback={<HeroFallback />}>
            <LazyHeroScene
              active={isIntersecting}
              onContextLost={() => setContextLost(true)}
            />
          </Suspense>
        </CanvasErrorBoundary>
      ) : (
        <HeroFallback />
      )}
    </div>
  );
}
