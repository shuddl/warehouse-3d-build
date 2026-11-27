import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { CanvasTexture, Color, SRGBColorSpace, type Group, type MeshStandardMaterial } from "three";
import { palette } from "@/lib/palette";
import { derive, rackLabel } from "@/lib/scenario";
import { useScenario } from "@/lib/scenario-store";

function plateTexture(label: string): CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 128;
  const g = canvas.getContext("2d");
  if (g) {
    g.fillStyle = palette.ink;
    g.fillRect(0, 0, 256, 128);
    g.fillStyle = palette.paper;
    g.font = "700 72px ui-monospace, monospace";
    g.fillText(label, 18, 86);
  }
  const tex = new CanvasTexture(canvas);
  tex.colorSpace = SRGBColorSpace;
  return tex;
}

export function KeelVisual() {
  const wheelRefs = useRef<Array<Group | null>>([]);
  const hitch = useRef<Group>(null);
  const beacon = useRef<MeshStandardMaterial>(null);
  useFrame(() => {
    const d = derive(useScenario.getState().t);
    const spin = d.ev.travel / 0.26;
    for (const wheel of wheelRefs.current) {
      if (wheel) wheel.rotation.x = spin;
    }
    if (hitch.current) hitch.current.position.z = -0.7 - d.ev.hitch * 0.1;
    if (beacon.current) beacon.current.emissiveIntensity = d.ev.travel > 0.2 ? 0.85 : 0.25;
  });
  const axles: Array<[number, number]> = [
    [0.48, 0.52],
    [-0.48, 0.52],
    [0.48, -0.36],
    [-0.48, -0.36],
  ];
  return (
    <group>
      <mesh position={[0, 0.36, 0.12]} castShadow>
        <boxGeometry args={[1.05, 0.32, 1.48]} />
        <meshStandardMaterial color={palette.paper} roughness={0.42} metalness={0.22} />
      </mesh>
      <mesh position={[0, 0.22, 0.12]}>
        <boxGeometry args={[1.16, 0.1, 1.62]} />
        <meshStandardMaterial color={palette.ink} roughness={0.7} metalness={0.1} />
      </mesh>
      <mesh position={[0, 0.58, 0.42]} castShadow>
        <boxGeometry args={[0.78, 0.32, 0.62]} />
        <meshStandardMaterial color={palette.ink} roughness={0.35} metalness={0.28} />
      </mesh>
      <mesh position={[0, 0.6, 0.74]}>
        <boxGeometry args={[0.7, 0.2, 0.06]} />
        <meshStandardMaterial color={palette.sage} roughness={0.2} metalness={0.05} />
      </mesh>
      <mesh position={[0, 0.78, 0.28]}>
        <boxGeometry args={[0.12, 0.1, 0.12]} />
        <meshStandardMaterial
          ref={beacon}
          color={palette.amber}
          emissive={palette.amber}
          emissiveIntensity={0.4}
          roughness={0.3}
        />
      </mesh>
      <mesh position={[0, 0.4, 0.88]}>
        <boxGeometry args={[0.92, 0.12, 0.16]} />
        <meshStandardMaterial color={palette.amber} emissive={palette.amber} emissiveIntensity={0.2} />
      </mesh>
      <mesh position={[0.54, 0.42, 0.1]}>
        <boxGeometry args={[0.04, 0.08, 1.2]} />
        <meshStandardMaterial color={palette.sage} />
      </mesh>
      <group ref={hitch} position={[0, 0.32, -0.7]}>
        <mesh>
          <boxGeometry args={[0.28, 0.08, 0.22]} />
          <meshStandardMaterial color={palette.amber} metalness={0.4} roughness={0.35} />
        </mesh>
        <mesh position={[0, 0.08, 0]}>
          <boxGeometry args={[0.08, 0.14, 0.08]} />
          <meshStandardMaterial color={palette.ink} />
        </mesh>
      </group>
      {axles.map(([x, z], i) => (
        <group
          key={`${x}${z}`}
          ref={(node) => {
            wheelRefs.current[i] = node;
          }}
          position={[x, 0.26, z]}
        >
          <mesh rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.26, 0.26, 0.16, 18]} />
            <meshStandardMaterial color={palette.ink} roughness={0.85} />
          </mesh>
          <mesh rotation={[0, 0, Math.PI / 2]} position={[x > 0 ? 0.09 : -0.09, 0, 0]}>
            <cylinderGeometry args={[0.12, 0.12, 0.04, 12]} />
            <meshStandardMaterial color={palette.sage} metalness={0.3} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function Arm({ side }: { side: 1 | -1 }) {
  const yaw = useRef<Group>(null);
  const shoulder = useRef<Group>(null);
  const elbow = useRef<Group>(null);
  useFrame(() => {
    const arm = derive(useScenario.getState().t).atlas;
    const spread = 0.22 + arm.open * 0.38;
    const pitch = -(0.2 + arm.open * 0.72 + arm.reach * 0.38);
    const bend = -(0.15 + arm.open * 0.45 + arm.reach * 0.55);
    if (yaw.current) yaw.current.rotation.y = side * spread;
    if (shoulder.current) shoulder.current.rotation.x = pitch;
    if (elbow.current) elbow.current.rotation.x = bend;
  });
  return (
    <group ref={yaw} position={[side * 0.34, 1.52, 0.06]}>
      <group ref={shoulder}>
        <mesh>
          <sphereGeometry args={[0.09, 16, 12]} />
          <meshStandardMaterial color={palette.ink} metalness={0.35} roughness={0.4} />
        </mesh>
        <mesh position={[0, -0.3, 0]} castShadow>
          <boxGeometry args={[0.1, 0.52, 0.11]} />
          <meshStandardMaterial color={palette.sage} roughness={0.4} metalness={0.16} />
        </mesh>
        <group ref={elbow} position={[0, -0.58, 0]}>
          <mesh>
            <sphereGeometry args={[0.07, 12, 10]} />
            <meshStandardMaterial color={palette.ink} />
          </mesh>
          <mesh position={[0, -0.24, 0]} castShadow>
            <boxGeometry args={[0.08, 0.42, 0.09]} />
            <meshStandardMaterial color={palette.paper} roughness={0.45} metalness={0.12} />
          </mesh>
          <mesh position={[0, -0.48, 0.05]}>
            <boxGeometry args={[0.14, 0.05, 0.08]} />
            <meshStandardMaterial color={palette.ink} />
          </mesh>
          <mesh position={[0.045, -0.54, 0.07]}>
            <boxGeometry args={[0.02, 0.1, 0.025]} />
            <meshStandardMaterial color={palette.ink} />
          </mesh>
          <mesh position={[-0.045, -0.54, 0.07]}>
            <boxGeometry args={[0.02, 0.1, 0.025]} />
            <meshStandardMaterial color={palette.ink} />
          </mesh>
        </group>
      </group>
    </group>
  );
}

export function AtlasVisual() {
  return (
    <group>
      <mesh position={[0, 0.1, 0]} receiveShadow>
        <cylinderGeometry args={[0.46, 0.5, 0.2, 20]} />
        <meshStandardMaterial color={palette.ink} roughness={0.55} metalness={0.2} />
      </mesh>
      <mesh position={[0, 0.62, 0]} castShadow>
        <cylinderGeometry args={[0.16, 0.18, 0.9, 16]} />
        <meshStandardMaterial color={palette.paper} roughness={0.4} metalness={0.18} />
      </mesh>
      <mesh position={[0, 1.22, 0]} castShadow>
        <boxGeometry args={[0.7, 0.46, 0.42]} />
        <meshStandardMaterial color={palette.paper} roughness={0.48} metalness={0.1} />
      </mesh>
      <mesh position={[0, 1.22, 0.22]}>
        <boxGeometry args={[0.36, 0.22, 0.04]} />
        <meshStandardMaterial color={palette.ink} />
      </mesh>
      <mesh position={[0, 1.58, 0]}>
        <boxGeometry args={[0.28, 0.22, 0.24]} />
        <meshStandardMaterial color={palette.ink} metalness={0.3} roughness={0.35} />
      </mesh>
      <mesh position={[0.08, 1.6, 0.13]}>
        <boxGeometry args={[0.06, 0.05, 0.04]} />
        <meshStandardMaterial color={palette.sage} emissive={palette.sage} emissiveIntensity={0.4} />
      </mesh>
      <Arm side={-1} />
      <Arm side={1} />
    </group>
  );
}

export function IrisVisual() {
  const rotors = useRef<Group>(null);
  const gimbal = useRef<Group>(null);
  const spin = useRef(0);
  const lens = useRef<MeshStandardMaterial>(null);
  useFrame((_, dt) => {
    const state = useScenario.getState();
    const d = derive(state.t);
    const airborne = d.drone.y > 2;
    const scanning = d.step.id === "verify";
    if (rotors.current) {
      if (!state.reducedMotion && airborne) spin.current += Math.min(dt, 0.05) * 26;
      rotors.current.rotation.y = state.reducedMotion || !airborne ? 0 : spin.current;
    }
    if (gimbal.current) gimbal.current.rotation.x = scanning ? 1.05 : airborne ? 0.35 : 0.1;
    if (lens.current) {
      lens.current.emissive.set(scanning ? palette.amber : palette.sage);
      lens.current.emissiveIntensity = scanning ? 0.8 : 0.15;
    }
  });
  return (
    <group>
      <mesh castShadow>
        <sphereGeometry args={[0.22, 20, 14]} />
        <meshStandardMaterial color={palette.paper} roughness={0.35} metalness={0.2} />
      </mesh>
      <mesh scale={[1.35, 0.45, 1]}>
        <sphereGeometry args={[0.2, 16, 12]} />
        <meshStandardMaterial color={palette.ink} roughness={0.4} metalness={0.25} />
      </mesh>
      <group ref={gimbal} position={[0, -0.16, 0.08]}>
        <mesh>
          <sphereGeometry args={[0.07, 12, 10]} />
          <meshStandardMaterial color={palette.ink} />
        </mesh>
        <mesh position={[0, -0.02, 0.08]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.035, 0.045, 0.08, 12]} />
          <meshStandardMaterial ref={lens} color={palette.sage} emissive={palette.sage} emissiveIntensity={0.2} />
        </mesh>
      </group>
      <group ref={rotors}>
        {[
          [0.46, 0.46],
          [-0.46, 0.46],
          [0.46, -0.46],
          [-0.46, -0.46],
        ].map(([x, z]) => (
          <mesh key={`${x}${z}`} position={[x, 0.045, z]}>
            <cylinderGeometry args={[0.18, 0.18, 0.018, 16]} />
            <meshStandardMaterial color={palette.ink} transparent opacity={0.88} />
          </mesh>
        ))}
      </group>
      {[
        [0.46, 0.46],
        [-0.46, 0.46],
        [0.46, -0.46],
        [-0.46, -0.46],
      ].map(([x, z]) => (
        <group key={`arm${x}${z}`}>
          <mesh position={[x / 2, 0.02, z / 2]} rotation={[0, Math.atan2(x, z), 0]}>
            <boxGeometry args={[0.045, 0.03, Math.hypot(x, z)]} />
            <meshStandardMaterial color={palette.sage} />
          </mesh>
          <mesh position={[x, 0.02, z]}>
            <cylinderGeometry args={[0.05, 0.05, 0.06, 10]} />
            <meshStandardMaterial color={palette.paper} />
          </mesh>
        </group>
      ))}
      <mesh position={[0.12, -0.2, 0.08]} rotation={[0, 0, 0.2]}>
        <boxGeometry args={[0.02, 0.16, 0.28]} />
        <meshStandardMaterial color={palette.ink} />
      </mesh>
      <mesh position={[-0.12, -0.2, 0.08]} rotation={[0, 0, -0.2]}>
        <boxGeometry args={[0.02, 0.16, 0.28]} />
        <meshStandardMaterial color={palette.ink} />
      </mesh>
    </group>
  );
}

export function RackVisual({ index }: { index: number }) {
  const plate = useMemo(() => plateTexture(rackLabel(index)), [index]);
  const lamp = useRef<MeshStandardMaterial>(null);
  const skirt = useRef<MeshStandardMaterial>(null);
  const ink = useMemo(() => new Color(), []);
  useFrame(() => {
    const rack = derive(useScenario.getState().t).racks[index];
    const lampMat = lamp.current;
    const skirtMat = skirt.current;
    if (!lampMat || !skirtMat || !rack) return;
    if (rack.tone === "moving") {
      lampMat.color.set(palette.amber);
      lampMat.emissive.set(palette.amber);
      lampMat.emissiveIntensity = 0.75;
      skirtMat.color.set(palette.amber);
    } else if (rack.tone === "verified") {
      lampMat.color.set(palette.paper);
      lampMat.emissive.set(palette.amber);
      lampMat.emissiveIntensity = 0.55;
      skirtMat.color.set(palette.sage);
    } else if (rack.tone === "placed") {
      lampMat.color.set(palette.sage);
      lampMat.emissive.set(palette.sage);
      lampMat.emissiveIntensity = 0.3;
      skirtMat.color.set(palette.sage);
    } else {
      lampMat.color.set(palette.sage);
      lampMat.emissive.set(ink.set("#000000"));
      lampMat.emissiveIntensity = 0;
      skirtMat.color.set(palette.ink);
    }
  });
  return (
    <group>
      <mesh position={[0, 1.02, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.66, 1.96, 0.8]} />
        <meshStandardMaterial color={palette.paper} roughness={0.62} metalness={0.08} />
      </mesh>
      <mesh position={[0, 1.05, 0.34]}>
        <boxGeometry args={[0.5, 1.7, 0.04]} />
        <meshStandardMaterial color={palette.ink} roughness={0.4} metalness={0.25} />
      </mesh>
      {[0.45, 0.15, -0.15, -0.45, -0.75].map((y) => (
        <mesh key={y} position={[0, 1.15 + y, 0.37]}>
          <boxGeometry args={[0.42, 0.035, 0.02]} />
          <meshStandardMaterial color={palette.sage} roughness={0.5} />
        </mesh>
      ))}
      <mesh position={[0, 0.08, 0]}>
        <boxGeometry args={[0.7, 0.06, 0.84]} />
        <meshStandardMaterial ref={skirt} color={palette.ink} />
      </mesh>
      {[
        [0.24, 0.28],
        [-0.24, 0.28],
        [0.24, -0.28],
        [-0.24, -0.28],
      ].map(([x, z]) => (
        <mesh key={`${x}${z}`} position={[x, 0.06, z]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.05, 0.05, 0.06, 10]} />
          <meshStandardMaterial color={palette.ink} />
        </mesh>
      ))}
      <mesh position={[0, 1.35, 0.405]}>
        <planeGeometry args={[0.42, 0.2]} />
        <meshBasicMaterial map={plate} toneMapped={false} />
      </mesh>
      <mesh position={[0, 2.02, 0]}>
        <boxGeometry args={[0.12, 0.06, 0.12]} />
        <meshStandardMaterial ref={lamp} color={palette.sage} emissive={palette.sage} emissiveIntensity={0} />
      </mesh>
    </group>
  );
}

export function CartVisual() {
  const body = useRef<MeshStandardMaterial>(null);
  const lamp = useRef<MeshStandardMaterial>(null);
  useFrame(() => {
    const hot = derive(useScenario.getState().t).block.hot;
    if (body.current) {
      body.current.color.set(hot ? palette.signal : palette.sage);
      body.current.emissive.set(hot ? palette.signal : "#000000");
      body.current.emissiveIntensity = hot ? 0.28 : 0;
    }
    if (lamp.current) {
      lamp.current.color.set(hot ? palette.signal : palette.sage);
      lamp.current.emissive.set(hot ? palette.signal : "#000000");
      lamp.current.emissiveIntensity = hot ? 0.9 : 0.05;
    }
  });
  return (
    <group>
      <mesh position={[0, 0.42, 0]} castShadow>
        <boxGeometry args={[0.85, 0.55, 1.25]} />
        <meshStandardMaterial ref={body} color={palette.sage} roughness={0.62} />
      </mesh>
      <mesh position={[0, 0.74, -0.15]}>
        <boxGeometry args={[0.7, 0.16, 0.7]} />
        <meshStandardMaterial color={palette.ink} />
      </mesh>
      <mesh position={[0, 0.78, 0.42]}>
        <boxGeometry args={[0.55, 0.22, 0.28]} />
        <meshStandardMaterial color={palette.paper} />
      </mesh>
      <mesh position={[0, 1.15, -0.48]}>
        <boxGeometry args={[0.08, 0.9, 0.08]} />
        <meshStandardMaterial color={palette.ink} />
      </mesh>
      <mesh position={[0, 1.62, -0.48]}>
        <sphereGeometry args={[0.1, 12, 10]} />
        <meshStandardMaterial ref={lamp} color={palette.sage} emissive={palette.sage} emissiveIntensity={0.05} />
      </mesh>
      {[
        [0.32, 0.4],
        [-0.32, 0.4],
        [0.32, -0.4],
        [-0.32, -0.4],
      ].map(([x, z]) => (
        <mesh key={`${x}${z}`} position={[x, 0.1, z]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.1, 0.1, 0.08, 12]} />
          <meshStandardMaterial color={palette.ink} />
        </mesh>
      ))}
    </group>
  );
}
