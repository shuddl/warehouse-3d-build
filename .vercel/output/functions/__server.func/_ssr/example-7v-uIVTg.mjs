import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { a as STEPS, o as Stage } from "./stage-DPweKn4X.mjs";
import { n as Route } from "./router-C958c9Mc.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/example-7v-uIVTg.js
var import_jsx_runtime = require_jsx_runtime();
function cueTime(at) {
	const step = STEPS.find((item) => item.id === at);
	if (!step) return 0;
	if (at === "post") return step.start + (step.end - step.start) * .55;
	return step.start;
}
function ExamplePage() {
	const { at } = Route.useSearch();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stage, { cue: at ? cueTime(at) : null });
}
//#endregion
export { ExamplePage as component };
