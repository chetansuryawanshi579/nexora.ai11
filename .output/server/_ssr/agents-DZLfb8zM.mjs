import { _ as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { i as useAuth } from "./auth-DXST9rLE.mjs";
import { H as Bot, f as Plus, o as Trash2, x as LoaderCircle } from "../_libs/lucide-react.mjs";
import { i as PageHeader, n as Glass, t as EmptyState } from "./ui-Cty_DvZx.mjs";
import { t as Button } from "./button-CKQfT8su.mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { c as fetchUserAgents, r as deleteUserAgent } from "./nexora-api-BP7yAqsm.mjs";
import { i as useQueryClient, n as useQuery, t as useMutation } from "../_libs/tanstack__react-query.mjs";
import { n as toast } from "../_libs/sonner.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/agents-DZLfb8zM.js
var import_jsx_runtime = require_jsx_runtime();
function Page() {
	const { user } = useAuth();
	const userId = user?.id ?? "";
	const queryClient = useQueryClient();
	const { data: userAgents = [], isLoading } = useQuery({
		queryKey: ["agents", userId],
		queryFn: () => fetchUserAgents(userId),
		enabled: Boolean(userId)
	});
	const removeMutation = useMutation({
		mutationFn: (id) => deleteUserAgent(id),
		onSuccess: () => {
			toast.success("Agent deleted");
			queryClient.invalidateQueries({ queryKey: ["agents", userId] });
		},
		onError: (err) => {
			toast.error(err instanceof Error ? err.message : "Could not delete agent");
		}
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-5xl",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			title: "My Agents",
			description: "Manage, activate and test your AI agents.",
			action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				asChild: true,
				className: "bg-gradient-primary shadow-glow",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/app/studio",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "mr-1.5 size-4" }), "New Agent"]
				})
			})
		}), isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center gap-2 text-sm text-muted-foreground",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin" }), "Loading your agents..."]
		}) : userAgents.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
			icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bot, { className: "size-5" }),
			title: "No custom agents yet",
			text: "Create your first custom AI agent in Agent Studio.",
			action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				asChild: true,
				size: "sm",
				className: "bg-gradient-primary",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/app/studio",
					children: "Open Agent Studio"
				})
			})
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-3",
			children: userAgents.map((agent) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Glass, {
				className: "flex flex-col justify-between p-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "grid size-8 place-items-center rounded-lg bg-accent text-highlight",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bot, { className: "size-4" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-medium",
								children: agent.name
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							"aria-label": `Delete ${agent.name}`,
							onClick: () => removeMutation.mutate(agent.id),
							disabled: removeMutation.isPending,
							className: "rounded-md p-1.5 text-muted-foreground hover:bg-destructive/15 hover:text-destructive",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-4" })
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-xs text-muted-foreground",
						children: agent.description || "Custom NEXORA AI agent"
					}),
					agent.instructions && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 line-clamp-3 rounded-lg bg-secondary/40 p-2.5 text-xs text-muted-foreground",
						children: agent.instructions
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4 flex items-center justify-between border-t border-border/60 pt-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-[11px] text-muted-foreground",
						children: ["Created ", new Date(agent.created_at).toLocaleDateString()]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/app/workspace",
						className: "text-xs text-highlight hover:underline",
						children: "Use in Workspace →"
					})]
				})]
			}, agent.id))
		})]
	});
}
//#endregion
export { Page as component };
