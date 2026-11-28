import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { c as Color, f as SRGBColorSpace, r as useFrame, s as CanvasTexture } from "../_libs/@react-three/drei+[...].mjs";
import { f as palette, l as derive, m as useScenario, p as rackLabel } from "./stage-DPweKn4X.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/rigs-BgfnWatx.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function plateTexture(label) {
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
function KeelVisual() {
	const wheelRefs = (0, import_react.useRef)([]);
	const hitch = (0, import_react.useRef)(null);
	const beacon = (0, import_react.useRef)(null);
	useFrame(() => {
		const d = derive(useScenario.getState().t);
		const spin = d.ev.travel / .26;
		for (const wheel of wheelRefs.current) if (wheel) wheel.rotation.x = spin;
		if (hitch.current) hitch.current.position.z = -.7 - d.ev.hitch * .1;
		if (beacon.current) beacon.current.emissiveIntensity = d.ev.travel > .2 ? .85 : .25;
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("group", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
			position: [
				0,
				.36,
				.12
			],
			castShadow: true,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("boxGeometry", { args: [
				1.05,
				.32,
				1.48
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
				color: palette.paper,
				roughness: .42,
				metalness: .22
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
			position: [
				0,
				.22,
				.12
			],
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("boxGeometry", { args: [
				1.16,
				.1,
				1.62
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
				color: palette.ink,
				roughness: .7,
				metalness: .1
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
			position: [
				0,
				.58,
				.42
			],
			castShadow: true,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("boxGeometry", { args: [
				.78,
				.32,
				.62
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
				color: palette.ink,
				roughness: .35,
				metalness: .28
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
			position: [
				0,
				.6,
				.74
			],
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("boxGeometry", { args: [
				.7,
				.2,
				.06
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
				color: palette.sage,
				roughness: .2,
				metalness: .05
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
			position: [
				0,
				.78,
				.28
			],
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("boxGeometry", { args: [
				.12,
				.1,
				.12
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
				ref: beacon,
				color: palette.amber,
				emissive: palette.amber,
				emissiveIntensity: .4,
				roughness: .3
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
			position: [
				0,
				.4,
				.88
			],
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("boxGeometry", { args: [
				.92,
				.12,
				.16
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
				color: palette.amber,
				emissive: palette.amber,
				emissiveIntensity: .2
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
			position: [
				.54,
				.42,
				.1
			],
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("boxGeometry", { args: [
				.04,
				.08,
				1.2
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", { color: palette.sage })]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("group", {
			ref: hitch,
			position: [
				0,
				.32,
				-.7
			],
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("boxGeometry", { args: [
				.28,
				.08,
				.22
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
				color: palette.amber,
				metalness: .4,
				roughness: .35
			})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
				position: [
					0,
					.08,
					0
				],
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("boxGeometry", { args: [
					.08,
					.14,
					.08
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", { color: palette.ink })]
			})]
		}),
		[
			[.48, .52],
			[-.48, .52],
			[.48, -.36],
			[-.48, -.36]
		].map(([x, z], i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("group", {
			ref: (node) => {
				wheelRefs.current[i] = node;
			},
			position: [
				x,
				.26,
				z
			],
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
				rotation: [
					0,
					0,
					Math.PI / 2
				],
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("cylinderGeometry", { args: [
					.26,
					.26,
					.16,
					18
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
					color: palette.ink,
					roughness: .85
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
				rotation: [
					0,
					0,
					Math.PI / 2
				],
				position: [
					x > 0 ? .09 : -.09,
					0,
					0
				],
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("cylinderGeometry", { args: [
					.12,
					.12,
					.04,
					12
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
					color: palette.sage,
					metalness: .3
				})]
			})]
		}, `${x}${z}`))
	] });
}
function Arm({ side }) {
	const yaw = (0, import_react.useRef)(null);
	const shoulder = (0, import_react.useRef)(null);
	const elbow = (0, import_react.useRef)(null);
	useFrame(() => {
		const arm = derive(useScenario.getState().t).atlas;
		const spread = .22 + arm.open * .38;
		const pitch = -(.2 + arm.open * .72 + arm.reach * .38);
		const bend = -(.15 + arm.open * .45 + arm.reach * .55);
		if (yaw.current) yaw.current.rotation.y = side * spread;
		if (shoulder.current) shoulder.current.rotation.x = pitch;
		if (elbow.current) elbow.current.rotation.x = bend;
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("group", {
		ref: yaw,
		position: [
			side * .34,
			1.52,
			.06
		],
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("group", {
			ref: shoulder,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("sphereGeometry", { args: [
					.09,
					16,
					12
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
					color: palette.ink,
					metalness: .35,
					roughness: .4
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
					position: [
						0,
						-.3,
						0
					],
					castShadow: true,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("boxGeometry", { args: [
						.1,
						.52,
						.11
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
						color: palette.sage,
						roughness: .4,
						metalness: .16
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("group", {
					ref: elbow,
					position: [
						0,
						-.58,
						0
					],
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("sphereGeometry", { args: [
							.07,
							12,
							10
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", { color: palette.ink })] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
							position: [
								0,
								-.24,
								0
							],
							castShadow: true,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("boxGeometry", { args: [
								.08,
								.42,
								.09
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
								color: palette.paper,
								roughness: .45,
								metalness: .12
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
							position: [
								0,
								-.48,
								.05
							],
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("boxGeometry", { args: [
								.14,
								.05,
								.08
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", { color: palette.ink })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
							position: [
								.045,
								-.54,
								.07
							],
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("boxGeometry", { args: [
								.02,
								.1,
								.025
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", { color: palette.ink })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
							position: [
								-.045,
								-.54,
								.07
							],
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("boxGeometry", { args: [
								.02,
								.1,
								.025
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", { color: palette.ink })]
						})
					]
				})
			]
		})
	});
}
function AtlasVisual() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("group", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
			position: [
				0,
				.1,
				0
			],
			receiveShadow: true,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("cylinderGeometry", { args: [
				.46,
				.5,
				.2,
				20
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
				color: palette.ink,
				roughness: .55,
				metalness: .2
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
			position: [
				0,
				.62,
				0
			],
			castShadow: true,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("cylinderGeometry", { args: [
				.16,
				.18,
				.9,
				16
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
				color: palette.paper,
				roughness: .4,
				metalness: .18
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
			position: [
				0,
				1.22,
				0
			],
			castShadow: true,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("boxGeometry", { args: [
				.7,
				.46,
				.42
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
				color: palette.paper,
				roughness: .48,
				metalness: .1
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
			position: [
				0,
				1.22,
				.22
			],
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("boxGeometry", { args: [
				.36,
				.22,
				.04
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", { color: palette.ink })]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
			position: [
				0,
				1.58,
				0
			],
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("boxGeometry", { args: [
				.28,
				.22,
				.24
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
				color: palette.ink,
				metalness: .3,
				roughness: .35
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
			position: [
				.08,
				1.6,
				.13
			],
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("boxGeometry", { args: [
				.06,
				.05,
				.04
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
				color: palette.sage,
				emissive: palette.sage,
				emissiveIntensity: .4
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Arm, { side: -1 }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Arm, { side: 1 })
	] });
}
function IrisVisual() {
	const rotors = (0, import_react.useRef)(null);
	const gimbal = (0, import_react.useRef)(null);
	const spin = (0, import_react.useRef)(0);
	const lens = (0, import_react.useRef)(null);
	useFrame((_, dt) => {
		const state = useScenario.getState();
		const d = derive(state.t);
		const airborne = d.drone.y > 2;
		const scanning = d.step.id === "verify";
		if (rotors.current) {
			if (!state.reducedMotion && airborne) spin.current += Math.min(dt, .05) * 26;
			rotors.current.rotation.y = state.reducedMotion || !airborne ? 0 : spin.current;
		}
		if (gimbal.current) gimbal.current.rotation.x = scanning ? 1.05 : airborne ? .35 : .1;
		if (lens.current) {
			lens.current.emissive.set(scanning ? palette.amber : palette.sage);
			lens.current.emissiveIntensity = scanning ? .8 : .15;
		}
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("group", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
			castShadow: true,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("sphereGeometry", { args: [
				.22,
				20,
				14
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
				color: palette.paper,
				roughness: .35,
				metalness: .2
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
			scale: [
				1.35,
				.45,
				1
			],
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("sphereGeometry", { args: [
				.2,
				16,
				12
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
				color: palette.ink,
				roughness: .4,
				metalness: .25
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("group", {
			ref: gimbal,
			position: [
				0,
				-.16,
				.08
			],
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("sphereGeometry", { args: [
				.07,
				12,
				10
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", { color: palette.ink })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
				position: [
					0,
					-.02,
					.08
				],
				rotation: [
					Math.PI / 2,
					0,
					0
				],
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("cylinderGeometry", { args: [
					.035,
					.045,
					.08,
					12
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
					ref: lens,
					color: palette.sage,
					emissive: palette.sage,
					emissiveIntensity: .2
				})]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("group", {
			ref: rotors,
			children: [
				[.46, .46],
				[-.46, .46],
				[.46, -.46],
				[-.46, -.46]
			].map(([x, z]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
				position: [
					x,
					.045,
					z
				],
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("cylinderGeometry", { args: [
					.18,
					.18,
					.018,
					16
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
					color: palette.ink,
					transparent: true,
					opacity: .88
				})]
			}, `${x}${z}`))
		}),
		[
			[.46, .46],
			[-.46, .46],
			[.46, -.46],
			[-.46, -.46]
		].map(([x, z]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("group", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
			position: [
				x / 2,
				.02,
				z / 2
			],
			rotation: [
				0,
				Math.atan2(x, z),
				0
			],
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("boxGeometry", { args: [
				.045,
				.03,
				Math.hypot(x, z)
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", { color: palette.sage })]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
			position: [
				x,
				.02,
				z
			],
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("cylinderGeometry", { args: [
				.05,
				.05,
				.06,
				10
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", { color: palette.paper })]
		})] }, `arm${x}${z}`)),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
			position: [
				.12,
				-.2,
				.08
			],
			rotation: [
				0,
				0,
				.2
			],
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("boxGeometry", { args: [
				.02,
				.16,
				.28
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", { color: palette.ink })]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
			position: [
				-.12,
				-.2,
				.08
			],
			rotation: [
				0,
				0,
				-.2
			],
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("boxGeometry", { args: [
				.02,
				.16,
				.28
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", { color: palette.ink })]
		})
	] });
}
function RackVisual({ index }) {
	const plate = (0, import_react.useMemo)(() => plateTexture(rackLabel(index)), [index]);
	const lamp = (0, import_react.useRef)(null);
	const skirt = (0, import_react.useRef)(null);
	const ink = (0, import_react.useMemo)(() => new Color(), []);
	useFrame(() => {
		const rack = derive(useScenario.getState().t).racks[index];
		const lampMat = lamp.current;
		const skirtMat = skirt.current;
		if (!lampMat || !skirtMat || !rack) return;
		if (rack.tone === "moving") {
			lampMat.color.set(palette.amber);
			lampMat.emissive.set(palette.amber);
			lampMat.emissiveIntensity = 1.6;
			skirtMat.color.set(palette.amber);
		} else if (rack.tone === "verified") {
			lampMat.color.set(palette.paper);
			lampMat.emissive.set(palette.paper);
			lampMat.emissiveIntensity = 2.2;
			skirtMat.color.set(palette.paper);
		} else if (rack.tone === "placed") {
			lampMat.color.set(palette.sage);
			lampMat.emissive.set(palette.sage);
			lampMat.emissiveIntensity = 1.1;
			skirtMat.color.set(palette.sage);
		} else {
			lampMat.color.set(palette.sage);
			lampMat.emissive.set(ink.set("#000000"));
			lampMat.emissiveIntensity = 0;
			skirtMat.color.set(palette.ink);
		}
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("group", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
			position: [
				0,
				1.02,
				0
			],
			castShadow: true,
			receiveShadow: true,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("boxGeometry", { args: [
				.66,
				1.96,
				.8
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
				color: palette.paper,
				roughness: .62,
				metalness: .08
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
			position: [
				0,
				1.05,
				.34
			],
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("boxGeometry", { args: [
				.5,
				1.7,
				.04
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
				color: palette.ink,
				roughness: .4,
				metalness: .25
			})]
		}),
		[
			.45,
			.15,
			-.15,
			-.45,
			-.75
		].map((y) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
			position: [
				0,
				1.15 + y,
				.37
			],
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("boxGeometry", { args: [
				.42,
				.035,
				.02
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
				color: palette.sage,
				roughness: .5
			})]
		}, y)),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
			position: [
				0,
				.08,
				0
			],
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("boxGeometry", { args: [
				.7,
				.06,
				.84
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
				ref: skirt,
				color: palette.ink
			})]
		}),
		[
			[.24, .28],
			[-.24, .28],
			[.24, -.28],
			[-.24, -.28]
		].map(([x, z]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
			position: [
				x,
				.06,
				z
			],
			rotation: [
				0,
				0,
				Math.PI / 2
			],
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("cylinderGeometry", { args: [
				.05,
				.05,
				.06,
				10
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", { color: palette.ink })]
		}, `${x}${z}`)),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
			position: [
				0,
				1.35,
				.405
			],
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("planeGeometry", { args: [.42, .2] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshBasicMaterial", {
				map: plate,
				toneMapped: false
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
			position: [
				0,
				2.08,
				0
			],
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("sphereGeometry", { args: [
				.07,
				12,
				12
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
				ref: lamp,
				color: palette.sage,
				emissive: palette.sage,
				emissiveIntensity: 0
			})]
		})
	] });
}
function CartVisual() {
	const body = (0, import_react.useRef)(null);
	const lamp = (0, import_react.useRef)(null);
	useFrame(() => {
		const hot = derive(useScenario.getState().t).block.hot;
		if (body.current) {
			body.current.color.set(hot ? palette.signal : palette.sage);
			body.current.emissive.set(hot ? palette.signal : "#000000");
			body.current.emissiveIntensity = hot ? .28 : 0;
		}
		if (lamp.current) {
			lamp.current.color.set(hot ? palette.signal : palette.sage);
			lamp.current.emissive.set(hot ? palette.signal : "#000000");
			lamp.current.emissiveIntensity = hot ? .9 : .05;
		}
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("group", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
			position: [
				0,
				.42,
				0
			],
			castShadow: true,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("boxGeometry", { args: [
				.85,
				.55,
				1.25
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
				ref: body,
				color: palette.sage,
				roughness: .62
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
			position: [
				0,
				.74,
				-.15
			],
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("boxGeometry", { args: [
				.7,
				.16,
				.7
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", { color: palette.ink })]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
			position: [
				0,
				.78,
				.42
			],
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("boxGeometry", { args: [
				.55,
				.22,
				.28
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", { color: palette.paper })]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
			position: [
				0,
				1.15,
				-.48
			],
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("boxGeometry", { args: [
				.08,
				.9,
				.08
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", { color: palette.ink })]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
			position: [
				0,
				1.62,
				-.48
			],
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("sphereGeometry", { args: [
				.1,
				12,
				10
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
				ref: lamp,
				color: palette.sage,
				emissive: palette.sage,
				emissiveIntensity: .05
			})]
		}),
		[
			[.32, .4],
			[-.32, .4],
			[.32, -.4],
			[-.32, -.4]
		].map(([x, z]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
			position: [
				x,
				.1,
				z
			],
			rotation: [
				0,
				0,
				Math.PI / 2
			],
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("cylinderGeometry", { args: [
				.1,
				.1,
				.08,
				12
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", { color: palette.ink })]
		}, `${x}${z}`))
	] });
}
//#endregion
export { RackVisual as a, KeelVisual as i, CartVisual as n, IrisVisual as r, AtlasVisual as t };
