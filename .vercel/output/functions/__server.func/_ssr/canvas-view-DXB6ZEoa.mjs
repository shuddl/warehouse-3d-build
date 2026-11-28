import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { d as RepeatWrapping, f as SRGBColorSpace, i as useThree, l as MeshBasicMaterial, n as Canvas, o as BoxGeometry, p as Vector3, r as useFrame, s as CanvasTexture, t as OrbitControls, u as Object3D } from "../_libs/@react-three/drei+[...].mjs";
import { c as baySlot, d as focusFrame, f as palette, i as PERCH, l as derive, m as useScenario, n as CART, r as OPENING_SHOT, s as ZONES, t as ATLAS, u as floorShot } from "./stage-DPweKn4X.mjs";
import { a as RackVisual, i as KeelVisual, n as CartVisual, r as IrisVisual, t as AtlasVisual } from "./rigs-BgfnWatx.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/canvas-view-DXB6ZEoa.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function concreteTexture() {
	const canvas = document.createElement("canvas");
	canvas.width = 256;
	canvas.height = 256;
	const g = canvas.getContext("2d");
	if (g) {
		g.fillStyle = "#4a5c54";
		g.fillRect(0, 0, 256, 256);
		for (let i = 0; i < 900; i += 1) {
			const v = 70 + i * 47 % 40;
			g.fillStyle = `rgba(${v},${v + 6},${v + 2},0.22)`;
			g.fillRect(i * 53 % 256, i * 97 % 256, 2, 2);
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
function stencil(label, color) {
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
function FloorMark({ label, position, color, width = 3.4 }) {
	const map = (0, import_react.useMemo)(() => stencil(label, color), [label, color]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
		position,
		rotation: [
			-Math.PI / 2,
			0,
			0
		],
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("planeGeometry", { args: [width, width * .28] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshBasicMaterial", {
			map,
			transparent: true,
			depthWrite: false,
			toneMapped: false
		})]
	});
}
function Wall({ position, size }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
		position,
		castShadow: true,
		receiveShadow: true,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("boxGeometry", { args: size }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
			color: palette.wall,
			roughness: .86,
			metalness: .02
		})]
	});
}
function Warehouse() {
	const concrete = (0, import_react.useMemo)(() => concreteTexture(), []);
	const hold = (0, import_react.useRef)(null);
	const volume = (0, import_react.useRef)(null);
	const posts = (0, import_react.useRef)(null);
	useFrame(() => {
		const d = derive(useScenario.getState().t);
		if (hold.current) hold.current.visible = d.holdVisible;
		if (posts.current) posts.current.visible = d.holdVisible;
		if (volume.current) volume.current.visible = d.block.hot;
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("group", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
			rotation: [
				-Math.PI / 2,
				0,
				0
			],
			position: [
				1,
				0,
				8
			],
			receiveShadow: true,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("planeGeometry", { args: [78, 46] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
				map: concrete,
				color: "#8a9a92",
				roughness: .48,
				metalness: .22
			})]
		}),
		ZONES.map((zone) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
			position: [
				zone.x + zone.w / 2,
				.02,
				zone.z + zone.d / 2
			],
			receiveShadow: true,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("boxGeometry", { args: [
				zone.w,
				.03,
				zone.d
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
				color: zone.kind === "lane" ? palette.laneLit : palette.slab,
				roughness: zone.kind === "lane" ? .42 : .7,
				metalness: zone.kind === "lane" ? .18 : .04
			})]
		}, zone.id)),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wall, {
			position: [
				1,
				1.7,
				-5.4
			],
			size: [
				64,
				3.4,
				.32
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wall, {
			position: [
				1,
				1.7,
				24
			],
			size: [
				64,
				3.4,
				.32
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wall, {
			position: [
				32.2,
				1.7,
				9.2
			],
			size: [
				.32,
				3.4,
				29.2
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wall, {
			position: [
				-30.4,
				1.7,
				-2.6
			],
			size: [
				.32,
				3.4,
				5.4
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wall, {
			position: [
				-30.4,
				1.7,
				16.2
			],
			size: [
				.32,
				3.4,
				15.4
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
			position: [
				-30.4,
				3.15,
				1.6
			],
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("boxGeometry", { args: [
				.36,
				.28,
				8.6
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", { color: palette.ink })]
		}),
		[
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
			[28.7, 8.1]
		].map(([x, z]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
			position: [
				x,
				1.7,
				z
			],
			castShadow: true,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("cylinderGeometry", { args: [
				.11,
				.13,
				3.4,
				8
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
				color: palette.pier,
				roughness: .7,
				metalness: .15
			})]
		}, `${x}${z}`)),
		[
			8.4,
			10.5,
			12.6,
			14.7,
			16.8
		].map((z) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("group", {
			position: [
				-1.15,
				0,
				z
			],
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
					position: [
						-.35,
						1.15,
						0
					],
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("boxGeometry", { args: [
						.08,
						2.3,
						.08
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", { color: palette.ink })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
					position: [
						.35,
						1.15,
						0
					],
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("boxGeometry", { args: [
						.08,
						2.3,
						.08
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", { color: palette.ink })]
				}),
				[
					.6,
					1.25,
					1.9
				].map((y) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
					position: [
						0,
						y,
						0
					],
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("boxGeometry", { args: [
						.78,
						.05,
						.7
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
						color: palette.sage,
						roughness: .8
					})]
				}, y))
			]
		}, z)),
		Array.from({ length: 14 }, (_, i) => {
			const slot = baySlot(i);
			return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
				position: [
					slot.x,
					.045,
					slot.z
				],
				rotation: [
					-Math.PI / 2,
					0,
					0
				],
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("planeGeometry", { args: [.7, .9] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshBasicMaterial", {
					color: palette.line,
					transparent: true,
					opacity: .9
				})]
			}, i);
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FloorMark, {
			label: "DOCK 4",
			position: [
				-22.2,
				.05,
				8.3
			],
			color: palette.sage,
			width: 3.2
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FloorMark, {
			label: "AISLE 3",
			position: [
				8,
				.05,
				6.55
			],
			color: palette.sage,
			width: 2.6
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FloorMark, {
			label: "AISLE 4",
			position: [
				16,
				.05,
				6.55
			],
			color: palette.sage,
			width: 2.6
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FloorMark, {
			label: "BAY B",
			position: [
				24.6,
				.05,
				17.6
			],
			color: palette.paper,
			width: 2.4
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
			ref: hold,
			position: [
				8,
				.06,
				8
			],
			rotation: [
				-Math.PI / 2,
				0,
				0
			],
			visible: false,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("planeGeometry", { args: [3.05, .16] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshBasicMaterial", { color: palette.signal })]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("group", {
			ref: posts,
			position: [
				8,
				0,
				8
			],
			visible: false,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
				position: [
					-1.45,
					.55,
					0
				],
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("cylinderGeometry", { args: [
					.05,
					.05,
					1.1,
					8
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
					color: palette.signal,
					emissive: palette.signal,
					emissiveIntensity: .35
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
				position: [
					1.45,
					.55,
					0
				],
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("cylinderGeometry", { args: [
					.05,
					.05,
					1.1,
					8
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
					color: palette.signal,
					emissive: palette.signal,
					emissiveIntensity: .35
				})]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
			ref: volume,
			position: [
				CART.x,
				.95,
				CART.z
			],
			visible: false,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("boxGeometry", { args: [
				3.05,
				1.9,
				4.4
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshBasicMaterial", {
				color: palette.signal,
				transparent: true,
				opacity: .13,
				depthWrite: false
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("group", {
			position: [
				-15.5,
				0,
				-5
			],
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
				position: [
					0,
					.04,
					0
				],
				rotation: [
					-Math.PI / 2,
					0,
					0
				],
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circleGeometry", { args: [.7, 20] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshBasicMaterial", { color: palette.amber })]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
				position: [
					0,
					.7,
					0
				],
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("boxGeometry", { args: [
					.12,
					1.3,
					.12
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", { color: palette.ink })]
			})]
		}),
		[
			[
				-8,
				4,
				3.15
			],
			[
				4,
				4,
				3.15
			],
			[
				18,
				4,
				3.15
			],
			[
				24,
				13,
				3.15
			]
		].map(([x, z, y]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("group", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
			position: [
				x,
				y,
				z
			],
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("boxGeometry", { args: [
				1.4,
				.08,
				.18
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
				color: palette.paper,
				emissive: palette.amber,
				emissiveIntensity: 1.4
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pointLight", {
			position: [
				x,
				y - .6,
				z
			],
			intensity: 10,
			distance: 8,
			color: palette.amber
		})] }, `${x}${z}`))
	] });
}
var KIND = {
	simulated: {
		color: palette.amber,
		opacity: .95,
		width: .42,
		y: .07,
		dashed: false
	},
	predicted: {
		color: palette.amber,
		opacity: .9,
		width: .16,
		y: .085,
		dashed: true
	},
	proposed: {
		color: palette.signal,
		opacity: .95,
		width: .22,
		y: .1,
		dashed: true
	},
	rejected: {
		color: palette.sage,
		opacity: .72,
		width: .16,
		y: .06,
		dashed: true
	}
};
var MAX_SEGS = 120;
function resample(points, step) {
	const out = [];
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
			out.push({
				x: a.x + (b.x - a.x) * u,
				z: a.z + (b.z - a.z) * u
			});
			cursor += step;
		}
		traveled += len;
	}
	return out;
}
function toSegs(points, kind) {
	const style = KIND[kind];
	const segs = [];
	const push = (x1, z1, x2, z2) => {
		const dx = x2 - x1;
		const dz = z2 - z1;
		const len = Math.hypot(dx, dz);
		if (len < .08) return;
		segs.push({
			mx: (x1 + x2) / 2,
			mz: (z1 + z2) / 2,
			rot: Math.atan2(dx, dz),
			len,
			width: style.width,
			y: style.y
		});
	};
	if (!style.dashed) {
		for (let i = 1; i < points.length; i++) push(points[i - 1].x, points[i - 1].z, points[i].x, points[i].z);
		return segs;
	}
	const pts = resample(points, .85);
	for (let i = 0; i + 1 < pts.length; i += 2) push(pts[i].x, pts[i].z, pts[i + 1].x, pts[i + 1].z);
	return segs;
}
function PathRibbon({ kind }) {
	const ref = (0, import_react.useRef)(null);
	const dummy = (0, import_react.useMemo)(() => new Object3D(), []);
	const geometry = (0, import_react.useMemo)(() => new BoxGeometry(1, .035, 1), []);
	const material = (0, import_react.useMemo)(() => new MeshBasicMaterial({
		color: KIND[kind].color,
		transparent: true,
		opacity: KIND[kind].opacity,
		depthWrite: false
	}), [kind]);
	useFrame(() => {
		const mesh = ref.current;
		if (!mesh) return;
		const segs = derive(useScenario.getState().t).layers.filter((layer) => layer.kind === kind).flatMap((layer) => toSegs(layer.points, kind)).slice(0, MAX_SEGS);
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
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("instancedMesh", {
		ref,
		args: [
			geometry,
			material,
			MAX_SEGS
		],
		frustumCulled: false
	});
}
function tapHandlers(select) {
	let x = 0;
	let y = 0;
	return {
		onPointerDown: (event) => {
			event.stopPropagation();
			x = event.nativeEvent.clientX;
			y = event.nativeEvent.clientY;
		},
		onPointerUp: (event) => {
			event.stopPropagation();
			if (Math.hypot(event.nativeEvent.clientX - x, event.nativeEvent.clientY - y) < 8) select();
		},
		onPointerOver: (event) => {
			event.stopPropagation();
			document.body.style.cursor = "pointer";
		},
		onPointerOut: () => {
			document.body.style.cursor = "";
		}
	};
}
function YardEv() {
	const ref = (0, import_react.useRef)(null);
	useFrame(() => {
		const group = ref.current;
		if (!group) return;
		const ev = derive(useScenario.getState().t).ev;
		group.position.set(ev.x, 0, ev.z);
		group.rotation.y = ev.heading;
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("group", {
		ref,
		...tapHandlers(() => useScenario.getState().setInspected("keel")),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeelVisual, {})
	});
}
function Racks() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("group", { children: Array.from({ length: 14 }, (_, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RackWorld, { index }, index)) });
}
function RackWorld({ index }) {
	const ref = (0, import_react.useRef)(null);
	useFrame(() => {
		const group = ref.current;
		if (!group) return;
		const rack = derive(useScenario.getState().t).racks[index];
		group.position.set(rack.x, 0, rack.z);
		group.rotation.y = rack.heading;
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("group", {
		ref,
		...tapHandlers(() => useScenario.getState().setRack(index)),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RackVisual, { index })
	});
}
function Atlas() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("group", {
		position: [
			ATLAS.x,
			0,
			ATLAS.z
		],
		rotation: [
			0,
			-Math.PI / 2,
			0
		],
		...tapHandlers(() => useScenario.getState().setInspected("atlas")),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AtlasVisual, {})
	});
}
function Drone() {
	const ref = (0, import_react.useRef)(null);
	useFrame(() => {
		const group = ref.current;
		if (!group) return;
		const drone = derive(useScenario.getState().t).drone;
		group.position.set(drone.x, drone.y, drone.z);
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("group", {
		ref,
		...tapHandlers(() => useScenario.getState().setInspected("iris")),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IrisVisual, {})
	});
}
function Cart() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("group", {
		position: [
			CART.x,
			0,
			CART.z
		],
		...tapHandlers(() => useScenario.getState().setInspected("block")),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartVisual, {})
	});
}
function Perch() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
		position: [
			PERCH.x,
			.55,
			PERCH.z
		],
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("cylinderGeometry", { args: [
			.08,
			.12,
			1.1,
			8
		] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", { color: palette.ink })]
	});
}
function Selection() {
	const ref = (0, import_react.useRef)(null);
	useFrame(() => {
		const mesh = ref.current;
		if (!mesh) return;
		const state = useScenario.getState();
		if (!state.inspected) {
			mesh.visible = false;
			return;
		}
		const d = derive(state.t);
		const spot = state.inspected === "racks" && state.rack !== null ? d.racks[state.rack] : d.machines[state.inspected];
		mesh.visible = true;
		mesh.position.set(spot.x, .08, spot.z);
		const scale = state.inspected === "racks" ? .72 : state.inspected === "iris" ? .85 : 1.15;
		mesh.scale.set(scale, scale, 1);
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
		ref,
		rotation: [
			-Math.PI / 2,
			0,
			0
		],
		visible: false,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ringGeometry", { args: [
			.85,
			.98,
			40
		] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshBasicMaterial", {
			color: palette.amber,
			transparent: true,
			opacity: .95
		})]
	});
}
function applyShot(camera, controls, shot) {
	camera.position.set(shot.px, shot.py, shot.pz);
	controls.target.set(shot.tx, shot.ty, shot.tz);
}
function FloorCamera() {
	const camera = useThree((s) => s.camera);
	const controls = useThree((s) => s.controls);
	const userDown = (0, import_react.useRef)(false);
	const userMoved = (0, import_react.useRef)(false);
	const applying = (0, import_react.useRef)(false);
	const lookSeen = (0, import_react.useRef)(0);
	const desiredP = (0, import_react.useMemo)(() => new Vector3(), []);
	const desiredT = (0, import_react.useMemo)(() => new Vector3(), []);
	const fromP = (0, import_react.useMemo)(() => new Vector3(), []);
	const fromT = (0, import_react.useMemo)(() => new Vector3(), []);
	const toP = (0, import_react.useMemo)(() => new Vector3(), []);
	const toT = (0, import_react.useMemo)(() => new Vector3(), []);
	const tween = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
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
		const capped = Math.min(dt, .05);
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
		if (userDown.current) controls.update();
		else if (state.follow) {
			tween.current = null;
			const frame = floorShot(d, state.altitude);
			applying.current = true;
			if (state.reducedMotion) applyShot(camera, controls, frame);
			else {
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
			tween.current.u = Math.min(1, tween.current.u + capped / .75);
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
			controls.target.y = Math.min(2.4, Math.max(.4, controls.target.y));
			controls.update();
		}
		if (camera.position.y < .45) {
			camera.position.y = .45;
			controls.update();
		}
		const met = d.proof.reduce((n, item) => n + (item.met ? 1 : 0), 0);
		window.__shuddl = {
			cam: [
				camera.position.x,
				camera.position.y,
				camera.position.z
			],
			target: [
				controls.target.x,
				controls.target.y,
				controls.target.z
			],
			t: state.t,
			playing: state.playing,
			inspected: state.inspected,
			rack: state.rack,
			follow: state.follow,
			posted: d.posted,
			proofMet: met,
			step: d.step.id,
			withdrawn: d.layers.some((layer) => layer.kind === "rejected")
		};
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OrbitControls, {
		makeDefault: true,
		enablePan: false,
		enableDamping: true,
		dampingFactor: .08,
		minPolarAngle: .42,
		maxPolarAngle: Math.PI / 2 - .04,
		minDistance: 2.4,
		maxDistance: 46,
		target: [
			OPENING_SHOT.tx,
			OPENING_SHOT.ty,
			OPENING_SHOT.tz
		]
	});
}
var Boundary = class extends import_react.Component {
	state = { failed: false };
	static getDerivedStateFromError() {
		return { failed: true };
	}
	componentDidCatch() {
		this.props.onFail();
	}
	render() {
		if (this.state.failed) return null;
		return this.props.children;
	}
};
function CanvasView({ onReady, onFail }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Boundary, {
		onFail,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "absolute inset-0 z-0 touch-none",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Canvas, {
				shadows: true,
				camera: {
					position: [
						OPENING_SHOT.px,
						OPENING_SHOT.py,
						OPENING_SHOT.pz
					],
					fov: 48,
					near: .1,
					far: 180
				},
				dpr: [1, 1.5],
				gl: {
					antialias: true,
					powerPreference: "high-performance"
				},
				onCreated: ({ gl }) => {
					gl.setClearColor("#0c1411");
					gl.shadowMap.type = 1;
					gl.toneMappingExposure = 1.28;
					onReady();
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("color", {
						attach: "background",
						args: ["#0c1411"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("fog", {
						attach: "fog",
						args: [
							"#0c1411",
							16,
							62
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("hemisphereLight", { args: [
						"#c5d5cc",
						"#1c2823",
						.45
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ambientLight", { intensity: .18 }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("directionalLight", {
						position: [
							18,
							26,
							8
						],
						intensity: 2.1,
						color: "#f4efe4",
						castShadow: true,
						"shadow-mapSize-width": 1024,
						"shadow-mapSize-height": 1024,
						"shadow-camera-near": 2,
						"shadow-camera-far": 80,
						"shadow-camera-left": -32,
						"shadow-camera-right": 32,
						"shadow-camera-top": 32,
						"shadow-camera-bottom": -32
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("directionalLight", {
						position: [
							-20,
							12,
							-8
						],
						intensity: .85,
						color: "#7f9e96"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("pointLight", {
						position: [
							-21,
							3.4,
							4
						],
						intensity: 18,
						distance: 16,
						color: palette.amber
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("pointLight", {
						position: [
							25,
							4.2,
							13
						],
						intensity: 14,
						distance: 14,
						color: palette.paper
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Warehouse, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PathRibbon, { kind: "rejected" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PathRibbon, { kind: "predicted" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PathRibbon, { kind: "proposed" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PathRibbon, { kind: "simulated" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Racks, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cart, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Atlas, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YardEv, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Drone, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Perch, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Selection, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FloorCamera, {})
				]
			})
		})
	});
}
//#endregion
export { CanvasView };
