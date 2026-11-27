/**
 * Single scenario clock for the night-shift walkthrough.
 * Step index, elapsed time, machine poses, path layers, and proof
 * are all derived from `t`. Nothing else is allowed to invent a position.
 */

export const DURATION = 4080;
/** Scenario-seconds advanced per wall-clock second while playing. */
export const PLAYBACK = 48;
export const RACK_COUNT = 14;
const GAP = 1.2;

export type Vec = { x: number; z: number };
export type PathKind = "simulated" | "predicted" | "proposed" | "rejected";
export type MachineId = "keel" | "atlas" | "iris" | "racks" | "block";
export type FocusId = "facility" | MachineId;
export type RackTone = "parked" | "moving" | "placed" | "verified";

export type StepId =
  | "order"
  | "release"
  | "haul"
  | "prestage"
  | "obstruct"
  | "reroute"
  | "place"
  | "verify"
  | "post";

export type Step = {
  id: StepId;
  start: number;
  end: number;
  kicker: string;
  title: string;
  short: string;
  what: string;
  why: string;
};

export const STEPS: readonly Step[] = [
  {
    id: "order",
    start: 0,
    end: 240,
    kicker: "01",
    title: "Work order arrives",
    short: "Order",
    what: "WO-8841 lands on the simulated control plane for a night-shift move: fourteen 42U racks, Receiving Dock 4 to Assembly Bay B. Nothing is released, so nothing rolls.",
    why: "The order is the clock’s zero. Machines stay where the shift left them until the plane accepts the work.",
  },
  {
    id: "release",
    start: 240,
    end: 720,
    kicker: "02",
    title: "Predicted path, then couple",
    short: "Predict",
    what: "The plane releases the move and draws a predicted path: Dock 4, along the spine, north up Aisle 3, east on the north header, into Bay B. KEEL-07 leaves charger C2 and couples the lead rack.",
    why: "Bay B is entered from the north header, not the spine. Aisle 3 is the shortest jog that reaches that door. The dotted path is a prediction — the train has not traveled it.",
  },
  {
    id: "haul",
    start: 720,
    end: 1620,
    kicker: "03",
    title: "The yard EV takes the train",
    short: "Haul",
    what: "KEEL-07, an autonomous yard EV, draws R-01 through R-14 east. The solid trace is simulated floor activity. The dotted trace ahead is still only the prediction.",
    why: "The tug is the only machine that moves the racks between zones. The manipulator and the drone do not share this leg.",
  },
  {
    id: "prestage",
    start: 1620,
    end: 2040,
    kicker: "04",
    title: "Manipulator prepares the bay",
    short: "Pre-stage",
    what: "The train holds at the Aisle 3 mouth, south of the hold line. ATLAS-2, the dual-arm manipulator, unfolds at Assembly Bay B. IRIS-4 lifts to a holding orbit. It is not inspecting yet.",
    why: "Staging starts before the train arrives so the bay can receive. An orbit is not proof — the drone has not read a rack.",
  },
  {
    id: "obstruct",
    start: 2040,
    end: 2220,
    kicker: "05",
    title: "Aisle 3 is blocked",
    short: "Block",
    what: "The aisle volume reports a maintenance cart in Aisle 3 span B, north of the hold line. KEEL-07 stays put. The predicted continuation is withdrawn. A proposed path appears through Aisle 4.",
    why: "The cart occupies the predicted span. The proposal keeps Bay B and WO-8841, turns the train back to the spine, and uses Aisle 4, which is clear. It is not the route until the next step commits it.",
  },
  {
    id: "reroute",
    start: 2220,
    end: 2880,
    kicker: "06",
    title: "Reroute through Aisle 4",
    short: "Reroute",
    what: "The proposal becomes the committed route. KEEL-07 reverses off the Aisle 3 mouth, runs the spine to Aisle 4, and takes the north header to Bay B. The dim path is the prediction that was dropped.",
    why: "Entering Aisle 3 past the hold line would meet the cart. Aisle 4 reaches the same door without crossing that span. The bay assignment does not change.",
  },
  {
    id: "place",
    start: 2880,
    end: 3420,
    kicker: "07",
    title: "Racks placed in the bay",
    short: "Place",
    what: "KEEL-07 decouples on the apron. ATLAS-2 sets each rack into a Bay B slot. Placement is the manipulator’s confirmation, not the drone’s.",
    why: "The tug’s job ends at the door. Slotting is a different machine, with its own confirmation, so a finished drive cannot be mistaken for a finished transfer.",
  },
  {
    id: "verify",
    start: 3420,
    end: 3840,
    kicker: "08",
    title: "Drone verifies the move",
    short: "Verify",
    what: "IRIS-4 reads each rack: identity against WO-8841, slot, and upright orientation. A rack counts as verified only after the pass reaches it.",
    why: "Proof of completion is this packet plus the place confirmations and the geofence — not the EV merely arriving.",
  },
  {
    id: "post",
    start: 3840,
    end: 4080,
    kicker: "09",
    title: "Transfer posts to NetSuite",
    short: "Post",
    what: "With 14 place confirmations and 14 inspection matches, the simulation writes receipt TR-8841-N4 against WO-8841. That write is scripted. It does not call NetSuite.",
    why: "The record waits until every proof line is met. Arrival, by itself, is not the receipt.",
  },
] as const;

export const MACHINE_META: Record<
  MachineId,
  { name: string; role: string; does: string }
> = {
  keel: {
    name: "KEEL-07",
    role: "Yard EV",
    does: "Autonomous electric tug. Couples the fourteen racks and is the only machine that changes the route.",
  },
  atlas: {
    name: "ATLAS-2",
    role: "Dual-arm manipulator",
    does: "Stands in Assembly Bay B. Unfolds to receive, then sets each rack into a slot and confirms the place.",
  },
  iris: {
    name: "IRIS-4",
    role: "Inspection drone",
    does: "Reads rack identity, slot, and orientation. Its pass is what turns a placement into proof.",
  },
  racks: {
    name: "R-01 – R-14",
    role: "Server racks",
    does: "The work itself. Fourteen 42U racks on WO-8841, from Receiving Dock 4 to Assembly Bay B.",
  },
  block: {
    name: "Aisle 3 span B",
    role: "Obstruction",
    does: "A maintenance cart north of the hold line. It is on the floor the whole shift. It becomes a block when the predicted path would enter that span.",
  },
};

const CHARGER: Vec = { x: -15.5, z: -5 };
const DOCK: Vec = { x: -21, z: 4 };
const HOLD: Vec = { x: 8, z: 7.2 };
const AISLE3_NORTH: Vec = { x: 8, z: 20 };
const BAY_DOOR: Vec = { x: 22, z: 20 };
const APRON: Vec = { x: 18.6, z: 20 };
export const ATLAS: Vec = { x: 25.6, z: 13.1 };
export const PERCH: Vec = { x: 27.2, z: 17.2 };
export const CART: Vec = { x: 8, z: 14 };

const PLANNED: Vec[] = [DOCK, { x: 8, z: 4 }, AISLE3_NORTH, BAY_DOOR];
const REROUTE: Vec[] = [HOLD, { x: 8, z: 4 }, { x: 16, z: 4 }, { x: 16, z: 20 }, BAY_DOOR];

export type PathLayer = { kind: PathKind; points: Vec[] };

export type RackPose = Vec & { heading: number; tone: RackTone; verified: boolean };

export type Derived = {
  t: number;
  stepIndex: number;
  step: Step;
  clock: string;
  elapsed: string;
  layers: PathLayer[];
  ev: Vec & { y: number; heading: number; status: string; travel: number; hitch: number };
  racks: RackPose[];
  drone: Vec & { y: number; status: string };
  atlas: Vec & { open: number; placing: number; reach: number; status: string };
  block: Vec & { hot: boolean; status: string };
  holdVisible: boolean;
  posted: boolean;
  verifiedCount: number;
  placedCount: number;
  proof: { id: string; label: string; detail: string; met: boolean; progress: string }[];
  machines: Record<MachineId, { status: string; x: number; z: number }>;
};

const BASE_SEC = 22 * 3600 + 14 * 60;

export function clamp(n: number, a: number, b: number): number {
  return Math.min(b, Math.max(a, n));
}

function smooth(u: number): number {
  const x = clamp(u, 0, 1);
  return x * x * (3 - 2 * x);
}

function lerp(a: number, b: number, u: number): number {
  return a + (b - a) * u;
}

function lerpAngle(a: number, b: number, u: number): number {
  let d = b - a;
  while (d > Math.PI) d -= Math.PI * 2;
  while (d < -Math.PI) d += Math.PI * 2;
  return a + d * u;
}

export function dist(a: Vec, b: Vec): number {
  return Math.hypot(b.x - a.x, b.z - a.z);
}

export function angle(a: Vec, b: Vec): number {
  return Math.atan2(b.x - a.x, b.z - a.z);
}

export function pathLength(pts: Vec[]): number {
  let n = 0;
  for (let i = 1; i < pts.length; i++) n += dist(pts[i - 1], pts[i]);
  return n;
}

export function sample(pts: Vec[], distance: number): Vec & { heading: number } {
  const total = pathLength(pts);
  let d = clamp(distance, 0, total);
  for (let i = 1; i < pts.length; i++) {
    const a = pts[i - 1];
    const b = pts[i];
    const seg = dist(a, b);
    if (d <= seg || i === pts.length - 1) {
      const u = seg === 0 ? 0 : clamp(d / seg, 0, 1);
      return {
        x: lerp(a.x, b.x, u),
        z: lerp(a.z, b.z, u),
        heading: angle(a, b),
      };
    }
    d -= seg;
  }
  const last = pts[pts.length - 1];
  return { x: last.x, z: last.z, heading: 0 };
}

export function slicePath(pts: Vec[], from: number, to: number): Vec[] {
  if (pts.length < 2) return pts.slice();
  const lo = Math.min(from, to);
  const hi = Math.max(from, to);
  if (hi - lo < 0.05) {
    const p = sample(pts, lo);
    return [
      { x: p.x, z: p.z },
      { x: p.x, z: p.z },
    ];
  }
  const out: Vec[] = [];
  const push = (p: Vec) => {
    const prev = out[out.length - 1];
    if (!prev || dist(prev, p) > 0.02) out.push(p);
  };
  push(sample(pts, lo));
  let acc = 0;
  for (let i = 1; i < pts.length; i++) {
    const seg = dist(pts[i - 1], pts[i]);
    const segEnd = acc + seg;
    if (segEnd > lo + 0.02 && acc < hi - 0.02) {
      if (acc > lo && acc < hi) push(pts[i - 1]);
      if (segEnd < hi) push(pts[i]);
    }
    acc = segEnd;
  }
  push(sample(pts, hi));
  return out.length >= 2 ? out : [sample(pts, lo), sample(pts, hi)];
}

function pointAlong(pts: Vec[], from: number, to: number): Vec[] {
  return slicePath(pts, from, to);
}

const HOLD_DIST = (() => {
  const via = [DOCK, { x: 8, z: 4 }, HOLD];
  return pathLength(via);
})();

const PLANNED_LEN = pathLength(PLANNED);
const REROUTE_LEN = pathLength(REROUTE);

const COMMITTED: Vec[] = (() => {
  const head = slicePath(PLANNED, 0, HOLD_DIST);
  head.pop();
  return [...head, ...REROUTE];
})();

const COMMITTED_LEN = pathLength(COMMITTED);

export function rackLabel(index: number): string {
  return `R-${String(index + 1).padStart(2, "0")}`;
}

export function dockSlot(i: number): Vec {
  const col = i % 7;
  const row = Math.floor(i / 7);
  return { x: -24.6 - row * 1.25, z: 0.35 + col * 1.15 };
}

export function baySlot(i: number): Vec {
  const col = i % 7;
  const row = Math.floor(i / 7);
  return { x: 22.35 + row * 1.45, z: 9.15 + col * 1.25 };
}

export function stepIndexAt(t: number): number {
  const c = clamp(t, 0, DURATION);
  let i = 0;
  for (let k = 0; k < STEPS.length; k++) if (c >= STEPS[k].start) i = k;
  return i;
}

export function formatClock(t: number): string {
  const s = Math.floor(BASE_SEC + clamp(t, 0, DURATION));
  const hh = Math.floor(s / 3600) % 24;
  const mm = Math.floor((s % 3600) / 60);
  const ss = s % 60;
  return [hh, mm, ss].map((n) => String(n).padStart(2, "0")).join(":");
}

export function formatElapsed(t: number): string {
  const s = Math.max(0, Math.floor(clamp(t, 0, DURATION)));
  const hh = Math.floor(s / 3600);
  const mm = Math.floor((s % 3600) / 60);
  const ss = s % 60;
  return [hh, mm, ss].map((n) => String(n).padStart(2, "0")).join(":");
}

type Phase = { id: StepId; u: number; index: number; step: Step };

function phaseAt(t: number): Phase {
  const index = stepIndexAt(t);
  const step = STEPS[index];
  const span = step.end - step.start;
  const u = span <= 0 ? 1 : clamp((clamp(t, 0, DURATION) - step.start) / span, 0, 1);
  return { id: step.id, u, index, step };
}

function evDistFor(id: StepId, u: number): number {
  if (id === "order" || id === "release") return 0;
  if (id === "haul") return smooth(u) * HOLD_DIST;
  if (id === "prestage" || id === "obstruct") return HOLD_DIST;
  if (id === "reroute") return HOLD_DIST + smooth(u) * REROUTE_LEN;
  return COMMITTED_LEN;
}

function evPose(id: StepId, u: number): Vec & { heading: number } {
  if (id === "order") return { ...CHARGER, heading: angle(CHARGER, DOCK) };
  if (id === "release") {
    const s = smooth(u);
    const pathH = sample(PLANNED, 0).heading;
    const approach = angle(CHARGER, DOCK);
    const heading = u < 0.72 ? approach : lerpAngle(approach, pathH, (u - 0.72) / 0.28);
    return { x: lerp(CHARGER.x, DOCK.x, s), z: lerp(CHARGER.z, DOCK.z, s), heading };
  }
  if (id === "place") {
    const s = smooth(u);
    return {
      x: lerp(BAY_DOOR.x, APRON.x, s),
      z: lerp(BAY_DOOR.z, APRON.z, s),
      heading: angle(BAY_DOOR, APRON),
    };
  }
  if (id === "verify" || id === "post") return { ...APRON, heading: angle(BAY_DOOR, APRON) };
  return sample(COMMITTED, evDistFor(id, u));
}

function rackFollow(i: number, evDist: number): Vec & { heading: number; moving: boolean } {
  const parked = dockSlot(i);
  const d = evDist - (i + 1) * GAP;
  if (d <= 0) return { ...parked, heading: 0, moving: false };
  const on = sample(COMMITTED, d);
  const blend = smooth(clamp(d / 1.5, 0, 1));
  return {
    x: lerp(parked.x, on.x, blend),
    z: lerp(parked.z, on.z, blend),
    heading: lerpAngle(0, on.heading, blend),
    moving: true,
  };
}

function endOfTrain(): (Vec & { heading: number })[] {
  return Array.from({ length: RACK_COUNT }, (_, i) => rackFollow(i, COMMITTED_LEN));
}

const TRAIN_END = endOfTrain();

function rackPoses(id: StepId, u: number, evDist: number): RackPose[] {
  const placing = id === "place" || id === "verify" || id === "post";
  const verifying = id === "verify" || id === "post";
  return Array.from({ length: RACK_COUNT }, (_, i) => {
    const followed = rackFollow(i, placing ? COMMITTED_LEN : evDist);
    let x = followed.x;
    let z = followed.z;
    let heading = followed.heading;
    let tone: RackTone = followed.moving ? "moving" : "parked";
    if (id === "place") {
      const slot = baySlot(i);
      const su = smooth(clamp((u * RACK_COUNT - i) / 1.35, 0, 1));
      const from = TRAIN_END[i];
      x = lerp(from.x, slot.x, su);
      z = lerp(from.z, slot.z, su);
      heading = lerpAngle(from.heading, 0, su);
      tone = su > 0.92 ? "placed" : "moving";
    } else if (verifying) {
      const slot = baySlot(i);
      x = slot.x;
      z = slot.z;
      heading = 0;
      tone = "placed";
    }
    const verified =
      id === "post" || (id === "verify" && u * RACK_COUNT >= i + 0.15);
    if (verified) tone = "verified";
    return { x, z, heading, tone, verified };
  });
}

function dronePose(
  id: StepId,
  u: number,
): Vec & { y: number } {
  const hover = { x: 24.1, z: 13.4, y: 4.6 };
  if (id === "order" || id === "release" || id === "haul") return { ...PERCH, y: 1.15 };
  if (id === "prestage") {
    const s = smooth(u);
    return {
      x: lerp(PERCH.x, hover.x, s),
      z: lerp(PERCH.z, hover.z, s),
      y: lerp(1.15, hover.y, s),
    };
  }
  if (id === "obstruct" || id === "reroute" || id === "place") return hover;
  if (id === "verify") {
    const f = u * (RACK_COUNT - 1);
    const i0 = Math.floor(f);
    const i1 = Math.min(RACK_COUNT - 1, i0 + 1);
    const a = baySlot(i0);
    const b = baySlot(i1);
    const s = f - i0;
    return { x: lerp(a.x, b.x, s), z: lerp(a.z, b.z, s) + 0.35, y: 3.35 };
  }
  const s = smooth(u);
  const last = baySlot(RACK_COUNT - 1);
  return {
    x: lerp(last.x, PERCH.x, s),
    z: lerp(last.z + 0.35, PERCH.z, s),
    y: lerp(3.35, 1.15, s),
  };
}

function atlasMotion(id: StepId, u: number): { open: number; placing: number; reach: number } {
  if (id === "order" || id === "release" || id === "haul") return { open: 0, placing: 0, reach: 0 };
  if (id === "prestage") {
    const open = smooth(u);
    return { open, placing: 0, reach: open * 0.22 };
  }
  if (id === "place") {
    const frac = (u * RACK_COUNT) % 1;
    return { open: 1, placing: u, reach: Math.max(0.48, Math.sin(frac * Math.PI)) };
  }
  if (id === "verify" || id === "post") return { open: 1, placing: 0, reach: 0.18 };
  return { open: 1, placing: 0, reach: 0.12 };
}

function hitchFor(id: StepId, u: number): number {
  if (id === "order") return 0;
  if (id === "release") return smooth(clamp((u - 0.62) / 0.28, 0, 1));
  if (id === "place") return 1 - smooth(clamp(u / 0.22, 0, 1));
  if (id === "verify" || id === "post") return 0;
  return 1;
}

function travelFor(id: StepId, u: number, evDist: number): number {
  const approach = dist(CHARGER, DOCK);
  const apron = dist(BAY_DOOR, APRON);
  if (id === "order") return 0;
  if (id === "release") return smooth(u) * approach;
  if (id === "haul") return approach + evDist;
  if (id === "prestage" || id === "obstruct") return approach + HOLD_DIST;
  if (id === "reroute") return approach + evDist;
  if (id === "place") return approach + COMMITTED_LEN + smooth(u) * apron;
  return approach + COMMITTED_LEN + apron;
}

function machineStatus(id: StepId, u: number, verified: number, placed: number): Record<MachineId, string> {
  const keel =
    id === "order"
      ? "Staged at charger C2. Not released."
      : id === "release"
        ? "Leaving the charger to couple R-01."
        : id === "haul"
          ? "Hauling the train on the predicted route."
          : id === "prestage"
            ? "Holding south of the Aisle 3 hold line."
            : id === "obstruct"
              ? "Holding. Predicted path withdrawn."
              : id === "reroute"
                ? "Committed. Taking Aisle 4 to Bay B."
                : "Decoupled on the Bay B apron.";
  const atlas =
    id === "prestage"
      ? "Unfolding both arms to receive."
      : id === "obstruct" || id === "reroute"
        ? "Arms open. Waiting on the reroute."
        : id === "place"
          ? `Setting racks into slots. ${placed} of 14 place confirmations.`
          : id === "verify" || id === "post"
            ? "14 place confirmations recorded."
            : "Parked. Arms folded.";
  const iris =
    id === "prestage"
      ? "Lifting to a holding orbit. Not inspecting."
      : id === "obstruct" || id === "reroute" || id === "place"
        ? "Holding over Bay B. Not yet proof."
        : id === "verify"
          ? `Reading identity, slot, and orientation. ${verified} of 14.`
          : id === "post"
            ? "Verification packet closed. 14 of 14."
            : "Perched. Not in the move.";
  const racks =
    id === "order" || id === "release"
      ? "Standing on Receiving Dock 4."
      : id === "place"
        ? placed === 14
          ? "All fourteen seated in Assembly Bay B."
          : "Leaving the train and entering Bay B slots."
        : id === "verify" || id === "post"
          ? "Seated in Assembly Bay B."
          : "In train behind KEEL-07.";
  const block =
    id === "obstruct" || id === "reroute" || id === "place" || id === "verify" || id === "post"
      ? "Occupied. Cart north of the hold line. Train does not enter."
      : "Cart is in the aisle. The prediction does not treat it as a block yet.";
  void u;
  return { keel, atlas, iris, racks, block };
}

function buildProof(
  id: StepId,
  u: number,
  placed: number,
  verified: number,
): Derived["proof"] {
  const orderMet = id !== "order" || u > 0.55;
  const coupled = id !== "order" && id !== "release";
  const committed = id === "reroute" || id === "place" || id === "verify" || id === "post";
  const placesMet = placed === 14 && (id === "verify" || id === "post" || (id === "place" && u > 0.98));
  const scansMet = verified === 14 && (id === "post" || (id === "verify" && u > 0.98));
  const posted = id === "post" && u > 0.42;
  return [
    {
      id: "wo",
      label: "Work order on the plane",
      detail: "WO-8841 accepted into this simulation from a scripted NetSuite handoff.",
      met: orderMet,
      progress: orderMet ? "In" : "Arriving",
    },
    {
      id: "train",
      label: "Train identity",
      detail: "R-01 through R-14 coupled to KEEL-07 before the haul.",
      met: coupled,
      progress: coupled ? "14/14" : "0/14",
    },
    {
      id: "route",
      label: "Route decision",
      detail: "Aisle 3 span B avoided. Aisle 4 committed. Bay B unchanged.",
      met: committed,
      progress: committed ? "Aisle 4" : id === "obstruct" ? "Proposed" : "Aisle 3",
    },
    {
      id: "place",
      label: "Manipulator place confirmations",
      detail: "ATLAS-2 confirms each rack in its Bay B slot.",
      met: placesMet,
      progress: `${id === "order" || id === "release" || id === "haul" || id === "prestage" || id === "obstruct" || id === "reroute" ? 0 : placed}/14`,
    },
    {
      id: "scan",
      label: "Drone inspection",
      detail: "IRIS-4 matches identity to WO-8841, slot, and upright orientation.",
      met: scansMet,
      progress: `${verified}/14`,
    },
    {
      id: "record",
      label: "Simulated NetSuite receipt",
      detail: "TR-8841-N4 against WO-8841. Scripted display only — no system of record is written.",
      met: posted,
      progress: posted ? "TR-8841-N4" : "Waiting",
    },
  ];
}

function buildLayers(id: StepId, u: number, evDist: number): PathLayer[] {
  const layers: PathLayer[] = [];
  const rejected = pointAlong(PLANNED, HOLD_DIST, PLANNED_LEN);
  const approach: PathLayer = { kind: "simulated", points: [CHARGER, DOCK] };

  if (id === "order") return layers;

  if (id === "release") {
    const s = smooth(u);
    if (s > 0.04) {
      layers.push({
        kind: "simulated",
        points: [CHARGER, { x: lerp(CHARGER.x, DOCK.x, s), z: lerp(CHARGER.z, DOCK.z, s) }],
      });
    }
    layers.push({ kind: "predicted", points: PLANNED });
    return layers;
  }

  if (id === "haul" || id === "prestage") {
    const d = id === "prestage" ? HOLD_DIST : evDist;
    if (d > 0.4) layers.push({ kind: "simulated", points: pointAlong(COMMITTED, 0, d) });
    layers.push({ kind: "predicted", points: pointAlong(PLANNED, Math.min(d, HOLD_DIST), PLANNED_LEN) });
    return layers;
  }

  if (id === "obstruct") {
    layers.push(approach);
    layers.push({ kind: "simulated", points: pointAlong(COMMITTED, 0, HOLD_DIST) });
    layers.push({ kind: "rejected", points: rejected });
    layers.push({ kind: "proposed", points: REROUTE });
    return layers;
  }

  if (id === "reroute") {
    layers.push(approach);
    layers.push({ kind: "simulated", points: pointAlong(COMMITTED, 0, evDist) });
    const ahead = pointAlong(COMMITTED, evDist, COMMITTED_LEN);
    layers.push({ kind: u < 0.16 ? "proposed" : "predicted", points: ahead });
    layers.push({ kind: "rejected", points: rejected });
    return layers;
  }

  layers.push(approach);
  layers.push({ kind: "simulated", points: pointAlong(COMMITTED, 0, COMMITTED_LEN) });
  layers.push({ kind: "rejected", points: rejected });
  return layers;
}

let cacheT = Number.NaN;
let cacheD: Derived | null = null;

export function derive(t: number): Derived {
  const clamped = clamp(t, 0, DURATION);
  if (cacheD && cacheT === clamped) return cacheD;
  const phase = phaseAt(clamped);
  const { id, u } = phase;
  const evDist = evDistFor(id, u);
  const ev = evPose(id, u);
  const racks = rackPoses(id, u, evDist);
  const drone = dronePose(id, u);
  const motion = atlasMotion(id, u);
  const verifiedCount = racks.filter((r) => r.verified).length;
  const placedCount =
    id === "verify" || id === "post"
      ? RACK_COUNT
      : id === "place"
        ? racks.filter((r) => r.tone === "placed" || r.tone === "verified").length
        : 0;
  const status = machineStatus(id, u, verifiedCount, placedCount);
  const rackCentroid = racks.reduce(
    (a, r) => ({ x: a.x + r.x / RACK_COUNT, z: a.z + r.z / RACK_COUNT }),
    { x: 0, z: 0 },
  );

  const derived: Derived = {
    t: clamped,
    stepIndex: phase.index,
    step: phase.step,
    clock: formatClock(clamped),
    elapsed: formatElapsed(clamped),
    layers: buildLayers(id, u, evDist),
    ev: { ...ev, y: 0, status: status.keel, travel: travelFor(id, u, evDist), hitch: hitchFor(id, u) },
    racks,
    drone: { ...drone, status: status.iris },
    atlas: { ...ATLAS, ...motion, status: status.atlas },
    block: {
      ...CART,
      hot: id === "obstruct" || id === "reroute" || id === "place" || id === "verify" || id === "post",
      status: status.block,
    },
    holdVisible: phase.index >= 4,
    posted: id === "post" && u > 0.42,
    verifiedCount,
    placedCount,
    proof: buildProof(id, u, placedCount, verifiedCount),
    machines: {
      keel: { status: status.keel, x: ev.x, z: ev.z },
      atlas: { status: status.atlas, x: ATLAS.x, z: ATLAS.z },
      iris: { status: status.iris, x: drone.x, z: drone.z },
      racks: { status: status.racks, x: rackCentroid.x, z: rackCentroid.z },
      block: { status: status.block, x: CART.x, z: CART.z },
    },
  };

  cacheT = clamped;
  cacheD = derived;
  return derived;
}

export function auditScenario(): string[] {
  const errors: string[] = [];
  if (STEPS[0].start !== 0) errors.push("clock does not start at 0");
  if (STEPS[STEPS.length - 1].end !== DURATION) errors.push("duration does not match last step");
  for (let i = 1; i < STEPS.length; i++) {
    if (STEPS[i].start !== STEPS[i - 1].end) errors.push(`gap before ${STEPS[i].id}`);
  }
  const cart = CART;
  const tooClose = (p: Vec, limit: number) => Math.hypot(p.x - cart.x, p.z - cart.z) < limit;
  for (const step of STEPS) {
    for (const u of [0, 0.5, 1]) {
      const t = step.start + (step.end - step.start) * (u === 1 ? 0.999 : u);
      const d = derive(t);
      if (d.step.id !== step.id) errors.push(`step mismatch at ${step.id}`);
      if (tooClose(d.ev, 2.4)) errors.push(`EV meets cart at ${step.id} u=${u}`);
      for (const r of d.racks) {
        if (r.x > 6.2 && r.x < 9.8 && r.z > 11) errors.push(`rack enters span at ${step.id}`);
      }
    }
  }
  const end = derive(DURATION);
  if (!end.posted) errors.push("end is not posted");
  if (end.proof.some((p) => !p.met)) errors.push("proof incomplete at end");
  if (end.verifiedCount !== 14) errors.push("not all verified");
  const mid = derive(STEPS[5].start + 10);
  if (mid.step.id !== "reroute") errors.push("reroute index");
  const block = derive(STEPS[4].start + 30);
  if (!block.layers.some((l) => l.kind === "proposed")) errors.push("no proposal when blocked");
  if (!block.layers.some((l) => l.kind === "rejected")) errors.push("prediction not withdrawn");
  const beforePost = derive(STEPS[8].start + (STEPS[8].end - STEPS[8].start) * 0.2);
  if (beforePost.posted || beforePost.proof.every((p) => p.met)) errors.push("receipt before all six checks");
  const afterPost = derive(STEPS[8].start + (STEPS[8].end - STEPS[8].start) * 0.8);
  if (!afterPost.posted || afterPost.proof.some((p) => !p.met)) errors.push("receipt missing after checks");
  if (block.posted || block.proof.every((p) => p.met)) errors.push("receipt survived a scrub backward");
  const pre = derive(STEPS[3].end - 5);
  if (pre.layers.some((l) => l.kind === "rejected")) errors.push("withdrawn path before the block");
  if (!pre.layers.some((l) => l.kind === "predicted")) errors.push("predicted aisle missing before the block");
  return errors;
}
