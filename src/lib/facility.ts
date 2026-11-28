import type { Derived, FocusId, Vec } from "@/lib/scenario";

export type Zone = {
  id: string;
  name: string;
  x: number;
  z: number;
  w: number;
  d: number;
  kind: "dock" | "lane" | "bay" | "pad";
};

export const ZONES: readonly Zone[] = [
  { id: "dock", name: "Receiving Dock 4", x: -28, z: -2, w: 11, d: 11, kind: "dock" },
  { id: "charger", name: "Charger C2", x: -18.2, z: -7.4, w: 4.4, d: 3.4, kind: "pad" },
  { id: "spine", name: "Spine", x: -17, z: 2, w: 39, d: 4, kind: "lane" },
  { id: "a1", name: "Aisle 1", x: -5.6, z: 6, w: 3.2, d: 12.4, kind: "lane" },
  { id: "a2", name: "Aisle 2", x: 0.4, z: 6, w: 3.2, d: 12.4, kind: "lane" },
  { id: "a3", name: "Aisle 3", x: 6.4, z: 6, w: 3.2, d: 12.4, kind: "lane" },
  { id: "a4", name: "Aisle 4", x: 14.4, z: 6, w: 3.2, d: 12.4, kind: "lane" },
  { id: "header", name: "North header", x: -5.6, z: 18.4, w: 30, d: 3.2, kind: "lane" },
  { id: "bay", name: "Assembly Bay B", x: 20.4, z: 8, w: 8.4, d: 10.4, kind: "bay" },
];

export const VIEW = { minX: -32, maxX: 34, minZ: -12, maxZ: 26 };

export type Shot = { px: number; py: number; pz: number; tx: number; ty: number; tz: number };

export const OPENING_SHOT: Shot = { px: -14.6, py: 1.62, pz: 9.6, tx: -23.4, ty: 1.05, tz: 3.4 };
export const FACILITY_SHOT: Shot = { px: -8, py: 24, pz: 30, tx: 2, ty: 0.2, tz: 8 };

function chase(subject: Vec, heading: number, back: number, side: number, ahead: number, aimY: number): Shot {
  const fx = Math.sin(heading);
  const fz = Math.cos(heading);
  const rx = -fz;
  const rz = fx;
  return {
    px: subject.x - fx * back + rx * side,
    py: 1.62,
    pz: subject.z - fz * back + rz * side,
    tx: subject.x + fx * ahead,
    ty: aimY,
    tz: subject.z + fz * ahead,
  };
}

/** Eye-height shots. The clock picks the subject; it does not invent a second timeline. */
export function floorShot(d: Derived, altitude: "floor" | "facility" = "floor"): Shot {
  if (altitude === "facility") return FACILITY_SHOT;
  const id = d.step.id;
  if (id === "order" || id === "release") return OPENING_SHOT;
  if (id === "haul" || id === "reroute") return chase(d.ev, d.ev.heading, 6.2, 3.6, 2.4, 0.85);
  if (id === "prestage" || id === "obstruct") {
    return { px: 0.4, py: 1.62, pz: 2.6, tx: 11.2, ty: 0.75, tz: 12.4 };
  }
  if (id === "verify") {
    return { px: 16.2, py: 1.62, pz: 15.2, tx: d.drone.x, ty: 2.05, tz: d.drone.z };
  }
  return { px: 14.8, py: 1.62, pz: 16.4, tx: 24.4, ty: 1.15, tz: 13.2 };
}

export function focusFrame(focus: FocusId, d: Derived, rack: number | null): Shot {
  if (focus === "facility") return floorShot(d);
  if (focus === "keel") return chase(d.ev, d.ev.heading, 4.8, 2.4, 0.4, 0.7);
  if (focus === "atlas") {
    return { px: d.atlas.x - 3.2, py: 1.62, pz: d.atlas.z + 3.4, tx: d.atlas.x, ty: 1.15, tz: d.atlas.z };
  }
  if (focus === "iris") {
    return { px: d.drone.x - 2.2, py: 1.62, pz: d.drone.z + 3.1, tx: d.drone.x, ty: Math.max(1.1, d.drone.y * 0.45), tz: d.drone.z };
  }
  if (focus === "block") {
    return { px: d.block.x - 3.4, py: 1.62, pz: d.block.z - 2.6, tx: d.block.x, ty: 0.9, tz: d.block.z };
  }
  const chosen = rack !== null ? d.racks[rack] : null;
  const x = chosen ? chosen.x : d.machines.racks.x;
  const z = chosen ? chosen.z : d.machines.racks.z;
  return { px: x + 2.2, py: 1.62, pz: z + 2.8, tx: x, ty: 1.05, tz: z };
}

export function project(p: Vec, width: number, height: number): { x: number; y: number } {
  const x = ((p.x - VIEW.minX) / (VIEW.maxX - VIEW.minX)) * width;
  const y = ((VIEW.maxZ - p.z) / (VIEW.maxZ - VIEW.minZ)) * height;
  return { x, y };
}
