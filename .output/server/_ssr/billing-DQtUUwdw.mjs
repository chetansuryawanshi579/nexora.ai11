import { _ as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { i as useAuth } from "./auth-DXST9rLE.mjs";
import { P as Clock, j as Crown, t as Zap, x as LoaderCircle } from "../_libs/lucide-react.mjs";
import { a as Pill, i as PageHeader, n as Glass } from "./ui-Cty_DvZx.mjs";
import { t as Button } from "./button-CKQfT8su.mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { s as fetchQuotaStatus } from "./nexora-api-BP7yAqsm.mjs";
import { n as useQuery } from "../_libs/tanstack__react-query.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/billing-DQtUUwdw.js
var import_jsx_runtime = require_jsx_runtime();
function Page() {
	const { user } = useAuth();
	const userId = user?.id ?? "";
	const { data: quota, isLoading } = useQuery({
		queryKey: ["quota", userId],
		queryFn: () => fetchQuotaStatus(userId),
		enabled: Boolean(userId)
	});
	const planTitle = quota?.effective_plan === "trial" ? "7-Day Free Trial" : quota?.effective_plan === "premium" ? "Premium Plan" : "Free Plan";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-4xl",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			title: "Billing",
			description: "Your plan, trial status and daily credits."
		}), isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center gap-2 text-sm text-muted-foreground",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin" }), "Loading subscription details..."]
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-4 md:grid-cols-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Glass, {
				className: "p-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-sm text-muted-foreground",
							children: "Current Plan"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Pill, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crown, { className: "size-3 text-highlight" }), planTitle] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 text-2xl font-semibold",
						children: planTitle
					}),
					quota?.is_trial_active && quota.trial_ends_at ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-2 flex items-center gap-1.5 text-xs text-muted-foreground",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "size-3.5 text-highlight" }),
							"Trial ends on ",
							new Date(quota.trial_ends_at).toLocaleString()
						]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-xs text-muted-foreground",
						children: quota?.effective_plan === "free" ? "Includes 10 daily AI credits (resets at midnight IST)." : "Premium limits active."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-6",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							className: "bg-gradient-primary shadow-glow",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/pricing",
								children: "View Upgrade Plans (Razorpay coming soon)"
							})
						})
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Glass, {
				className: "p-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-sm text-muted-foreground",
							children: "Daily Usage (Asia/Kolkata)"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, { className: "size-4 text-highlight" })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 text-3xl font-semibold",
						children: quota ? `${quota.remaining} / ${quota.daily_limit}` : "—"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-xs text-muted-foreground",
						children: quota ? `${quota.used_today} credits used today (${quota.ist_date})` : ""
					})
				]
			})]
		})]
	});
}
//#endregion
export { Page as component };
