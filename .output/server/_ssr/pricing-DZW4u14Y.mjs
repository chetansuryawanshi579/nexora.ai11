import { _ as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { L as Check } from "../_libs/lucide-react.mjs";
import { n as Glass } from "./ui-Cty_DvZx.mjs";
import { t as Button } from "./button-CKQfT8su.mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as plans } from "./data-D9HxYk90.mjs";
import { n as SiteNav, t as SiteFooter } from "./Site-DvC03SNf.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/pricing-DZW4u14Y.js
var import_jsx_runtime = require_jsx_runtime();
function Pricing() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteNav, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mx-auto max-w-6xl px-5 py-20",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "text-center",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-gradient text-4xl font-semibold tracking-tight sm:text-5xl",
					children: "Plans for every AI workforce"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 text-muted-foreground",
					children: "Start free. Upgrade anytime. Billed securely in INR."
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-14 grid gap-5 md:grid-cols-3",
				children: plans.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Glass, {
					className: `flex flex-col p-7 ${p.featured ? "shadow-glow ring-1 ring-primary" : ""}`,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-lg font-medium",
								children: p.name
							}), p.featured && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "rounded-full bg-gradient-primary px-2.5 py-0.5 text-xs text-primary-foreground",
								children: "Popular"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-4 text-4xl font-semibold",
							children: [p.price, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-sm font-normal text-muted-foreground",
								children: [" ", p.period]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-6 flex-1 space-y-3 text-sm",
							children: p.features.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "flex gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "size-4 shrink-0 text-success" }), f]
							}, f))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							className: `mt-8 ${p.featured ? "bg-gradient-primary" : ""}`,
							variant: p.featured ? "default" : "secondary",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/auth",
								children: p.cta
							})
						})
					]
				}, p.name))
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteFooter, {})
	] });
}
//#endregion
export { Pricing as component };
