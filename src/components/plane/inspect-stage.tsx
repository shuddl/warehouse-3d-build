import { memo, useEffect, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { palette } from "@/lib/palette";
import type { MachineId } from "@/lib/scenario";
import { useScenario } from "@/lib/scenario-store";
import { AtlasVisual, CartVisual, IrisVisual, KeelVisual, RackVisual } from "@/components/plane/rigs";

function Subject({ kind, rack }: { kind: MachineId; rack: number | null }) {
  if (kind === "keel") return <KeelVisual />;
  if (kind === "atlas") return <AtlasVisual />;
  if (kind === "iris") return <IrisVisual />;
  if (kind === "block") return <CartVisual />;
  return <RackVisual index={rack ?? 0} />;
}

function InspectCamera({ kind }: { kind: MachineId }) {
  const controls = useRef<OrbitControlsImpl>(null);
  const grabbed = useRef(false);
  useFrame(() => {
    const orbit = controls.current;
    if (!orbit) return;
    const reduced = useScenario.getState().reducedMotion;
    orbit.autoRotate = !reduced && !grabbed.current;
  });
  const distance = kind === "atlas" || kind === "racks" ? 3.5 : kind === "keel" ? 3.1 : 2.5;
  const aim = kind === "atlas" ? 1.05 : kind === "racks" ? 1 : kind === "iris" ? 0.15 : 0.45;
  return (
    <OrbitControls
      ref={controls}
      makeDefault
      enablePan={false}
      autoRotate
      autoRotateSpeed={0.7}
      enableDamping
      dampingFactor={0.08}
      minPolarAngle={0.25}
      maxPolarAngle={Math.PI / 1.85}
      minDistance={1.35}
      maxDistance={7}
      target={[0, aim, 0]}
      onStart={() => {
        grabbed.current = true;
      }}
      onEnd={() => {
        grabbed.current = false;
      }}
    />
  );
}

export const InspectStage = memo(function InspectStage({
  kind,
  rack,
}: {
  kind: MachineId;
  rack: number | null;
}) {
  const lock = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = lock.current;
    if (!el) return;
    const onWheel = (event: WheelEvent) => event.preventDefault();
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, []);
  const distance = kind === "atlas" || kind === "racks" ? 3.5 : kind === "keel" ? 3.1 : 2.5;
  const aim = kind === "atlas" ? 1.05 : kind === "racks" ? 1 : kind === "iris" ? 0.15 : 0.45;
  return (
    <div
      ref={lock}
      data-vaul-no-drag
      data-testid="inspect-stage"
      className="inspect-stage relative h-56 w-full bg-ink"
      onPointerDown={(event) => event.stopPropagation()}
    >
      <Canvas
        key={`${kind}-${rack ?? "n"}`}
        camera={{ position: [distance * 0.72, aim + 0.85, distance], fov: 34, near: 0.05, far: 40 }}
        dpr={[1, 1.35]}
        gl={{ antialias: true }}
        onCreated={({ gl }) => gl.setClearColor(palette.ink)}
      >
        <color attach="background" args={[palette.ink]} />
        <hemisphereLight args={[palette.paper, palette.slab, 1.05]} />
        <directionalLight position={[3, 5, 2]} intensity={2.4} color={palette.paper} />
        <directionalLight position={[-2, 3, 3]} intensity={0.7} color={palette.paper} />
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
          <circleGeometry args={[1.8, 40]} />
          <meshStandardMaterial color={palette.floor} roughness={0.9} />
        </mesh>
        <Subject kind={kind} rack={rack} />
        <InspectCamera kind={kind} />
      </Canvas>
      <p className="pointer-events-none absolute right-3 bottom-2 left-3 font-mono text-xs text-sage">
        Drag to orbit. The floor camera and the clock do not move.
      </p>
    </div>
  );
});
