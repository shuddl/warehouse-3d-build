import { Component, useEffect, useMemo, useRef, type ReactNode } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { BoxGeometry, MeshBasicMaterial, Object3D, PCFShadowMap, Vector3, type Group, type InstancedMesh, type Mesh } from "three";
import { OPENING_SHOT, floorShot, focusFrame, type Shot } from "@/lib/facility";
import { palette } from "@/lib/palette";
import { ATLAS, CART, PERCH, derive, type PathKind, type Vec } from "@/lib/scenario";
import { useScenario } from "@/lib/scenario-store";
import { AtlasVisual, CartVisual, IrisVisual, KeelVisual, RackVisual } from "@/components/plane/rigs";
import { Warehouse } from "@/components/plane/warehouse";

declare global {
  interface Window {
    __shuddl?: {
      cam: [number, number, number];
      target: [number, number, number];
      t: number;
      playing: boolean;
      inspected: string | null;
      rack: number | null;
      follow: boolean;
      posted: boolean;
      proofMet: number;
      step: string;
      withdrawn: boolean;
    };
  }
}

type Seg = { mx: number; mz: number; rot: number; len: number; width: number; y: number };

const KIND: Record<PathKind, { color: string; opacity: number; width: number; y: number; dashed: boolean }> = {
  simulated: { color: palette.amber, opacity: 0.95, width: 0.42, y: 0.07, dashed: false },
  predicted: { color: palette.amber, opacity: 0.9, width: 0.16, y: 0.085, dashed: true },
  proposed: { color: palette.signal, opacity: 0.95, width: 0.22, y: 0.1, dashed: true },
  rejected: { color: palette.sage, opacity: 0.72, width: 0.16, y: 0.06, dashed: true },
};

const MAX_SEGS = 120;

function resample(points: Vec[], step: number): Vec[] {
  const out: Vec[] = [];
  if (points.length === 0) return out;
  out.push(points[0]);
  let traveled = 0;
  let cursor = step;
  for (let i = 1; i < points.length && out.length < 240; i++) {
    const a = points[i - 1];
    const b = points[i];
    const len = Math.hypot(b.x - a.x, b.z - a.z);
    if (len < 1e-4) continue;
    while (cursor <= traveled + len + 1e-6 && out.length < 240) {
      const u = Math.min(1, Math.max(0, (cursor - traveled) / len));
      out.push({ x: a.x + (b.x - a.x) * u, z: a.z + (b.z - a.z) * u });
      cursor += step;
    }
    traveled += len;
  }
  return out;
}

function toSegs(points: Vec[], kind: PathKind): Seg[] {
  const style = KIND[kind];
  const segs: Seg[] = [];
  const push = (x1: number, z1: number, x2: number, z2: number) => {
    const dx = x2 - x1;
    const dz = z2 - z1;
    const len = Math.hypot(dx, dz);
    if (len < 0.08) return;
    segs.push({
      mx: (x1 + x2) / 2,
      mz: (z1 + z2) / 2,
      rot: Math.atan2(dx, dz),
      len,
      width: style.width,
      y: style.y,
    });
  };
  if (!style.dashed) {
    for (let i = 1; i < points.length; i++) push(points[i - 1].x, points[i - 1].z, points[i].x, points[i].z);
    return segs;
  }
  const pts = resample(points, 0.85);
  for (let i = 0; i + 1 < pts.length; i += 2) push(pts[i].x, pts[i].z, pts[i + 1].x, pts[i + 1].z);
  return segs;
}

function PathRibbon({ kind }: { kind: PathKind }) {
  const ref = useRef<InstancedMesh>(null);
  const dummy = useMemo(() => new Object3D(), []);
  const geometry = useMemo(() => new BoxGeometry(1, 0.035, 1), []);
  const material = useMemo(
    () =>
      new MeshBasicMaterial({
        color: KIND[kind].color,
        transparent: true,
        opacity: KIND[kind].opacity,
        depthWrite: false,
      }),
    [kind],
  );

  useFrame(() => {
    const mesh = ref.current;
    if (!mesh) return;
    const layers = derive(useScenario.getState().t).layers.filter((layer) => layer.kind === kind);
    const segs = layers.flatMap((layer) => toSegs(layer.points, kind)).slice(0, MAX_SEGS);
    for (let i = 0; i < MAX_SEGS; i++) {
      const seg = segs[i];
      if (!seg) {
        dummy.position.set(0, -2, 0);
        dummy.scale.set(0, 0, 0);
      } else {
        dummy.position.set(seg.mx, seg.y, seg.mz);
        dummy.rotation.set(0, seg.rot, 0);
        dummy.scale.set(seg.width, 1, seg.len);
      }
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  });

  return <instancedMesh ref={ref} args={[geometry, material, MAX_SEGS]} frustumCulled={false} />;
}

function tapHandlers(select: () => void) {
  let x = 0;
  let y = 0;
  return {
    onPointerDown: (event: { stopPropagation: () => void; nativeEvent: { clientX: number; clientY: number } }) => {
      event.stopPropagation();
      x = event.nativeEvent.clientX;
      y = event.nativeEvent.clientY;
    },
    onPointerUp: (event: { stopPropagation: () => void; nativeEvent: { clientX: number; clientY: number } }) => {
      event.stopPropagation();
      if (Math.hypot(event.nativeEvent.clientX - x, event.nativeEvent.clientY - y) < 8) select();
    },
    onPointerOver: (event: { stopPropagation: () => void }) => {
      event.stopPropagation();
      document.body.style.cursor = "pointer";
    },
    onPointerOut: () => {
      document.body.style.cursor = "";
    },
  };
}

function YardEv() {
  const ref = useRef<Group>(null);
  useFrame(() => {
    const group = ref.current;
    if (!group) return;
    const ev = derive(useScenario.getState().t).ev;
    group.position.set(ev.x, 0, ev.z);
    group.rotation.y = ev.heading;
  });
  return (
    <group ref={ref} {...tapHandlers(() => useScenario.getState().setInspected("keel"))}>
      <KeelVisual />
    </group>
  );
}

function Racks() {
  return (
    <group>
      {Array.from({ length: 14 }, (_, index) => (
        <RackWorld key={index} index={index} />
      ))}
    </group>
  );
}

function RackWorld({ index }: { index: number }) {
  const ref = useRef<Group>(null);
  useFrame(() => {
    const group = ref.current;
    if (!group) return;
    const rack = derive(useScenario.getState().t).racks[index];
    group.position.set(rack.x, 0, rack.z);
    group.rotation.y = rack.heading;
  });
  return (
    <group ref={ref} {...tapHandlers(() => useScenario.getState().setRack(index))}>
      <RackVisual index={index} />
    </group>
  );
}

function Atlas() {
  return (
    <group
      position={[ATLAS.x, 0, ATLAS.z]}
      rotation={[0, -Math.PI / 2, 0]}
      {...tapHandlers(() => useScenario.getState().setInspected("atlas"))}
    >
      <AtlasVisual />
    </group>
  );
}

function Drone() {
  const ref = useRef<Group>(null);
  useFrame(() => {
    const group = ref.current;
    if (!group) return;
    const drone = derive(useScenario.getState().t).drone;
    group.position.set(drone.x, drone.y, drone.z);
  });
  return (
    <group ref={ref} {...tapHandlers(() => useScenario.getState().setInspected("iris"))}>
      <IrisVisual />
    </group>
  );
}

function Cart() {
  return (
    <group position={[CART.x, 0, CART.z]} {...tapHandlers(() => useScenario.getState().setInspected("block"))}>
      <CartVisual />
    </group>
  );
}

function Perch() {
  return (
    <mesh position={[PERCH.x, 0.55, PERCH.z]}>
      <cylinderGeometry args={[0.08, 0.12, 1.1, 8]} />
      <meshStandardMaterial color={palette.ink} />
    </mesh>
  );
}

function Selection() {
  const ref = useRef<Mesh>(null);
  useFrame(() => {
    const mesh = ref.current;
    if (!mesh) return;
    const state = useScenario.getState();
    if (!state.inspected) {
      mesh.visible = false;
      return;
    }
    const d = derive(state.t);
    const spot =
      state.inspected === "racks" && state.rack !== null
        ? d.racks[state.rack]
        : d.machines[state.inspected];
    mesh.visible = true;
    mesh.position.set(spot.x, 0.08, spot.z);
    const scale = state.inspected === "racks" ? 0.72 : state.inspected === "iris" ? 0.85 : 1.15;
    mesh.scale.set(scale, scale, 1);
  });
  return (
    <mesh ref={ref} rotation={[-Math.PI / 2, 0, 0]} visible={false}>
      <ringGeometry args={[0.85, 0.98, 40]} />
      <meshBasicMaterial color={palette.amber} transparent opacity={0.95} />
    </mesh>
  );
}

type ControlsLike = {
  target: Vector3;
  update: () => void;
  enableDamping: boolean;
  addEventListener: (type: string, fn: () => void) => void;
  removeEventListener: (type: string, fn: () => void) => void;
};

function applyShot(camera: { position: Vector3 }, controls: ControlsLike, shot: Shot) {
  camera.position.set(shot.px, shot.py, shot.pz);
  controls.target.set(shot.tx, shot.ty, shot.tz);
}

function FloorCamera() {
  const camera = useThree((s) => s.camera);
  const controls = useThree((s) => s.controls) as unknown as ControlsLike | null;
  const userDown = useRef(false);
  const userMoved = useRef(false);
  const applying = useRef(false);
  const lookSeen = useRef(0);
  const desiredP = useMemo(() => new Vector3(), []);
  const desiredT = useMemo(() => new Vector3(), []);
  const fromP = useMemo(() => new Vector3(), []);
  const fromT = useMemo(() => new Vector3(), []);
  const toP = useMemo(() => new Vector3(), []);
  const toT = useMemo(() => new Vector3(), []);
  const tween = useRef<{ u: number } | null>(null);

  useEffect(() => {
    if (!controls) return;
    const start = () => {
      userDown.current = true;
      userMoved.current = false;
    };
    const change = () => {
      if (userDown.current && !applying.current) userMoved.current = true;
    };
    const end = () => {
      if (userMoved.current) {
        tween.current = null;
        useScenario.getState().setFollow(false);
      }
      userDown.current = false;
    };
    controls.addEventListener("start", start);
    controls.addEventListener("change", change);
    controls.addEventListener("end", end);
    return () => {
      controls.removeEventListener("start", start);
      controls.removeEventListener("change", change);
      controls.removeEventListener("end", end);
    };
  }, [controls]);

  useFrame((_, dt) => {
    if (!controls) return;
    const state = useScenario.getState();
    const d = derive(state.t);
    const capped = Math.min(dt, 0.05);
    if (state.lookN !== lookSeen.current && state.lookAt) {
      lookSeen.current = state.lookN;
      const frame = focusFrame(state.lookAt, d, state.rack);
      if (state.reducedMotion) {
        applying.current = true;
        applyShot(camera, controls, frame);
        applying.current = false;
        tween.current = null;
      } else {
        fromP.copy(camera.position);
        fromT.copy(controls.target);
        toP.set(frame.px, frame.py, frame.pz);
        toT.set(frame.tx, frame.ty, frame.tz);
        tween.current = { u: 0 };
      }
    }
    controls.enableDamping = !state.reducedMotion && !state.follow && !tween.current;
    if (userDown.current) {
      controls.update();
    } else if (state.follow) {
      tween.current = null;
      const frame = floorShot(d, state.altitude);
      applying.current = true;
      if (state.reducedMotion) {
        applyShot(camera, controls, frame);
      } else {
        desiredP.set(frame.px, frame.py, frame.pz);
        desiredT.set(frame.tx, frame.ty, frame.tz);
        const dist = camera.position.distanceTo(desiredP);
        const k = 1 - Math.exp(-capped * (dist > 6 ? 8 : 2.5));
        camera.position.lerp(desiredP, k);
        controls.target.lerp(desiredT, k);
      }
      controls.update();
      applying.current = false;
    } else if (tween.current) {
      tween.current.u = Math.min(1, tween.current.u + capped / 0.75);
      const eased = 1 - (1 - tween.current.u) ** 3;
      applying.current = true;
      camera.position.lerpVectors(fromP, toP, eased);
      controls.target.lerpVectors(fromT, toT, eased);
      controls.update();
      applying.current = false;
      if (tween.current.u >= 1) tween.current = null;
    } else {
      controls.target.x = Math.min(32, Math.max(-30, controls.target.x));
      controls.target.z = Math.min(24, Math.max(-8, controls.target.z));
      controls.target.y = Math.min(2.4, Math.max(0.4, controls.target.y));
      controls.update();
    }
    if (camera.position.y < 0.45) {
      camera.position.y = 0.45;
      controls.update();
    }
    const met = d.proof.reduce((n, item) => n + (item.met ? 1 : 0), 0);
    window.__shuddl = {
      cam: [camera.position.x, camera.position.y, camera.position.z],
      target: [controls.target.x, controls.target.y, controls.target.z],
      t: state.t,
      playing: state.playing,
      inspected: state.inspected,
      rack: state.rack,
      follow: state.follow,
      posted: d.posted,
      proofMet: met,
      step: d.step.id,
      withdrawn: d.layers.some((layer) => layer.kind === "rejected"),
    };
  });

  return (
    <OrbitControls
      makeDefault
      enablePan={false}
      enableDamping
      dampingFactor={0.08}
      minPolarAngle={0.42}
      maxPolarAngle={Math.PI / 2 - 0.04}
      minDistance={2.4}
      maxDistance={46}
      target={[OPENING_SHOT.tx, OPENING_SHOT.ty, OPENING_SHOT.tz]}
    />
  );
}

class Boundary extends Component<{ children: ReactNode; onFail: () => void }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError(): { failed: boolean } {
    return { failed: true };
  }
  componentDidCatch(): void {
    this.props.onFail();
  }
  render() {
    if (this.state.failed) return null;
    return this.props.children;
  }
}

export function CanvasView({ onReady, onFail }: { onReady: () => void; onFail: () => void }) {
  return (
    <Boundary onFail={onFail}>
      <div className="absolute inset-0 z-0 touch-none">
        <Canvas
          shadows
          camera={{ position: [OPENING_SHOT.px, OPENING_SHOT.py, OPENING_SHOT.pz], fov: 48, near: 0.1, far: 180 }}
          dpr={[1, 1.5]}
          gl={{ antialias: true, powerPreference: "high-performance" }}
          onCreated={({ gl }) => {
            gl.setClearColor("#0c1411");
            gl.shadowMap.type = PCFShadowMap;
            gl.toneMappingExposure = 1.28;
            onReady();
          }}
        >
          <color attach="background" args={["#0c1411"]} />
          <fog attach="fog" args={["#0c1411", 16, 62]} />
          <hemisphereLight args={["#c5d5cc", "#1c2823", 0.45]} />
          <ambientLight intensity={0.18} />
          <directionalLight
            position={[18, 26, 8]}
            intensity={2.1}
            color={"#f4efe4"}
            castShadow
            shadow-mapSize-width={1024}
            shadow-mapSize-height={1024}
            shadow-camera-near={2}
            shadow-camera-far={80}
            shadow-camera-left={-32}
            shadow-camera-right={32}
            shadow-camera-top={32}
            shadow-camera-bottom={-32}
          />
          <directionalLight position={[-20, 12, -8]} intensity={0.85} color={"#7f9e96"} />
          <pointLight position={[-21, 3.4, 4]} intensity={18} distance={16} color={palette.amber} />
          <pointLight position={[25, 4.2, 13]} intensity={14} distance={14} color={palette.paper} />
          <Warehouse />
          <PathRibbon kind="rejected" />
          <PathRibbon kind="predicted" />
          <PathRibbon kind="proposed" />
          <PathRibbon kind="simulated" />
          <Racks />
          <Cart />
          <Atlas />
          <YardEv />
          <Drone />
          <Perch />
          <Selection />
          <FloorCamera />
        </Canvas>
      </div>
    </Boundary>
  );
}
