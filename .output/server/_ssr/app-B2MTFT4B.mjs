import { _ as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { i as useAuth } from "./auth-DXST9rLE.mjs";
import { F as CircleCheck, G as Activity, H as Bot, N as CodeXml, P as Clock, R as ChartColumn, j as Crown, k as FileText, m as PenLine, r as Workflow, t as Zap, u as Search, v as MessageSquare } from "../_libs/lucide-react.mjs";
import { a as Pill, n as Glass, t as EmptyState } from "./ui-Cty_DvZx.mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { c as fetchUserAgents, i as fetchConversations, o as fetchProfile, s as fetchQuotaStatus } from "./nexora-api-BP7yAqsm.mjs";
import { n as useQuery } from "../_libs/tanstack__react-query.mjs";
import { t as PromptBox } from "./PromptBox-BpnG59vF.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/app-B2MTFT4B.js
var import_jsx_runtime = require_jsx_runtime();
var quick = [
	{
		label: "Create an Agent",
		icon: Bot,
		to: "/app/studio"
	},
	{
		label: "Research a Topic",
		icon: Search,
		to: "/app/workspace"
	},
	{
		label: "Analyze a Document",
		icon: FileText,
		to: "/app/workspace"
	},
	{
		label: "Generate Content",
		icon: PenLine,
		to: "/app/workspace"
	},
	{
		label: "Write Code",
		icon: CodeXml,
		to: "/app/workspace"
	},
	{
		label: "Analyze Data",
		icon: ChartColumn,
		to: "/app/workspace"
	},
	{
		label: "Build a Workflow",
		icon: Workflow,
		to: "/app/workflows"
	}
];
function formatTrialCountdown(trialEndsAt) {
	if (!trialEndsAt) return "Ended";
	const diffMs = new Date(trialEndsAt).getTime() - Date.now();
	if (diffMs <= 0) return "Expired (Free Plan)";
	const days = Math.floor(diffMs / 864e5);
	const hours = Math.floor(diffMs % 864e5 / 36e5);
	if (days > 0) return `${days}d ${hours}h left`;
	return `${hours}h left`;
}
function Dashboard() {
	const { user } = useAuth();
	const userId = user?.id ?? "";
	const { data: profile } = useQuery({
		queryKey: ["profile", userId],
		queryFn: () => fetchProfile(userId),
		enabled: Boolean(userId)
	});
	const { data: quota } = useQuery({
		queryKey: ["quota", userId],
		queryFn: () => fetchQuotaStatus(userId),
		enabled: Boolean(userId)
	});
	const { data: userAgents = [] } = useQuery({
		queryKey: ["agents", userId],
		queryFn: () => fetchUserAgents(userId),
		enabled: Boolean(userId)
	});
	const { data: conversations = [] } = useQuery({
		queryKey: ["conversations", userId],
		queryFn: () => fetchConversations(userId),
		enabled: Boolean(userId)
	});
	const displayName = profile?.full_name || user?.user_metadata?.["full_name"] || user?.email?.split("@")[0] || "there";
	const displayEmail = profile?.email || user?.email || "";
	const planLabel = quota ? quota.effective_plan === "trial" ? "7-Day Free Trial" : quota.effective_plan === "premium" ? "Premium Plan" : "Free Plan" : "Loading...";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-5xl",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-border/60 pb-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm font-medium",
					children: displayName
				}), displayEmail && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-muted-foreground",
					children: displayEmail
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Pill, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crown, { className: "size-3 text-highlight" }), planLabel] }),
						quota?.is_trial_active && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Pill, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "size-3 text-highlight" }),
							"Trial: ",
							formatTrialCountdown(quota.trial_ends_at)
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Pill, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, { className: "size-3 text-highlight" }), quota ? `${quota.remaining}/${quota.daily_limit} credits left today` : "..."] })
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col items-center pt-4 text-center",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "orb size-14" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
					className: "mt-5 text-2xl font-medium tracking-tight sm:text-3xl",
					children: [
						"Welcome back, ",
						displayName,
						"! What would you like to accomplish today?"
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-8 flex flex-wrap gap-2",
				children: [
					"Summarize this week's AI news",
					"Draft a launch email",
					"Plan my study schedule"
				].map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, { children: s }, s))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-3",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PromptBox, { customAgents: userAgents })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7",
				children: quick.map((q) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: q.to,
					className: "glass rounded-xl p-3 text-xs hover:bg-accent",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(q.icon, { className: "mb-2 size-4 text-highlight" }), q.label]
				}, q.label))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-8 grid gap-3 sm:grid-cols-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Glass, {
						className: "p-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between text-sm text-muted-foreground",
								children: ["Daily credits remaining", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, { className: "size-4 text-highlight" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 text-3xl font-semibold",
								children: quota ? quota.remaining : "—"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-xs text-muted-foreground",
								children: quota ? `${quota.used_today} used of ${quota.daily_limit} today (IST)` : "Loading quota..."
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Glass, {
						className: "p-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between text-sm text-muted-foreground",
								children: ["My custom agents", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bot, { className: "size-4 text-highlight" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 text-3xl font-semibold",
								children: userAgents.length
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-xs text-muted-foreground",
								children: "Saved in your workspace"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Glass, {
						className: "p-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between text-sm text-muted-foreground",
								children: ["Conversations", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, { className: "size-4 text-highlight" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 text-3xl font-semibold",
								children: conversations.length
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-xs text-muted-foreground",
								children: "Total saved threads"
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-3 grid gap-3 md:grid-cols-2",
				children: [userAgents.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
					icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bot, { className: "size-5" }),
					title: "No custom agents yet",
					text: "Create a specialized AI agent in Agent Studio.",
					action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/app/studio",
						className: "text-xs text-highlight hover:underline",
						children: "Open Agent Studio →"
					})
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Glass, {
					className: "p-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-3 flex items-center justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-sm font-medium",
							children: "Your Agents"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/app/agents",
							className: "text-xs text-highlight hover:underline",
							children: "View all"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "space-y-2",
						children: userAgents.slice(0, 4).map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between rounded-lg bg-secondary/40 px-3 py-2 text-xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-medium",
								children: a.name
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "line-clamp-1 text-muted-foreground",
								children: a.description || "Custom AI agent"
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "size-3.5 shrink-0 text-highlight" })]
						}, a.id))
					})]
				}), conversations.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
					icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, { className: "size-5" }),
					title: "No conversations yet",
					text: "Start a chat in AI Workspace to see your history here."
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Glass, {
					className: "p-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-3 flex items-center justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-sm font-medium",
							children: "Recent Conversations"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/app/history",
							className: "text-xs text-highlight hover:underline",
							children: "View all"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "space-y-2",
						children: conversations.slice(0, 4).map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/app/workspace",
							search: { c: c.id },
							className: "flex items-center justify-between rounded-lg bg-secondary/40 px-3 py-2 text-xs hover:bg-accent",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "line-clamp-1 font-medium",
								children: c.title
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "shrink-0 text-muted-foreground",
								children: new Date(c.created_at).toLocaleDateString()
							})]
						}, c.id))
					})]
				})]
			})
		]
	});
}
//#endregion
export { Dashboard as component };
