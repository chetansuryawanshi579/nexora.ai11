import { _ as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { c as Sparkles } from "../_libs/lucide-react.mjs";
import { i as PageHeader, t as EmptyState } from "./ui-Cty_DvZx.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/settings-tTh0uVTq.js
var import_jsx_runtime = require_jsx_runtime();
function Page() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-5xl",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			title: "Settings",
			description: "Preferences, AI defaults and security."
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
			icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "size-5" }),
			title: "Settings",
			text: "This section will fill in once your account and AI engine are connected."
		})]
	});
}
//#endregion
export { Page as component };
