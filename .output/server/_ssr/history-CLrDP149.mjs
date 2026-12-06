import { _ as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { i as useAuth } from "./auth-DXST9rLE.mjs";
import { D as History, o as Trash2, v as MessageSquare, x as LoaderCircle } from "../_libs/lucide-react.mjs";
import { i as PageHeader, n as Glass, t as EmptyState } from "./ui-Cty_DvZx.mjs";
import { t as Button } from "./button-CKQfT8su.mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { i as fetchConversations, n as deleteConversation } from "./nexora-api-BP7yAqsm.mjs";
import { i as useQueryClient, n as useQuery, t as useMutation } from "../_libs/tanstack__react-query.mjs";
import { n as toast } from "../_libs/sonner.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/history-CLrDP149.js
var import_jsx_runtime = require_jsx_runtime();
function Page() {
	const { user } = useAuth();
	const userId = user?.id ?? "";
	const queryClient = useQueryClient();
	const { data: conversations = [], isLoading } = useQuery({
		queryKey: ["conversations", userId],
		queryFn: () => fetchConversations(userId),
		enabled: Boolean(userId)
	});
	const deleteMutation = useMutation({
		mutationFn: (id) => deleteConversation(id),
		onSuccess: () => {
			toast.success("Conversation deleted");
			queryClient.invalidateQueries({ queryKey: ["conversations", userId] });
		},
		onError: (err) => {
			toast.error(err instanceof Error ? err.message : "Could not delete conversation");
		}
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-5xl",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			title: "Conversation History",
			description: "Find and reopen past conversations.",
			action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				asChild: true,
				className: "bg-gradient-primary shadow-glow",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/app/workspace",
					children: "New Chat"
				})
			})
		}), isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center gap-2 text-sm text-muted-foreground",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin" }), "Loading conversation history..."]
		}) : conversations.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
			icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(History, { className: "size-5" }),
			title: "No conversations yet",
			text: "Start a chat in AI Workspace and it will appear here automatically.",
			action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				asChild: true,
				size: "sm",
				className: "bg-gradient-primary",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/app/workspace",
					children: "Start a Chat"
				})
			})
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "space-y-3",
			children: conversations.map((conv) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Glass, {
				className: "flex items-center justify-between gap-4 p-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/app/workspace",
					search: { c: conv.id },
					className: "flex min-w-0 flex-1 items-center gap-3 hover:opacity-90",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "grid size-9 shrink-0 place-items-center rounded-lg bg-accent text-highlight",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, { className: "size-4" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "truncate text-sm font-medium",
							children: conv.title
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted-foreground",
							children: new Date(conv.created_at).toLocaleString()
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					"aria-label": "Delete conversation",
					onClick: () => deleteMutation.mutate(conv.id),
					disabled: deleteMutation.isPending,
					className: "rounded-md p-2 text-muted-foreground hover:bg-destructive/15 hover:text-destructive",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-4" })
				})]
			}, conv.id))
		})]
	});
}
//#endregion
export { Page as component };
