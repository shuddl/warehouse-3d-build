import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { t as create } from "../_libs/zustand.mjs";
import { a as Play, c as Check, i as SkipBack, o as Pause, r as SkipForward, s as LocateFixed, t as X } from "../_libs/lucide-react.mjs";
import { a as DialogOverlay, c as DialogTrigger, n as DialogClose, o as DialogPortal, r as DialogContent, s as DialogTitle, t as Dialog } from "../_libs/@radix-ui/react-dialog+[...].mjs";
import { t as Drawer } from "../_libs/vaul.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/stage-DPweKn4X.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var ZONES = [
	{
		id: "dock",
		name: "Receiving Dock 4",
		x: -28,
		z: -2,
		w: 11,
		d: 11,
		kind: "dock"
	},
	{
		id: "charger",
		name: "Charger C2",
		x: -18.2,
		z: -7.4,
		w: 4.4,
		d: 3.4,
		kind: "pad"
	},
	{
		id: "spine",
		name: "Spine",
		x: -17,
		z: 2,
		w: 39,
		d: 4,
		kind: "lane"
	},
	{
		id: "a1",
		name: "Aisle 1",
		x: -5.6,
		z: 6,
		w: 3.2,
		d: 12.4,
		kind: "lane"
	},
	{
		id: "a2",
		name: "Aisle 2",
		x: .4,
		z: 6,
		w: 3.2,
		d: 12.4,
		kind: "lane"
	},
	{
		id: "a3",
		name: "Aisle 3",
		x: 6.4,
		z: 6,
		w: 3.2,
		d: 12.4,
		kind: "lane"
	},
	{
		id: "a4",
		name: "Aisle 4",
		x: 14.4,
		z: 6,
		w: 3.2,
		d: 12.4,
		kind: "lane"
	},
	{
		id: "header",
		name: "North header",
		x: -5.6,
		z: 18.4,
		w: 30,
		d: 3.2,
		kind: "lane"
	},
	{
		id: "bay",
		name: "Assembly Bay B",
		x: 20.4,
		z: 8,
		w: 8.4,
		d: 10.4,
		kind: "bay"
	}
];
var VIEW = {
	minX: -32,
	maxX: 34,
	minZ: -12,
	maxZ: 26
};
var OPENING_SHOT = {
	px: -14.6,
	py: 1.62,
	pz: 9.6,
	tx: -23.4,
	ty: 1.05,
	tz: 3.4
};
var FACILITY_SHOT = {
	px: -8,
	py: 24,
	pz: 30,
	tx: 2,
	ty: .2,
	tz: 8
};
function chase(subject, heading, back, side, ahead, aimY) {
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
		tz: subject.z + fz * ahead
	};
}
/** Eye-height shots. The clock picks the subject; it does not invent a second timeline. */
function floorShot(d, altitude = "floor") {
	if (altitude === "facility") return FACILITY_SHOT;
	const id = d.step.id;
	if (id === "order" || id === "release") return OPENING_SHOT;
	if (id === "haul" || id === "reroute") return chase(d.ev, d.ev.heading, 6.2, 3.6, 2.4, .85);
	if (id === "prestage" || id === "obstruct") return {
		px: .4,
		py: 1.62,
		pz: 2.6,
		tx: 11.2,
		ty: .75,
		tz: 12.4
	};
	if (id === "verify") return {
		px: 16.2,
		py: 1.62,
		pz: 15.2,
		tx: d.drone.x,
		ty: 2.05,
		tz: d.drone.z
	};
	return {
		px: 14.8,
		py: 1.62,
		pz: 16.4,
		tx: 24.4,
		ty: 1.15,
		tz: 13.2
	};
}
function focusFrame(focus, d, rack) {
	if (focus === "facility") return floorShot(d);
	if (focus === "keel") return chase(d.ev, d.ev.heading, 4.8, 2.4, .4, .7);
	if (focus === "atlas") return {
		px: d.atlas.x - 3.2,
		py: 1.62,
		pz: d.atlas.z + 3.4,
		tx: d.atlas.x,
		ty: 1.15,
		tz: d.atlas.z
	};
	if (focus === "iris") return {
		px: d.drone.x - 2.2,
		py: 1.62,
		pz: d.drone.z + 3.1,
		tx: d.drone.x,
		ty: Math.max(1.1, d.drone.y * .45),
		tz: d.drone.z
	};
	if (focus === "block") return {
		px: d.block.x - 3.4,
		py: 1.62,
		pz: d.block.z - 2.6,
		tx: d.block.x,
		ty: .9,
		tz: d.block.z
	};
	const chosen = rack !== null ? d.racks[rack] : null;
	const x = chosen ? chosen.x : d.machines.racks.x;
	const z = chosen ? chosen.z : d.machines.racks.z;
	return {
		px: x + 2.2,
		py: 1.62,
		pz: z + 2.8,
		tx: x,
		ty: 1.05,
		tz: z
	};
}
function project(p, width, height) {
	return {
		x: (p.x - VIEW.minX) / (VIEW.maxX - VIEW.minX) * width,
		y: (VIEW.maxZ - p.z) / (VIEW.maxZ - VIEW.minZ) * height
	};
}
/** Shared by CSS tokens and the WebGL schematic. Neutrals plus one activity hue and one change hue. */
var palette = {
	ink: "#101614",
	floor: "#171e1b",
	aisle: "#24312b",
	paper: "#e6efe4",
	sage: "#8ea196",
	amber: "#e2a53a",
	signal: "#e85d4c",
	line: "#2a3832",
	air: "#24302a",
	slab: "#6d8478",
	laneLit: "#5c7268",
	wall: "#3e5248",
	pier: "#2a3832"
};
/**
* Single scenario clock for the night-shift walkthrough.
* Step index, elapsed time, machine poses, path layers, and proof
* are all derived from `t`. Nothing else is allowed to invent a position.
*/
var DURATION = 4080;
var GAP = 1.2;
var STEPS = [
	{
		id: "order",
		start: 0,
		end: 240,
		kicker: "01",
		title: "Work order arrives",
		short: "Order",
		what: "WO-8841 lands on the simulated control plane for a night-shift move: fourteen 42U racks, Receiving Dock 4 to Assembly Bay B. Nothing is released, so nothing rolls.",
		why: "The order is the clock’s zero. Machines stay where the shift left them until the plane accepts the work."
	},
	{
		id: "release",
		start: 240,
		end: 720,
		kicker: "02",
		title: "Predicted path, then couple",
		short: "Predict",
		what: "The plane releases the move and draws a predicted path: Dock 4, along the spine, north up Aisle 3, east on the north header, into Bay B. KEEL-07 leaves charger C2 and couples the lead rack.",
		why: "Bay B is entered from the north header, not the spine. Aisle 3 is the shortest jog that reaches that door. The dotted path is a prediction — the train has not traveled it."
	},
	{
		id: "haul",
		start: 720,
		end: 1620,
		kicker: "03",
		title: "The yard EV takes the train",
		short: "Haul",
		what: "KEEL-07, an autonomous yard EV, draws R-01 through R-14 east. The solid trace is simulated floor activity. The dotted trace ahead is still only the prediction.",
		why: "The tug is the only machine that moves the racks between zones. The manipulator and the drone do not share this leg."
	},
	{
		id: "prestage",
		start: 1620,
		end: 2040,
		kicker: "04",
		title: "Manipulator prepares the bay",
		short: "Pre-stage",
		what: "The train holds at the Aisle 3 mouth, south of the hold line. ATLAS-2, the dual-arm manipulator, unfolds at Assembly Bay B. IRIS-4 lifts to a holding orbit. It is not inspecting yet.",
		why: "Staging starts before the train arrives so the bay can receive. An orbit is not proof — the drone has not read a rack."
	},
	{
		id: "obstruct",
		start: 2040,
		end: 2220,
		kicker: "05",
		title: "Aisle 3 is blocked",
		short: "Block",
		what: "The aisle volume reports a maintenance cart in Aisle 3 span B, north of the hold line. KEEL-07 stays put. The predicted continuation is withdrawn. A proposed path appears through Aisle 4.",
		why: "The cart occupies the predicted span. The proposal keeps Bay B and WO-8841, turns the train back to the spine, and uses Aisle 4, which is clear. It is not the route until the next step commits it."
	},
	{
		id: "reroute",
		start: 2220,
		end: 2880,
		kicker: "06",
		title: "Reroute through Aisle 4",
		short: "Reroute",
		what: "The proposal becomes the committed route. KEEL-07 reverses off the Aisle 3 mouth, runs the spine to Aisle 4, and takes the north header to Bay B. The dim path is the prediction that was dropped.",
		why: "Entering Aisle 3 past the hold line would meet the cart. Aisle 4 reaches the same door without crossing that span. The bay assignment does not change."
	},
	{
		id: "place",
		start: 2880,
		end: 3420,
		kicker: "07",
		title: "Racks placed in the bay",
		short: "Place",
		what: "KEEL-07 decouples on the apron. ATLAS-2 sets each rack into a Bay B slot. Placement is the manipulator’s confirmation, not the drone’s.",
		why: "The tug’s job ends at the door. Slotting is a different machine, with its own confirmation, so a finished drive cannot be mistaken for a finished transfer."
	},
	{
		id: "verify",
		start: 3420,
		end: 3840,
		kicker: "08",
		title: "Drone verifies the move",
		short: "Verify",
		what: "IRIS-4 reads each rack: identity against WO-8841, slot, and upright orientation. A rack counts as verified only after the pass reaches it.",
		why: "Proof of completion is this packet plus the place confirmations and the geofence — not the EV merely arriving."
	},
	{
		id: "post",
		start: 3840,
		end: 4080,
		kicker: "09",
		title: "Receipt seals",
		short: "Receipt",
		what: "With 14 place confirmations and 14 inspection matches, the simulation seals receipt TR-8841-N4 against WO-8841.",
		why: "The record waits until every proof line is met. Arrival, by itself, is not the receipt."
	}
];
var MACHINE_META = {
	keel: {
		name: "KEEL-07",
		role: "Yard EV",
		does: "Autonomous electric tug. Couples the fourteen racks and is the only machine that changes the route."
	},
	atlas: {
		name: "ATLAS-2",
		role: "Dual-arm manipulator",
		does: "Stands in Assembly Bay B. Unfolds to receive, then sets each rack into a slot and confirms the place."
	},
	iris: {
		name: "IRIS-4",
		role: "Inspection drone",
		does: "Reads rack identity, slot, and orientation. Its pass is what turns a placement into proof."
	},
	racks: {
		name: "R-01 – R-14",
		role: "Server racks",
		does: "The work itself. Fourteen 42U racks on WO-8841, from Receiving Dock 4 to Assembly Bay B."
	},
	block: {
		name: "Aisle 3 span B",
		role: "Obstruction",
		does: "A maintenance cart north of the hold line. It is on the floor the whole shift. It becomes a block when the predicted path would enter that span."
	}
};
var CHARGER = {
	x: -15.5,
	z: -5
};
var DOCK = {
	x: -21,
	z: 4
};
var HOLD = {
	x: 8,
	z: 7.2
};
var AISLE3_NORTH = {
	x: 8,
	z: 20
};
var BAY_DOOR = {
	x: 22,
	z: 20
};
var APRON = {
	x: 18.6,
	z: 20
};
var ATLAS = {
	x: 25.6,
	z: 13.1
};
var PERCH = {
	x: 27.2,
	z: 17.2
};
var CART = {
	x: 8,
	z: 14
};
var PLANNED = [
	DOCK,
	{
		x: 8,
		z: 4
	},
	AISLE3_NORTH,
	BAY_DOOR
];
var REROUTE = [
	HOLD,
	{
		x: 8,
		z: 4
	},
	{
		x: 16,
		z: 4
	},
	{
		x: 16,
		z: 20
	},
	BAY_DOOR
];
var BASE_SEC = 80040;
function clamp(n, a, b) {
	return Math.min(b, Math.max(a, n));
}
function smooth(u) {
	const x = clamp(u, 0, 1);
	return x * x * (3 - 2 * x);
}
function lerp(a, b, u) {
	return a + (b - a) * u;
}
function lerpAngle(a, b, u) {
	let d = b - a;
	while (d > Math.PI) d -= Math.PI * 2;
	while (d < -Math.PI) d += Math.PI * 2;
	return a + d * u;
}
function dist(a, b) {
	return Math.hypot(b.x - a.x, b.z - a.z);
}
function angle(a, b) {
	return Math.atan2(b.x - a.x, b.z - a.z);
}
function pathLength(pts) {
	let n = 0;
	for (let i = 1; i < pts.length; i++) n += dist(pts[i - 1], pts[i]);
	return n;
}
function sample(pts, distance) {
	let d = clamp(distance, 0, pathLength(pts));
	for (let i = 1; i < pts.length; i++) {
		const a = pts[i - 1];
		const b = pts[i];
		const seg = dist(a, b);
		if (d <= seg || i === pts.length - 1) {
			const u = seg === 0 ? 0 : clamp(d / seg, 0, 1);
			return {
				x: lerp(a.x, b.x, u),
				z: lerp(a.z, b.z, u),
				heading: angle(a, b)
			};
		}
		d -= seg;
	}
	const last = pts[pts.length - 1];
	return {
		x: last.x,
		z: last.z,
		heading: 0
	};
}
function slicePath(pts, from, to) {
	if (pts.length < 2) return pts.slice();
	const lo = Math.min(from, to);
	const hi = Math.max(from, to);
	if (hi - lo < .05) {
		const p = sample(pts, lo);
		return [{
			x: p.x,
			z: p.z
		}, {
			x: p.x,
			z: p.z
		}];
	}
	const out = [];
	const push = (p) => {
		const prev = out[out.length - 1];
		if (!prev || dist(prev, p) > .02) out.push(p);
	};
	push(sample(pts, lo));
	let acc = 0;
	for (let i = 1; i < pts.length; i++) {
		const seg = dist(pts[i - 1], pts[i]);
		const segEnd = acc + seg;
		if (segEnd > lo + .02 && acc < hi - .02) {
			if (acc > lo && acc < hi) push(pts[i - 1]);
			if (segEnd < hi) push(pts[i]);
		}
		acc = segEnd;
	}
	push(sample(pts, hi));
	return out.length >= 2 ? out : [sample(pts, lo), sample(pts, hi)];
}
function pointAlong(pts, from, to) {
	return slicePath(pts, from, to);
}
var HOLD_DIST = (() => {
	return pathLength([
		DOCK,
		{
			x: 8,
			z: 4
		},
		HOLD
	]);
})();
var PLANNED_LEN = pathLength(PLANNED);
var REROUTE_LEN = pathLength(REROUTE);
var COMMITTED = (() => {
	const head = slicePath(PLANNED, 0, HOLD_DIST);
	head.pop();
	return [...head, ...REROUTE];
})();
var COMMITTED_LEN = pathLength(COMMITTED);
function rackLabel(index) {
	return `R-${String(index + 1).padStart(2, "0")}`;
}
function dockSlot(i) {
	const col = i % 7;
	return {
		x: -24.6 - Math.floor(i / 7) * 1.25,
		z: .35 + col * 1.15
	};
}
function baySlot(i) {
	const col = i % 7;
	return {
		x: 22.35 + Math.floor(i / 7) * 1.45,
		z: 9.15 + col * 1.25
	};
}
function stepIndexAt(t) {
	const c = clamp(t, 0, DURATION);
	let i = 0;
	for (let k = 0; k < STEPS.length; k++) if (c >= STEPS[k].start) i = k;
	return i;
}
function formatClock(t) {
	const s = Math.floor(BASE_SEC + clamp(t, 0, DURATION));
	return [
		Math.floor(s / 3600) % 24,
		Math.floor(s % 3600 / 60),
		s % 60
	].map((n) => String(n).padStart(2, "0")).join(":");
}
function formatElapsed(t) {
	const s = Math.max(0, Math.floor(clamp(t, 0, DURATION)));
	return [
		Math.floor(s / 3600),
		Math.floor(s % 3600 / 60),
		s % 60
	].map((n) => String(n).padStart(2, "0")).join(":");
}
function phaseAt(t) {
	const index = stepIndexAt(t);
	const step = STEPS[index];
	const span = step.end - step.start;
	const u = span <= 0 ? 1 : clamp((clamp(t, 0, DURATION) - step.start) / span, 0, 1);
	return {
		id: step.id,
		u,
		index,
		step
	};
}
function evDistFor(id, u) {
	if (id === "order" || id === "release") return 0;
	if (id === "haul") return smooth(u) * HOLD_DIST;
	if (id === "prestage" || id === "obstruct") return HOLD_DIST;
	if (id === "reroute") return HOLD_DIST + smooth(u) * REROUTE_LEN;
	return COMMITTED_LEN;
}
function evPose(id, u) {
	if (id === "order") return {
		...CHARGER,
		heading: angle(CHARGER, DOCK)
	};
	if (id === "release") {
		const s = smooth(u);
		const pathH = sample(PLANNED, 0).heading;
		const approach = angle(CHARGER, DOCK);
		const heading = u < .72 ? approach : lerpAngle(approach, pathH, (u - .72) / .28);
		return {
			x: lerp(CHARGER.x, DOCK.x, s),
			z: lerp(CHARGER.z, DOCK.z, s),
			heading
		};
	}
	if (id === "place") {
		const s = smooth(u);
		return {
			x: lerp(BAY_DOOR.x, APRON.x, s),
			z: lerp(BAY_DOOR.z, APRON.z, s),
			heading: angle(BAY_DOOR, APRON)
		};
	}
	if (id === "verify" || id === "post") return {
		...APRON,
		heading: angle(BAY_DOOR, APRON)
	};
	return sample(COMMITTED, evDistFor(id, u));
}
function rackFollow(i, evDist) {
	const parked = dockSlot(i);
	const d = evDist - (i + 1) * GAP;
	if (d <= 0) return {
		...parked,
		heading: 0,
		moving: false
	};
	const on = sample(COMMITTED, d);
	const blend = smooth(clamp(d / 1.5, 0, 1));
	return {
		x: lerp(parked.x, on.x, blend),
		z: lerp(parked.z, on.z, blend),
		heading: lerpAngle(0, on.heading, blend),
		moving: true
	};
}
function endOfTrain() {
	return Array.from({ length: 14 }, (_, i) => rackFollow(i, COMMITTED_LEN));
}
var TRAIN_END = endOfTrain();
function rackPoses(id, u, evDist) {
	const placing = id === "place" || id === "verify" || id === "post";
	const verifying = id === "verify" || id === "post";
	return Array.from({ length: 14 }, (_, i) => {
		const followed = rackFollow(i, placing ? COMMITTED_LEN : evDist);
		let x = followed.x;
		let z = followed.z;
		let heading = followed.heading;
		let tone = followed.moving ? "moving" : "parked";
		if (id === "place") {
			const slot = baySlot(i);
			const su = smooth(clamp((u * 14 - i) / 1.35, 0, 1));
			const from = TRAIN_END[i];
			x = lerp(from.x, slot.x, su);
			z = lerp(from.z, slot.z, su);
			heading = lerpAngle(from.heading, 0, su);
			tone = su > .92 ? "placed" : "moving";
		} else if (verifying) {
			const slot = baySlot(i);
			x = slot.x;
			z = slot.z;
			heading = 0;
			tone = "placed";
		}
		const verified = id === "post" || id === "verify" && u * 14 >= i + .15;
		if (verified) tone = "verified";
		return {
			x,
			z,
			heading,
			tone,
			verified
		};
	});
}
function dronePose(id, u) {
	const hover = {
		x: 24.1,
		z: 13.4,
		y: 4.6
	};
	if (id === "order" || id === "release" || id === "haul") return {
		...PERCH,
		y: 1.15
	};
	if (id === "prestage") {
		const s = smooth(u);
		return {
			x: lerp(PERCH.x, hover.x, s),
			z: lerp(PERCH.z, hover.z, s),
			y: lerp(1.15, hover.y, s)
		};
	}
	if (id === "obstruct" || id === "reroute" || id === "place") return hover;
	if (id === "verify") {
		const f = u * 13;
		const i0 = Math.floor(f);
		const i1 = Math.min(13, i0 + 1);
		const a = baySlot(i0);
		const b = baySlot(i1);
		const s = f - i0;
		return {
			x: lerp(a.x, b.x, s),
			z: lerp(a.z, b.z, s) + .35,
			y: 3.35
		};
	}
	const s = smooth(u);
	const last = baySlot(13);
	return {
		x: lerp(last.x, PERCH.x, s),
		z: lerp(last.z + .35, PERCH.z, s),
		y: lerp(3.35, 1.15, s)
	};
}
function atlasMotion(id, u) {
	if (id === "order" || id === "release" || id === "haul") return {
		open: 0,
		placing: 0,
		reach: 0
	};
	if (id === "prestage") {
		const open = smooth(u);
		return {
			open,
			placing: 0,
			reach: open * .22
		};
	}
	if (id === "place") {
		const frac = u * 14 % 1;
		return {
			open: 1,
			placing: u,
			reach: Math.max(.48, Math.sin(frac * Math.PI))
		};
	}
	if (id === "verify" || id === "post") return {
		open: 1,
		placing: 0,
		reach: .18
	};
	return {
		open: 1,
		placing: 0,
		reach: .12
	};
}
function hitchFor(id, u) {
	if (id === "order") return 0;
	if (id === "release") return smooth(clamp((u - .62) / .28, 0, 1));
	if (id === "place") return 1 - smooth(clamp(u / .22, 0, 1));
	if (id === "verify" || id === "post") return 0;
	return 1;
}
function travelFor(id, u, evDist) {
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
function machineStatus(id, u, verified, placed) {
	return {
		keel: id === "order" ? "Staged at charger C2. Not released." : id === "release" ? "Leaving the charger to couple R-01." : id === "haul" ? "Hauling the train on the predicted route." : id === "prestage" ? "Holding south of the Aisle 3 hold line." : id === "obstruct" ? "Holding. Predicted path withdrawn." : id === "reroute" ? "Committed. Taking Aisle 4 to Bay B." : "Decoupled on the Bay B apron.",
		atlas: id === "prestage" ? "Unfolding both arms to receive." : id === "obstruct" || id === "reroute" ? "Arms open. Waiting on the reroute." : id === "place" ? `Setting racks into slots. ${placed} of 14 place confirmations.` : id === "verify" || id === "post" ? "14 place confirmations recorded." : "Parked. Arms folded.",
		iris: id === "prestage" ? "Lifting to a holding orbit. Not inspecting." : id === "obstruct" || id === "reroute" || id === "place" ? "Holding over Bay B. Not yet proof." : id === "verify" ? `Reading identity, slot, and orientation. ${verified} of 14.` : id === "post" ? "Verification packet closed. 14 of 14." : "Perched. Not in the move.",
		racks: id === "order" || id === "release" ? "Standing on Receiving Dock 4." : id === "place" ? placed === 14 ? "All fourteen seated in Assembly Bay B." : "Leaving the train and entering Bay B slots." : id === "verify" || id === "post" ? "Seated in Assembly Bay B." : "In train behind KEEL-07.",
		block: id === "obstruct" || id === "reroute" || id === "place" || id === "verify" || id === "post" ? "Occupied. Cart north of the hold line. Train does not enter." : "Cart is in the aisle. The prediction does not treat it as a block yet."
	};
}
function buildProof(id, u, placed, verified) {
	const orderMet = id !== "order" || u > .55;
	const coupled = id !== "order" && id !== "release";
	const committed = id === "reroute" || id === "place" || id === "verify" || id === "post";
	const placesMet = placed === 14 && (id === "verify" || id === "post" || id === "place" && u > .98);
	const scansMet = verified === 14 && (id === "post" || id === "verify" && u > .98);
	const posted = id === "post" && u > .42;
	return [
		{
			id: "wo",
			label: "Work order on the plane",
			detail: "WO-8841 accepted onto this simulation’s clock.",
			met: orderMet,
			progress: orderMet ? "In" : "Arriving"
		},
		{
			id: "train",
			label: "Train identity",
			detail: "R-01 through R-14 coupled to KEEL-07 before the haul.",
			met: coupled,
			progress: coupled ? "14/14" : "0/14"
		},
		{
			id: "route",
			label: "Route decision",
			detail: "Aisle 3 span B avoided. Aisle 4 committed. Bay B unchanged.",
			met: committed,
			progress: committed ? "Aisle 4" : id === "obstruct" ? "Proposed" : "Aisle 3"
		},
		{
			id: "place",
			label: "Manipulator place confirmations",
			detail: "ATLAS-2 confirms each rack in its Bay B slot.",
			met: placesMet,
			progress: `${id === "order" || id === "release" || id === "haul" || id === "prestage" || id === "obstruct" || id === "reroute" ? 0 : placed}/14`
		},
		{
			id: "scan",
			label: "Drone inspection",
			detail: "IRIS-4 matches identity to WO-8841, slot, and upright orientation.",
			met: scansMet,
			progress: `${verified}/14`
		},
		{
			id: "record",
			label: "Sealed receipt",
			detail: "TR-8841-N4 against WO-8841. It appears only when every check above is met.",
			met: posted,
			progress: posted ? "TR-8841-N4" : "Waiting"
		}
	];
}
function buildLayers(id, u, evDist) {
	const layers = [];
	const rejected = pointAlong(PLANNED, HOLD_DIST, PLANNED_LEN);
	const approach = {
		kind: "simulated",
		points: [CHARGER, DOCK]
	};
	if (id === "order") return layers;
	if (id === "release") {
		const s = smooth(u);
		if (s > .04) layers.push({
			kind: "simulated",
			points: [CHARGER, {
				x: lerp(CHARGER.x, DOCK.x, s),
				z: lerp(CHARGER.z, DOCK.z, s)
			}]
		});
		layers.push({
			kind: "predicted",
			points: PLANNED
		});
		return layers;
	}
	if (id === "haul" || id === "prestage") {
		const d = id === "prestage" ? HOLD_DIST : evDist;
		if (d > .4) layers.push({
			kind: "simulated",
			points: pointAlong(COMMITTED, 0, d)
		});
		layers.push({
			kind: "predicted",
			points: pointAlong(PLANNED, Math.min(d, HOLD_DIST), PLANNED_LEN)
		});
		return layers;
	}
	if (id === "obstruct") {
		layers.push(approach);
		layers.push({
			kind: "simulated",
			points: pointAlong(COMMITTED, 0, HOLD_DIST)
		});
		layers.push({
			kind: "rejected",
			points: rejected
		});
		layers.push({
			kind: "proposed",
			points: REROUTE
		});
		return layers;
	}
	if (id === "reroute") {
		layers.push(approach);
		layers.push({
			kind: "simulated",
			points: pointAlong(COMMITTED, 0, evDist)
		});
		const ahead = pointAlong(COMMITTED, evDist, COMMITTED_LEN);
		layers.push({
			kind: u < .16 ? "proposed" : "predicted",
			points: ahead
		});
		layers.push({
			kind: "rejected",
			points: rejected
		});
		return layers;
	}
	layers.push(approach);
	layers.push({
		kind: "simulated",
		points: pointAlong(COMMITTED, 0, COMMITTED_LEN)
	});
	layers.push({
		kind: "rejected",
		points: rejected
	});
	return layers;
}
var cacheT = NaN;
var cacheD = null;
function derive(t) {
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
	const placedCount = id === "verify" || id === "post" ? 14 : id === "place" ? racks.filter((r) => r.tone === "placed" || r.tone === "verified").length : 0;
	const status = machineStatus(id, u, verifiedCount, placedCount);
	const rackCentroid = racks.reduce((a, r) => ({
		x: a.x + r.x / 14,
		z: a.z + r.z / 14
	}), {
		x: 0,
		z: 0
	});
	const derived = {
		t: clamped,
		stepIndex: phase.index,
		step: phase.step,
		clock: formatClock(clamped),
		elapsed: formatElapsed(clamped),
		layers: buildLayers(id, u, evDist),
		ev: {
			...ev,
			y: 0,
			status: status.keel,
			travel: travelFor(id, u, evDist),
			hitch: hitchFor(id, u)
		},
		racks,
		drone: {
			...drone,
			status: status.iris
		},
		atlas: {
			...ATLAS,
			...motion,
			status: status.atlas
		},
		block: {
			...CART,
			hot: id === "obstruct" || id === "reroute" || id === "place" || id === "verify" || id === "post",
			status: status.block
		},
		holdVisible: phase.index >= 4,
		posted: id === "post" && u > .42,
		verifiedCount,
		placedCount,
		proof: buildProof(id, u, placedCount, verifiedCount),
		machines: {
			keel: {
				status: status.keel,
				x: ev.x,
				z: ev.z
			},
			atlas: {
				status: status.atlas,
				x: ATLAS.x,
				z: ATLAS.z
			},
			iris: {
				status: status.iris,
				x: drone.x,
				z: drone.z
			},
			racks: {
				status: status.racks,
				x: rackCentroid.x,
				z: rackCentroid.z
			},
			block: {
				status: status.block,
				x: CART.x,
				z: CART.z
			}
		}
	};
	cacheT = clamped;
	cacheD = derived;
	return derived;
}
var useScenario = create((set, get) => ({
	t: 0,
	playing: false,
	reducedMotion: false,
	inspected: null,
	rack: null,
	follow: true,
	altitude: "floor",
	lookAt: null,
	lookN: 0,
	setT: (t) => set({ t: Math.min(DURATION, Math.max(0, t)) }),
	play: () => {
		const { t } = get();
		if (t >= 4079.95) set({
			t: 0,
			playing: true
		});
		else set({ playing: true });
	},
	pause: () => set({ playing: false }),
	togglePlay: () => {
		const { playing } = get();
		if (playing) set({ playing: false });
		else get().play();
	},
	setReduced: (value) => set((s) => ({
		reducedMotion: value,
		playing: value ? false : s.playing,
		t: value ? STEPS[stepIndexAt(s.t)].start : s.t
	})),
	setInspected: (inspected) => set((s) => ({
		inspected,
		rack: inspected === "racks" ? s.rack : null
	})),
	setRack: (rack) => set({
		rack,
		inspected: rack === null ? null : "racks"
	}),
	setFollow: (follow) => set(follow ? {
		follow,
		lookAt: null
	} : { follow }),
	setAltitude: (altitude) => set({
		altitude,
		follow: true,
		lookAt: null
	}),
	look: (id) => set((s) => ({
		follow: false,
		lookAt: id,
		lookN: s.lookN + 1
	})),
	stepBy: (dir) => set((s) => {
		const i = stepIndexAt(s.t);
		const atStart = Math.abs(s.t - STEPS[i].start) < .5;
		let index = i;
		if (dir > 0) index = Math.min(STEPS.length - 1, i + 1);
		else if (!atStart) index = i;
		else index = Math.max(0, i - 1);
		return { t: STEPS[index].start };
	})
}));
var STORAGE_KEY = "get-this-built-brief";
var EMPTY = {
	url: "",
	paste: "",
	done: "",
	industry: "",
	owner: ""
};
var control = "w-full border border-line bg-ink px-3 text-base text-paper placeholder:text-sage";
function asBrief(value) {
	if (!value || typeof value !== "object") return null;
	const record = value;
	const pick = (key) => typeof record[key] === "string" ? record[key] : "";
	const brief = {
		url: pick("url"),
		paste: pick("paste"),
		done: pick("done"),
		industry: pick("industry"),
		owner: pick("owner")
	};
	if (!brief.url.trim() && !brief.paste.trim()) return null;
	return brief;
}
function packetText(brief) {
	return [
		"Assessment request — Get this built",
		"Held on this device. Not transmitted.",
		"",
		brief.url.trim() ? `Posting: ${brief.url.trim()}` : "Posting: (pasted below)",
		brief.industry.trim() ? `Industry: ${brief.industry.trim()}` : "",
		brief.owner.trim() ? `Owner after day 60: ${brief.owner.trim()}` : "",
		brief.done.trim() ? `Done means: ${brief.done.trim()}` : "",
		"",
		"Brief:",
		brief.paste.trim() || "(see the posting link)"
	].filter((line) => line !== "").join("\n");
}
async function copyText(text) {
	try {
		await navigator.clipboard.writeText(text);
		return true;
	} catch {
		try {
			const area = document.createElement("textarea");
			area.value = text;
			area.setAttribute("readonly", "");
			area.style.position = "fixed";
			area.style.left = "-9999px";
			document.body.appendChild(area);
			area.select();
			const ok = document.execCommand("copy");
			area.remove();
			return ok;
		} catch {
			return false;
		}
	}
}
function safeParse(raw) {
	if (!raw) return null;
	try {
		return JSON.parse(raw);
	} catch {
		return null;
	}
}
function BriefForm() {
	const [brief, setBrief] = (0, import_react.useState)(EMPTY);
	const [held, setHeld] = (0, import_react.useState)(null);
	const [error, setError] = (0, import_react.useState)("");
	const [copied, setCopied] = (0, import_react.useState)("idle");
	(0, import_react.useEffect)(() => {
		const stored = asBrief(safeParse(localStorage.getItem(STORAGE_KEY)));
		if (!stored) return;
		setBrief(stored);
		setHeld(stored);
	}, []);
	function update(partial) {
		setBrief((current) => ({
			...current,
			...partial
		}));
		setError("");
	}
	function hold(event) {
		event.preventDefault();
		if (!brief.url.trim() && !brief.paste.trim()) {
			setError("Add the posting link or paste the brief. Without that, there is nothing to assess.");
			setHeld(null);
			return;
		}
		const next = {
			url: brief.url.trim(),
			paste: brief.paste.trim(),
			done: brief.done.trim(),
			industry: brief.industry.trim(),
			owner: brief.owner.trim()
		};
		localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
		setBrief(next);
		setHeld(next);
		setCopied("idle");
		setError("");
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-mono text-xs tracking-widest text-sage uppercase",
				children: "60 days"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm leading-normal text-paper",
				children: "Days 1–10, scope it from the posting. Days 11–45, build it with your people, including the break. Days 46–60, write the notes, train the owner, and leave. This does not fill the seat."
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				"data-testid": "brief-form",
				className: "flex flex-col gap-4",
				onSubmit: hold,
				noValidate: true,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							htmlFor: "posting-url",
							className: "text-sm text-paper",
							children: "Link to the posting"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							id: "posting-url",
							name: "url",
							type: "url",
							inputMode: "url",
							maxLength: 500,
							placeholder: "https://",
							value: brief.url,
							onChange: (event) => update({ url: event.target.value }),
							className: `${control} h-11`
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							htmlFor: "posting-paste",
							className: "text-sm text-paper",
							children: "Or paste the posting or project brief"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							id: "posting-paste",
							name: "paste",
							maxLength: 8e3,
							rows: 5,
							placeholder: "The part that describes the work is enough.",
							value: brief.paste,
							onChange: (event) => update({ paste: event.target.value }),
							className: `${control} min-h-24 py-3`
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							htmlFor: "industry",
							className: "text-sm text-paper",
							children: "Industry in the posting"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							id: "industry",
							name: "industry",
							maxLength: 120,
							value: brief.industry,
							onChange: (event) => update({ industry: event.target.value }),
							className: `${control} h-11`
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							htmlFor: "owner",
							className: "text-sm text-paper",
							children: "Who should own it on day 60"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							id: "owner",
							name: "owner",
							maxLength: 160,
							placeholder: "A role on your team",
							value: brief.owner,
							onChange: (event) => update({ owner: event.target.value }),
							className: `${control} h-11`
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							htmlFor: "done-means",
							className: "text-sm text-paper",
							children: "What “done” means to you"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							id: "done-means",
							name: "done",
							maxLength: 500,
							rows: 2,
							value: brief.done,
							onChange: (event) => update({ done: event.target.value }),
							className: `${control} min-h-16 py-3`
						})]
					}),
					error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						role: "alert",
						className: "text-sm text-signal",
						children: error
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "submit",
						className: "inline-flex h-11 items-center justify-center bg-paper px-4 text-sm text-ink",
						children: "Hold the brief"
					})
				]
			}),
			held ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				"data-testid": "brief-held",
				role: "status",
				className: "border border-line p-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-mono text-xs tracking-widest text-sage uppercase",
						children: "Held on this device"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm text-paper",
						children: "Nothing was sent. Copy it into your reply."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
						className: "packet mt-3 whitespace-pre-wrap text-sm text-sage",
						children: packetText(held)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3 flex gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "inline-flex h-11 items-center border border-line px-3 text-sm text-paper",
							onClick: () => {
								copyText(packetText(held)).then((ok) => setCopied(ok ? "copied" : "failed"));
							},
							children: copied === "copied" ? "Copied" : "Copy the request"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "inline-flex h-11 items-center px-3 text-sm text-sage",
							onClick: () => {
								localStorage.removeItem(STORAGE_KEY);
								setHeld(null);
								setCopied("idle");
							},
							children: "Remove"
						})]
					}),
					copied === "failed" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm text-signal",
						children: "Select the note and copy it."
					}) : null
				]
			}) : null
		]
	});
}
var RAIL = {
	keel: "Keel",
	atlas: "Atlas",
	iris: "Iris",
	racks: "Racks",
	block: "Block"
};
var MACHINES = Object.keys(RAIL);
function useClock(cue) {
	(0, import_react.useEffect)(() => {
		window.__shuddlStore = useScenario;
		const media = window.matchMedia("(prefers-reduced-motion: reduce)");
		const mark = (reduced) => {
			document.documentElement.dataset.motion = reduced ? "reduce" : "full";
		};
		const reduced = media.matches;
		useScenario.setState({
			t: cue ?? 0,
			playing: false,
			follow: true,
			altitude: "floor",
			inspected: null,
			rack: null,
			lookAt: null,
			reducedMotion: reduced
		});
		mark(reduced);
		if (!reduced && cue === null) useScenario.getState().play();
		const onPreference = () => {
			useScenario.getState().setReduced(media.matches);
			mark(media.matches);
		};
		media.addEventListener("change", onPreference);
		let frame = 0;
		let last = performance.now();
		let accumulator = 0;
		const loop = (now) => {
			const dt = Math.min(.05, (now - last) / 1e3);
			last = now;
			const state = useScenario.getState();
			mark(state.reducedMotion);
			if (state.playing) {
				if (state.reducedMotion) {
					accumulator += dt;
					if (accumulator >= 3.2) {
						accumulator = 0;
						const before = state.t;
						state.stepBy(1);
						const after = useScenario.getState();
						if (after.t === before) after.pause();
					}
				} else {
					const next = Math.min(DURATION, state.t + dt * 48);
					state.setT(next);
					if (next >= 4080) state.pause();
				}
			} else accumulator = 0;
			frame = requestAnimationFrame(loop);
		};
		frame = requestAnimationFrame(loop);
		const onKey = (event) => {
			const field = (event.target instanceof HTMLElement ? event.target : null)?.closest("input, textarea, select, button, a");
			if (event.code === "Escape") {
				useScenario.getState().setInspected(null);
				return;
			}
			if (field) return;
			if (event.code === "Space") {
				event.preventDefault();
				useScenario.getState().togglePlay();
			} else if (event.code === "ArrowRight") {
				event.preventDefault();
				useScenario.getState().pause();
				useScenario.getState().stepBy(1);
			} else if (event.code === "ArrowLeft") {
				event.preventDefault();
				useScenario.getState().pause();
				useScenario.getState().stepBy(-1);
			}
		};
		window.addEventListener("keydown", onKey);
		return () => {
			cancelAnimationFrame(frame);
			media.removeEventListener("change", onPreference);
			window.removeEventListener("keydown", onKey);
		};
	}, [cue]);
}
function receiptReady(d) {
	return d.proof.every((item) => item.met);
}
function ProofList({ d }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
		className: "mt-2 flex flex-col gap-3",
		children: d.proof.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
			className: "flex gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: `mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${item.met ? "bg-amber text-ink" : "border border-sage text-transparent"}`,
				"aria-hidden": true,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-3 w-3" })
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "min-w-0",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "flex items-baseline justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-sm text-paper",
						children: item.label
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-mono text-xs text-sage tabular-nums",
						children: item.progress
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "mt-0.5 block text-sm text-sage",
					children: item.detail
				})]
			})]
		}, item.id))
	});
}
function Receipt({ d }) {
	if (!receiptReady(d)) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"data-testid": "receipt",
		role: "status",
		className: "border border-amber p-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-mono text-xs tracking-widest text-amber uppercase",
				children: "Simulated receipt"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-lg text-paper",
				children: "TR-8841-N4"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-sage",
				children: "WO-8841 · 14 racks · Dock 4 to Bay B · Aisle 4"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm text-paper",
				children: "Sealed in the simulation, only because every check passed."
			})
		]
	});
}
function MachineBlock({ d }) {
	const inspected = useScenario((s) => s.inspected);
	const rack = useScenario((s) => s.rack);
	const follow = useScenario((s) => s.follow);
	const setInspected = useScenario((s) => s.setInspected);
	const setRack = useScenario((s) => s.setRack);
	const look = useScenario((s) => s.look);
	const setFollow = useScenario((s) => s.setFollow);
	if (!inspected) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "text-sm text-sage",
		children: "Tap a machine or a rack on the floor. Orbit it here. That does not move the warehouse camera or the clock."
	});
	const rackPick = inspected === "racks";
	const meta = rackPick && rack !== null ? {
		role: "42U server rack",
		name: rackLabel(rack),
		does: "One of fourteen racks on WO-8841. IRIS-4 reads identity, slot, and upright orientation."
	} : MACHINE_META[inspected];
	const liveStatus = rackPick && rack !== null ? rackLine(rack, d) : d.machines[inspected].status;
	const spot = rackPick && rack !== null ? d.racks[rack] : d.machines[inspected];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-3 border-t border-line pt-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-start justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-mono text-xs tracking-widest text-amber uppercase",
					children: meta.role
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "text-lg text-paper",
					children: meta.name
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					"data-testid": "close-inspect",
					className: "flex h-11 w-11 items-center justify-center text-sage",
					onClick: () => setInspected(null),
					"aria-label": "Close machine detail",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" })
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-paper",
				children: meta.does
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-sage",
				children: liveStatus
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "font-mono text-xs text-sage tabular-nums",
				children: [
					"Floor ",
					spot.x.toFixed(1),
					", ",
					spot.z.toFixed(1)
				]
			}),
			rackPick ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex flex-wrap gap-2",
				children: d.racks.map((item, index) => {
					const active = rack === index;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						"aria-pressed": active,
						"aria-label": rackLabel(index),
						className: `inline-flex h-11 min-w-11 items-center justify-center px-2 font-mono text-xs ${active ? "bg-paper text-ink" : "text-sage"}`,
						onClick: () => setRack(index),
						children: String(index + 1).padStart(2, "0")
					}, rackLabel(index));
				})
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					className: "inline-flex h-11 items-center gap-2 bg-paper px-3 text-sm text-ink",
					onClick: () => look(inspected),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LocateFixed, { className: "h-4 w-4" }), "Look on the floor"]
				}), !follow ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "inline-flex h-11 items-center px-3 text-sm text-paper",
					onClick: () => setFollow(true),
					children: "Follow the move"
				}) : null]
			})
		]
	});
}
function rackLine(index, d) {
	const rack = d.racks[index];
	const name = rackLabel(index);
	if (rack.verified) return `${name} verified. Identity matches WO-8841, slot seated, upright.`;
	if (rack.tone === "placed") return `${name} seated in Bay B. Waiting on IRIS-4.`;
	if (rack.tone === "moving") return `${name} in the train behind KEEL-07.`;
	return `${name} standing on Receiving Dock 4.`;
}
function Story({ d, stage }) {
	const inspected = useScenario((s) => s.inspected);
	const rack = useScenario((s) => s.rack);
	const Stage = stage;
	const withdrawn = d.layers.some((layer) => layer.kind === "rejected");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-4",
		children: [
			inspected && Stage ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "sticky top-0 z-10 -mx-4 bg-ink px-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stage, {
					kind: inspected,
					rack
				})
			}) : null,
			inspected && !Stage ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-56 bg-ink" }) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "font-mono text-xs tracking-widest text-sage uppercase",
				children: [
					"Step ",
					d.step.kicker,
					" / 09 · ",
					d.clock
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "mt-1 text-xl text-paper",
				children: d.step.title
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm leading-relaxed text-paper",
				children: d.step.what
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "font-mono text-xs tracking-widest text-amber uppercase",
					children: "Why the route is this"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm leading-relaxed text-sage",
					children: d.step.why
				}),
				withdrawn ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					"data-testid": "withdrawn",
					className: "mt-2 text-sm text-signal",
					children: "Aisle 3 is withdrawn. The cart occupies span B, north of the hold line. The dim trace is the path that was dropped. Scrub back and that trace leaves with the block."
				}) : null
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "font-mono text-xs tracking-widest text-sage uppercase",
				children: "What counts as proof"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProofList, { d })] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Receipt, { d }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MachineBlock, { d })
		]
	});
}
function Notes() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTrigger, {
		className: "h-11 px-1 font-mono text-xs tracking-widest text-sage uppercase",
		children: "Prototype notes"
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogPortal, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogOverlay, { className: "fixed inset-0 z-40 bg-ink/75" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
		className: "panel fixed top-1/2 left-1/2 z-50 max-h-[min(40rem,calc(100dvh-2rem))] w-[min(36rem,calc(100%-2rem))] -translate-x-1/2 -translate-y-1/2 overflow-y-auto p-5 text-paper",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
				className: "text-xl",
				children: "What this simulation is"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-3 flex flex-col gap-3 text-sm leading-relaxed text-sage",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-paper",
						children: "This is one example of the method, not the firm and not a client. You can walk a workflow, inspect an interruption, and watch the outcome stay unavailable until the checks pass."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-paper",
						children: "This walkthrough is a scripted night shift, not a live facility and not a shipped control plane. The clock, the active step, every machine pose, and every status line are derived from one scenario time. They cannot contradict each other because nothing else is allowed to invent a position."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Solid amber is simulated floor activity — where a machine has actually moved in this script. Dotted amber is a predicted path, not yet traveled. Signal color is a proposed change, still uncommitted. The dim tick is the prediction that was withdrawn after Aisle 3 reported blocked." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "KEEL-07 is the yard EV that moves the racks. ATLAS-2 is the dual-arm manipulator that places them. IRIS-4 is the inspection drone. The cart in Aisle 3 is why the route changes. Proof of completion is the six-line packet, and the receipt is drawn only when that packet is full." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-paper",
						children: "For a production spatial control plane, the scene would have to change in four ways:"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ol", {
						className: "list-decimal pl-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Replace this authored floor and the scripted joints with the site’s survey and real machine kinematics." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Replace the script with telemetry, and keep a single derived state so the picture and the labels still cannot disagree." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Feed simulated history, predicted paths, and proposed changes from separate sources instead of one authored route." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Keep reduced motion, and keep the inspection orbit from moving the floor camera or the clock." })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Playback runs at 48× scenario time unless reduced motion is on. Then the walkthrough steps, and the view snaps. The poses at each step still show who is carrying, placing, and verifying." })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogClose, {
				className: "mt-5 inline-flex h-11 items-center bg-paper px-4 text-sm text-ink",
				children: "Close"
			})
		]
	})] })] });
}
function Legend() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
		className: "flex flex-wrap gap-x-4 gap-y-1 text-xs text-sage",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: "flex items-center gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "inline-block h-0.5 w-6 bg-amber" }), "Simulated"]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: "flex items-center gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "inline-block w-6 border-t-2 border-dashed border-amber" }), "Predicted"]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: "flex items-center gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "inline-block h-0.5 w-6 bg-signal" }), "Proposed"]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: "flex items-center gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "inline-block w-6 border-t-2 border-dotted border-sage" }), "Withdrawn"]
			})
		]
	});
}
function MachineSwitch() {
	const inspected = useScenario((s) => s.inspected);
	const setInspected = useScenario((s) => s.setInspected);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex flex-wrap gap-1",
		role: "toolbar",
		"aria-label": "Machines",
		children: MACHINES.map((id) => {
			const active = inspected === id;
			return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				"aria-pressed": active,
				"aria-label": MACHINE_META[id].name,
				className: `inline-flex h-11 items-center px-3 font-mono text-xs tracking-wide uppercase ${active ? "bg-paper text-ink" : "text-sage"}`,
				onClick: () => setInspected(active ? null : id),
				children: RAIL[id]
			}, id);
		})
	});
}
function Overlay({ cue = null }) {
	useClock(cue);
	const t = useScenario((s) => s.t);
	const playing = useScenario((s) => s.playing);
	const reduced = useScenario((s) => s.reducedMotion);
	const follow = useScenario((s) => s.follow);
	const inspected = useScenario((s) => s.inspected);
	const rack = useScenario((s) => s.rack);
	const togglePlay = useScenario((s) => s.togglePlay);
	const pause = useScenario((s) => s.pause);
	const setT = useScenario((s) => s.setT);
	const setReduced = useScenario((s) => s.setReduced);
	const setFollow = useScenario((s) => s.setFollow);
	const setAltitude = useScenario((s) => s.setAltitude);
	const altitude = useScenario((s) => s.altitude);
	const stepBy = useScenario((s) => s.stepBy);
	const [readOpen, setReadOpen] = (0, import_react.useState)(false);
	const [briefOpen, setBriefOpen] = (0, import_react.useState)(false);
	const [Stage, setStage] = (0, import_react.useState)(null);
	const seen = (0, import_react.useRef)(null);
	const d = derive(t);
	const proofMet = d.proof.filter((item) => item.met).length;
	const ready = receiptReady(d);
	const withdrawn = d.layers.some((layer) => layer.kind === "rejected");
	(0, import_react.useEffect)(() => {
		let live = true;
		import("./inspect-stage-BYU88UGA.mjs").then((mod) => {
			if (live) setStage(() => mod.InspectStage);
		}).catch(() => {
			if (live) setStage(null);
		});
		return () => {
			live = false;
		};
	}, []);
	(0, import_react.useEffect)(() => {
		const key = inspected ? `${inspected}:${rack ?? ""}` : null;
		if (key && key !== seen.current && window.matchMedia("(max-width: 767px)").matches) {
			setReadOpen(true);
			setBriefOpen(false);
		}
		seen.current = key;
	}, [inspected, rack]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
			className: "pointer-events-none absolute inset-x-0 top-0 z-50 flex items-start justify-between gap-3 p-3 md:p-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "pointer-events-auto w-[min(22rem,62%)]",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-mono text-xs tracking-widest text-amber uppercase",
						children: "Simulation"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "text-xl leading-tight text-paper md:text-3xl",
						children: "If what you need right now is someone to get this built."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 hidden text-sm leading-normal text-sage sm:block",
						children: "Sixty days with your team. You keep the seat. This warehouse is one example, not the firm."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "mt-3 inline-flex min-h-11 items-center bg-paper px-3 py-2 text-left text-sm text-ink",
						onClick: () => {
							setBriefOpen((open) => !open);
							setReadOpen(false);
						},
						children: "Share your job posting or project brief"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-2 flex flex-wrap gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "inline-flex h-11 items-center px-3 text-sm text-paper",
								onClick: () => {
									pause();
									setAltitude("floor");
									setT(2040);
								},
								children: "Blockage"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "inline-flex h-11 items-center px-3 text-sm text-paper",
								onClick: () => {
									pause();
									setAltitude("floor");
									const post = STEPS.find((step) => step.id === "post");
									setT(post ? post.start + (post.end - post.start) * .55 : 3972);
								},
								children: "Receipt"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								"aria-pressed": altitude === "facility",
								className: `inline-flex h-11 items-center px-3 text-sm ${altitude === "facility" ? "bg-paper text-ink" : "text-sage"}`,
								onClick: () => setAltitude("facility"),
								children: "Facility"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								"aria-pressed": altitude === "floor",
								className: `inline-flex h-11 items-center px-3 text-sm ${altitude === "floor" ? "bg-paper text-ink" : "text-sage"}`,
								onClick: () => setAltitude("floor"),
								children: "Floor"
							})
						]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "pointer-events-auto flex flex-col items-end",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-mono text-lg text-paper tabular-nums md:text-2xl",
					children: d.clock
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-mono text-xs text-sage tabular-nums",
					children: playing && !reduced ? "48×" : reduced ? "Stepped" : "Paused"
				})]
			})]
		}),
		briefOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "pointer-events-auto absolute top-36 bottom-52 left-3 z-40 w-[min(24rem,calc(100%-1.5rem))] md:top-44",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "panel flex h-full min-h-0 flex-col",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between border-b border-line px-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-mono text-xs tracking-widest text-sage uppercase",
						children: "The brief"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "inline-flex h-11 items-center px-2 text-sm text-sage",
						onClick: () => setBriefOpen(false),
						children: "Close"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "panel-scroll min-h-0 flex-1 overflow-y-auto p-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BriefForm, {})
				})]
			})
		}) : null,
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("aside", {
			className: `absolute top-28 right-4 bottom-56 z-30 w-80 ${inspected && !briefOpen ? "hidden md:block" : "hidden"}`,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "panel flex h-full min-h-0 flex-col",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "border-b border-line p-3",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MachineSwitch, {})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "panel-scroll min-h-0 flex-1 overflow-y-auto p-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Story, {
							d,
							stage: Stage
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-4",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Legend, {})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-2",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Notes, {})
						})
					]
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			"data-testid": "timeline",
			className: "timeline-bar pointer-events-none absolute inset-x-0 bottom-0 z-50 p-3 md:p-4",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "panel pointer-events-auto flex flex-col gap-2 p-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-end justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "font-mono text-xs text-sage",
								children: [
									d.step.kicker,
									" / 09 · proof ",
									proofMet,
									"/6",
									ready ? "" : " · receipt sealed"
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "truncate text-sm text-paper",
								children: d.step.title
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex shrink-0 items-center gap-2 md:hidden",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Drawer.Root, {
								open: readOpen,
								onOpenChange: setReadOpen,
								shouldScaleBackground: false,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Drawer.Trigger, {
									className: "inline-flex h-11 items-center bg-paper px-3 text-sm text-ink",
									children: "Inspect"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Drawer.Portal, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Drawer.Overlay, { className: "fixed inset-0 z-40 bg-ink/70" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Drawer.Content, {
									className: "panel fixed inset-x-0 bottom-48 z-40 max-h-96 rounded-t-2xl p-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Drawer.Handle, { className: "mx-auto mb-3 h-1.5 w-12 rounded-full bg-line" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "panel-scroll max-h-80 overflow-y-auto pb-2",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MachineSwitch, {}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "mt-3",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Story, {
													d,
													stage: Stage
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "mt-4",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Legend, {})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "mt-2",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Notes, {})
											})
										]
									})]
								})] })]
							})
						})]
					}),
					ready ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						role: "status",
						className: "text-sm text-paper",
						children: "Receipt TR-8841-N4 is sealed. Scrub backward and it leaves with the checks."
					}) : null,
					withdrawn ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "truncate text-sm text-signal md:whitespace-normal",
						children: "Aisle 3 withdrawn — cart in span B. Dim trace is the dropped path."
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "hidden gap-2 overflow-x-auto md:flex",
						children: STEPS.map((step, index) => {
							const active = index === d.stepIndex;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								"aria-current": active ? "step" : void 0,
								className: `inline-flex h-11 shrink-0 items-center px-3 font-mono text-xs tracking-wide uppercase ${active ? "bg-paper text-ink" : "text-sage"}`,
								onClick: () => {
									pause();
									setT(step.start);
								},
								children: [
									step.kicker,
									" ",
									step.short
								]
							}, step.id);
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "sr-only",
						htmlFor: "scenario-clock",
						children: [
							"Scenario time. ",
							d.step.title,
							". ",
							d.clock,
							"."
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						id: "scenario-clock",
						className: "scrub",
						type: "range",
						min: 0,
						max: DURATION,
						step: reduced ? 1 : .2,
						value: reduced ? STEPS[d.stepIndex].start : t,
						"aria-valuemin": 0,
						"aria-valuemax": DURATION,
						"aria-valuenow": Math.round(t),
						"aria-valuetext": `${d.clock}, ${d.step.title}`,
						suppressHydrationWarning: true,
						onPointerDown: () => pause(),
						onChange: (event) => {
							const next = Number(event.target.value);
							if (reduced) {
								let index = 0;
								for (let i = 0; i < STEPS.length; i++) if (next >= STEPS[i].start) index = i;
								setT(STEPS[index].start);
							} else setT(next);
						}
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 overflow-x-auto",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "inline-flex h-11 w-11 items-center justify-center bg-paper text-ink",
								onClick: () => togglePlay(),
								"aria-label": playing ? "Pause simulation" : "Play simulation",
								children: playing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pause, { className: "h-4 w-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "h-4 w-4" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "inline-flex h-11 w-11 items-center justify-center text-paper",
								onClick: () => {
									pause();
									stepBy(-1);
								},
								"aria-label": "Previous step",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SkipBack, { className: "h-4 w-4" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "inline-flex h-11 w-11 items-center justify-center text-paper",
								onClick: () => {
									pause();
									stepBy(1);
								},
								"aria-label": "Next step",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SkipForward, { className: "h-4 w-4" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								"aria-pressed": follow,
								className: `inline-flex h-11 items-center px-3 text-sm ${follow ? "bg-paper text-ink" : "text-sage"}`,
								onClick: () => setFollow(!follow),
								children: "Follow"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								"aria-pressed": reduced,
								className: `inline-flex h-11 items-center px-3 text-sm ${reduced ? "bg-paper text-ink" : "text-sage"}`,
								onClick: () => setReduced(!reduced),
								children: "Stepped"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "hidden min-w-0 flex-1 truncate text-sm text-sage md:block",
								children: d.ev.status
							})
						]
					})
				]
			})
		})
	] });
}
var W = 1e3;
var H = 640;
var STROKE = {
	simulated: {
		color: palette.amber,
		width: 5,
		opacity: .95
	},
	predicted: {
		color: palette.amber,
		width: 3,
		dash: "7 8",
		opacity: .9
	},
	proposed: {
		color: palette.signal,
		width: 4,
		dash: "2 7",
		opacity: .95
	},
	rejected: {
		color: palette.sage,
		width: 2,
		dash: "2 6",
		opacity: .45
	}
};
function Schematic2D({ notice }) {
	const d = derive(useScenario((s) => s.t));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "absolute inset-0 bg-ink",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
			viewBox: `0 0 ${W} ${H}`,
			preserveAspectRatio: "xMidYMid meet",
			className: "h-full w-full",
			role: "img",
			"aria-label": "Schematic plan of facility N-4. The drawing uses the same scenario clock as the rest of the page.",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					width: W,
					height: H,
					fill: palette.ink
				}),
				ZONES.map((zone) => {
					const a = project({
						x: zone.x,
						z: zone.z + zone.d
					}, W, H);
					const b = project({
						x: zone.x + zone.w,
						z: zone.z
					}, W, H);
					const fill = zone.kind === "lane" ? palette.aisle : palette.floor;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
						x: a.x,
						y: a.y,
						width: b.x - a.x,
						height: b.y - a.y,
						fill,
						stroke: palette.line
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
						x: a.x + 8,
						y: a.y + 16,
						fill: palette.sage,
						fontSize: "13",
						fontFamily: "IBM Plex Mono, ui-monospace, monospace",
						children: zone.name
					})] }, zone.id);
				}),
				d.layers.map((layer, i) => {
					const style = STROKE[layer.kind];
					const pts = layer.points.map((p) => {
						const q = project(p, W, H);
						return `${q.x.toFixed(1)},${q.y.toFixed(1)}`;
					}).join(" ");
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("polyline", {
						points: pts,
						fill: "none",
						stroke: style.color,
						strokeWidth: style.width,
						strokeDasharray: style.dash,
						strokeOpacity: style.opacity,
						strokeLinejoin: "round",
						strokeLinecap: "round"
					}, `${layer.kind}-${i}`);
				}),
				d.racks.map((rack, i) => {
					const p = project(rack, W, H);
					const fill = rack.tone === "moving" ? palette.amber : rack.tone === "verified" ? palette.paper : rack.tone === "placed" ? palette.sage : palette.paper;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
						x: p.x - 5,
						y: p.y - 6,
						width: "10",
						height: "12",
						fill,
						stroke: rack.tone === "verified" ? palette.amber : palette.ink,
						className: "cursor-pointer",
						onClick: (event) => {
							event.stopPropagation();
							useScenario.getState().setRack(i);
						},
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: rackLabel(i) })
					}, i);
				}),
				[
					"keel",
					"atlas",
					"iris",
					"block"
				].map((id) => {
					const m = d.machines[id];
					const p = project(m, W, H);
					const hot = id === "block" && d.block.hot;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
						className: "cursor-pointer",
						onClick: (event) => {
							event.stopPropagation();
							useScenario.getState().setInspected(id);
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
							cx: p.x,
							cy: p.y,
							r: id === "keel" ? 9 : 7,
							fill: hot ? palette.signal : palette.paper
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
							cx: p.x,
							cy: p.y,
							r: id === "keel" ? 9 : 7,
							fill: "none",
							stroke: palette.ink,
							strokeWidth: "2"
						})]
					}, id);
				})
			]
		}), notice ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "pointer-events-none absolute bottom-28 left-3 right-3 font-mono text-xs text-sage md:bottom-36",
			children: notice
		}) : null]
	});
}
function Stage({ cue }) {
	const [CanvasView, setCanvas] = (0, import_react.useState)(null);
	const [mode, setMode] = (0, import_react.useState)("boot");
	(0, import_react.useEffect)(() => {
		document.documentElement.classList.add("floor-lock");
		return () => document.documentElement.classList.remove("floor-lock");
	}, []);
	(0, import_react.useEffect)(() => {
		let live = true;
		import("./canvas-view-DXB6ZEoa.mjs").then((mod) => {
			if (live) setCanvas(() => mod.CanvasView);
		}).catch(() => {
			if (live) setMode("flat");
		});
		return () => {
			live = false;
		};
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "relative h-dvh w-full overflow-hidden bg-ink text-paper",
		children: [
			mode !== "webgl" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Schematic2D, { notice: mode === "flat" ? "Flat plan. WebGL is unavailable, so this is the same scenario clock drawn as a schematic." : void 0 }) : null,
			CanvasView && mode !== "flat" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CanvasView, {
				onReady: () => setMode("webgl"),
				onFail: () => setMode("flat")
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Overlay, { cue })
		]
	});
}
//#endregion
export { STEPS as a, baySlot as c, focusFrame as d, palette as f, PERCH as i, derive as l, useScenario as m, CART as n, Stage as o, rackLabel as p, OPENING_SHOT as r, ZONES as s, ATLAS as t, floorShot as u };
