import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { CanvasTexture, RepeatWrapping, SRGBColorSpace, type Group, type Mesh } from "three";
import { ZONES } from "@/lib/facility";
import { palette } from "@/lib/palette";
import { baySlot, CART, derive } from "@/lib/scenario";
import { useScenario } from "@/lib/scenario-store";

function concreteTexture(): CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const g = canvas.getContext("2d");
  if (g) {
    g.fillStyle = "#4a5c54";
    g.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 900; i += 1) {
      const v = 70 + ((i * 47) % 40);
      g.fillStyle = `rgba(${v},${v + 6},${v + 2},0.22)`;
      g.fillRect((i * 53) % 256, (i * 97) % 256, 2, 2);
    }
    g.strokeStyle = "rgba(16,22,20,0.85)";
    g.lineWidth = 3;
    for (let i = 0; i <= 256; i += 64) {
      g.beginPath();
      g.moveTo(i, 0);
      g.lineTo(i, 256);
      g.stroke();
      g.beginPath();
      g.moveTo(0, i);
      g.lineTo(256, i);
      g.stroke();
    }
  }
  const tex = new CanvasTexture(canvas);
  tex.colorSpace = SRGBColorSpace;
  tex.wrapS = RepeatWrapping;
  tex.wrapT = RepeatWrapping;
  tex.repeat.set(14, 10);
  return tex;
}

function stencil(label: string, color: string): CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 128;
  const g = canvas.getContext("2d");
  if (g) {
    g.clearRect(0, 0, 512, 128);
    g.fillStyle = color;
    g.font = "600 78px ui-monospace, monospace";
    g.fillText(label, 8, 96);
  }
  const tex = new CanvasTexture(canvas);
  tex.colorSpace = SRGBColorSpace;
  return tex;
}

function FloorMark({
  label,
  position,
  color,
  width = 3.4,
}: {
  label: string;
  position: [number, number, number];
  color: string;
  width?: number;
}) {
  const map = useMemo(() => stencil(label, color), [label, color]);
  return (
    <mesh position={position} rotation={[-Math.PI / 2, 0, 0]}>
      <planeGeometry args={[width, width * 0.28]} />
      <meshBasicMaterial map={map} transparent depthWrite={false} toneMapped={false} />
    </mesh>
  );
}

function Wall({ position, size }: { position: [number, number, number]; size: [number, number, number] }) {
  return (
    <mesh position={position} castShadow receiveShadow>
      <boxGeometry args={size} />
      <meshStandardMaterial color={palette.wall} roughness={0.86} metalness={0.02} />
    </mesh>
  );
}

export function Warehouse() {
  const concrete = useMemo(() => concreteTexture(), []);
  const hold = useRef<Mesh>(null);
  const volume = useRef<Mesh>(null);
  const posts = useRef<Group>(null);
  useFrame(() => {
    const d = derive(useScenario.getState().t);
    if (hold.current) hold.current.visible = d.holdVisible;
    if (posts.current) posts.current.visible = d.holdVisible;
    if (volume.current) volume.current.visible = d.block.hot;
  });

  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[1, 0, 8]} receiveShadow>
        <planeGeometry args={[78, 46]} />
        <meshStandardMaterial map={concrete} color={"#8a9a92"} roughness={0.48} metalness={0.22} />
      </mesh>
      {ZONES.map((zone) => (
        <mesh key={zone.id} position={[zone.x + zone.w / 2, 0.02, zone.z + zone.d / 2]} receiveShadow>
          <boxGeometry args={[zone.w, 0.03, zone.d]} />
          <meshStandardMaterial
            color={zone.kind === "lane" ? palette.laneLit : palette.slab}
            roughness={zone.kind === "lane" ? 0.42 : 0.7}
            metalness={zone.kind === "lane" ? 0.18 : 0.04}
          />
        </mesh>
      ))}
      <Wall position={[1, 1.7, -5.4]} size={[64, 3.4, 0.32]} />
      <Wall position={[1, 1.7, 24]} size={[64, 3.4, 0.32]} />
      <Wall position={[32.2, 1.7, 9.2]} size={[0.32, 3.4, 29.2]} />
      <Wall position={[-30.4, 1.7, -2.6]} size={[0.32, 3.4, 5.4]} />
      <Wall position={[-30.4, 1.7, 16.2]} size={[0.32, 3.4, 15.4]} />
      <mesh position={[-30.4, 3.15, 1.6]}>
        <boxGeometry args={[0.36, 0.28, 8.6]} />
        <meshStandardMaterial color={palette.ink} />
      </mesh>
      {[
        [-4.4, 6.15],
        [2.4, 6.15],
        [6.25, 6.15],
        [9.75, 6.15],
        [14.25, 6.15],
        [17.75, 6.15],
        [-4.4, 18.35],
        [2.4, 18.35],
        [6.25, 18.35],
        [9.75, 18.35],
        [14.25, 18.35],
        [17.75, 18.35],
        [20.3, 8.1],
        [28.7, 8.1],
      ].map(([x, z]) => (
        <mesh key={`${x}${z}`} position={[x, 1.7, z]} castShadow>
          <cylinderGeometry args={[0.11, 0.13, 3.4, 8]} />
          <meshStandardMaterial color={palette.pier} roughness={0.7} metalness={0.15} />
        </mesh>
      ))}
      {[8.4, 10.5, 12.6, 14.7, 16.8].map((z) => (
        <group key={z} position={[-1.15, 0, z]}>
          <mesh position={[-0.35, 1.15, 0]}>
            <boxGeometry args={[0.08, 2.3, 0.08]} />
            <meshStandardMaterial color={palette.ink} />
          </mesh>
          <mesh position={[0.35, 1.15, 0]}>
            <boxGeometry args={[0.08, 2.3, 0.08]} />
            <meshStandardMaterial color={palette.ink} />
          </mesh>
          {[0.6, 1.25, 1.9].map((y) => (
            <mesh key={y} position={[0, y, 0]}>
              <boxGeometry args={[0.78, 0.05, 0.7]} />
              <meshStandardMaterial color={palette.sage} roughness={0.8} />
            </mesh>
          ))}
        </group>
      ))}
      {Array.from({ length: 14 }, (_, i) => {
        const slot = baySlot(i);
        return (
          <mesh key={i} position={[slot.x, 0.045, slot.z]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[0.7, 0.9]} />
            <meshBasicMaterial color={palette.line} transparent opacity={0.9} />
          </mesh>
        );
      })}
      <FloorMark label="DOCK 4" position={[-22.2, 0.05, 8.3]} color={palette.sage} width={3.2} />
      <FloorMark label="AISLE 3" position={[8, 0.05, 6.55]} color={palette.sage} width={2.6} />
      <FloorMark label="AISLE 4" position={[16, 0.05, 6.55]} color={palette.sage} width={2.6} />
      <FloorMark label="BAY B" position={[24.6, 0.05, 17.6]} color={palette.paper} width={2.4} />
      <mesh ref={hold} position={[8, 0.06, 8]} rotation={[-Math.PI / 2, 0, 0]} visible={false}>
        <planeGeometry args={[3.05, 0.16]} />
        <meshBasicMaterial color={palette.signal} />
      </mesh>
      <group ref={posts} position={[8, 0, 8]} visible={false}>
        <mesh position={[-1.45, 0.55, 0]}>
          <cylinderGeometry args={[0.05, 0.05, 1.1, 8]} />
          <meshStandardMaterial color={palette.signal} emissive={palette.signal} emissiveIntensity={0.35} />
        </mesh>
        <mesh position={[1.45, 0.55, 0]}>
          <cylinderGeometry args={[0.05, 0.05, 1.1, 8]} />
          <meshStandardMaterial color={palette.signal} emissive={palette.signal} emissiveIntensity={0.35} />
        </mesh>
      </group>
      <mesh ref={volume} position={[CART.x, 0.95, CART.z]} visible={false}>
        <boxGeometry args={[3.05, 1.9, 4.4]} />
        <meshBasicMaterial color={palette.signal} transparent opacity={0.13} depthWrite={false} />
      </mesh>
      <group position={[-15.5, 0, -5]}>
        <mesh position={[0, 0.04, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.7, 20]} />
          <meshBasicMaterial color={palette.amber} />
        </mesh>
        <mesh position={[0, 0.7, 0]}>
          <boxGeometry args={[0.12, 1.3, 0.12]} />
          <meshStandardMaterial color={palette.ink} />
        </mesh>
      </group>
      {[
        [-8, 4, 3.15],
        [4, 4, 3.15],
        [18, 4, 3.15],
        [24, 13, 3.15],
      ].map(([x, z, y]) => (
        <group key={`${x}${z}`}>
          <mesh position={[x, y, z]}>
            <boxGeometry args={[1.4, 0.08, 0.18]} />
            <meshStandardMaterial color={palette.paper} emissive={palette.amber} emissiveIntensity={1.4} />
          </mesh>
          <pointLight position={[x, y - 0.6, z]} intensity={10} distance={8} color={palette.amber} />
        </group>
      ))}
    </group>
  );
}
