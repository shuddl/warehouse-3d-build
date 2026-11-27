import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { n as Canvas, r as useFrame, t as OrbitControls } from "../_libs/@react-three/drei+[...].mjs";
import { l as palette, n as useScenario } from "./routes-CS89-Tpu.mjs";
import { a as RackVisual, i as KeelVisual, n as CartVisual, r as IrisVisual, t as AtlasVisual } from "./rigs-DeSLNblu.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/inspect-stage-4J_Cz056.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Subject({ kind, rack }) {
	if (kind === "keel") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeelVisual, {});
	if (kind === "atlas") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AtlasVisual, {});
	if (kind === "iris") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IrisVisual, {});
	if (kind === "block") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartVisual, {});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RackVisual, { index: rack ?? 0 });
}
function InspectCamera({ kind }) {
	const controls = (0, import_react.useRef)(null);
	const grabbed = (0, import_react.useRef)(false);
	useFrame(() => {
		const orbit = controls.current;
		if (!orbit) return;
		orbit.autoRotate = !useScenario.getState().reducedMotion && !grabbed.current;
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OrbitControls, {
		ref: controls,
		makeDefault: true,
		enablePan: false,
		autoRotate: true,
		autoRotateSpeed: .7,
		enableDamping: true,
		dampingFactor: .08,
		minPolarAngle: .25,
		maxPolarAngle: Math.PI / 1.85,
		minDistance: 1.35,
		maxDistance: 7,
		target: [
			0,
			kind === "atlas" ? 1.05 : kind === "racks" ? 1 : kind === "iris" ? .15 : .45,
			0
		],
		onStart: () => {
			grabbed.current = true;
		},
		onEnd: () => {
			grabbed.current = false;
		}
	});
}
var InspectStage = (0, import_react.memo)(function InspectStage({ kind, rack }) {
	const lock = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		const el = lock.current;
		if (!el) return;
		const onWheel = (event) => event.preventDefault();
		el.addEventListener("wheel", onWheel, { passive: false });
		return () => el.removeEventListener("wheel", onWheel);
	}, []);
	const distance = kind === "atlas" || kind === "racks" ? 3.5 : kind === "keel" ? 3.1 : 2.5;
	const aim = kind === "atlas" ? 1.05 : kind === "racks" ? 1 : kind === "iris" ? .15 : .45;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		ref: lock,
		"data-vaul-no-drag": true,
		"data-testid": "inspect-stage",
		className: "inspect-stage relative h-56 w-full bg-ink",
		onPointerDown: (event) => event.stopPropagation(),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Canvas, {
			camera: {
				position: [
					distance * .72,
					aim + .85,
					distance
				],
				fov: 34,
				near: .05,
				far: 40
			},
			dpr: [1, 1.35],
			gl: { antialias: true },
			onCreated: ({ gl }) => gl.setClearColor(palette.ink),
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("color", {
					attach: "background",
					args: [palette.ink]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("hemisphereLight", { args: [
					palette.paper,
					palette.slab,
					1.05
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("directionalLight", {
					position: [
						3,
						5,
						2
					],
					intensity: 2.4,
					color: palette.paper
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("directionalLight", {
					position: [
						-2,
						3,
						3
					],
					intensity: .7,
					color: palette.paper
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
					rotation: [
						-Math.PI / 2,
						0,
						0
					],
					position: [
						0,
						0,
						0
					],
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circleGeometry", { args: [1.8, 40] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
						color: palette.floor,
						roughness: .9
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Subject, {
					kind,
					rack
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InspectCamera, { kind })
			]
		}, `${kind}-${rack ?? "n"}`), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "pointer-events-none absolute right-3 bottom-2 left-3 font-mono text-xs text-sage",
			children: "Drag to orbit. The floor camera and the clock do not move."
		})]
	});
});
//#endregion
export { InspectStage };
