import { useEffect, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import type { Group } from "three";

interface LatticeMeshProps {
  active: boolean;
}

function LatticeMesh({ active }: LatticeMeshProps) {
  const groupRef = useRef<Group>(null);

  useFrame((state, delta) => {
    if (!active || !groupRef.current) return;
    groupRef.current.rotation.y += delta * 0.14;
    const targetX = state.pointer.y * 0.18;
    const targetZ = -state.pointer.x * 0.14;
    groupRef.current.rotation.x += (targetX - groupRef.current.rotation.x) * 0.04;
    groupRef.current.rotation.z += (targetZ - groupRef.current.rotation.z) * 0.04;
  });

  return (
    <group ref={groupRef}>
      <mesh>
        <icosahedronGeometry args={[1.55, 1]} />
        <meshBasicMaterial
          color="#DCE4EE"
          wireframe
          transparent
          opacity={0.42}
        />
      </mesh>
      <mesh rotation={[Math.PI / 3, 0, Math.PI / 6]}>
        <torusGeometry args={[2.05, 0.015, 8, 48]} />
        <meshBasicMaterial color="#8E9BAE" transparent opacity={0.5} />
      </mesh>
      <mesh rotation={[-Math.PI / 4, Math.PI / 5, 0]}>
        <icosahedronGeometry args={[0.92, 0]} />
        <meshBasicMaterial
          color="#F2F4F8"
          wireframe
          transparent
          opacity={0.22}
        />
      </mesh>
    </group>
  );
}

interface HeroSceneProps {
  active: boolean;
  onContextLost: () => void;
}

export default function HeroScene({ active, onContextLost }: HeroSceneProps) {
  const canvasDomRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const dom = canvasDomRef.current;
    if (!dom) return;

    const handleLost = (event: Event) => {
      event.preventDefault();
      onContextLost();
    };

    dom.addEventListener("webglcontextlost", handleLost);
    return () => {
      dom.removeEventListener("webglcontextlost", handleLost);
    };
  }, [onContextLost]);

  return (
    <div
      aria-hidden="true"
      className="relative h-[280px] w-full overflow-hidden rounded-2xl border border-[rgba(220,228,238,0.12)] bg-[#0C0C0E]/90 architectural-grid-bg sm:h-[340px] lg:h-[420px]"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(220,228,238,0.14),rgba(142,155,174,0.07)_45%,transparent_75%)]" />
      <Canvas
        dpr={[1, 1.5]}
        frameloop={active ? "always" : "never"}
        camera={{ position: [0, 0, 5.0], fov: 42 }}
        gl={{ antialias: true, alpha: true, powerPreference: "default" }}
        onCreated={({ gl }) => {
          canvasDomRef.current = gl.domElement;
        }}
        style={{ width: "100%", height: "100%", display: "block" }}
      >
        <LatticeMesh active={active} />
      </Canvas>
      <div className="pointer-events-none absolute bottom-4 left-4 right-4 flex items-center justify-between font-mono text-[11px] text-[#8E9BAE]">
        <span>ARCH.LATTICE // INTERACTIVE</span>
        <span>01 — 04</span>
      </div>
    </div>
  );
}
