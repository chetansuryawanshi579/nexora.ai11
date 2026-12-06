import { n as __toESM } from "../_runtime.mjs";
import { _ as require_jsx_runtime, v as require_react } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { i as useAuth } from "./auth-DXST9rLE.mjs";
import { D as History, H as Bot, M as CreditCard, O as FolderKanban, V as Boxes, a as UserRound, b as LogOut, f as Plus, i as WandSparkles, j as Crown, l as Settings, n as X, p as Plug, r as Workflow, s as Tag, v as MessageSquare, w as LayoutGrid, x as LoaderCircle, y as Menu } from "../_libs/lucide-react.mjs";
import { o as cn, r as Logo } from "./ui-Cty_DvZx.mjs";
import { t as Button } from "./button-CKQfT8su.mjs";
import { b as Link, g as Outlet, p as useRouterState, x as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as toast } from "../_libs/sonner.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/app-QwzY_RNW.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var nav = [
	{
		to: "/app",
		label: "Overview",
		icon: LayoutGrid
	},
	{
		to: "/app/workspace",
		label: "AI Workspace",
		icon: MessageSquare
	},
	{
		to: "/app/agents",
		label: "My Agents",
		icon: Bot
	},
	{
		to: "/app/studio",
		label: "Agent Studio",
		icon: WandSparkles
	},
	{
		to: "/app/tools",
		label: "AI Tools",
		icon: Boxes
	},
	{
		to: "/app/workflows",
		label: "Workflows",
		icon: Workflow
	},
	{
		to: "/app/integrations",
		label: "Integrations",
		icon: Plug
	},
	{
		to: "/app/projects",
		label: "Projects",
		icon: FolderKanban
	},
	{
		to: "/app/history",
		label: "History",
		icon: History
	}
];
var account = [
	{
		to: "/pricing",
		label: "Pricing",
		icon: Tag
	},
	{
		to: "/app/billing",
		label: "Billing",
		icon: CreditCard
	},
	{
		to: "/app/profile",
		label: "Profile",
		icon: UserRound
	},
	{
		to: "/app/settings",
		label: "Settings",
		icon: Settings
	}
];
function NavItem({ to, label, icon: Icon, onClick }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
		to,
		onClick,
		activeOptions: { exact: true },
		className: "flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-sidebar-foreground/75 hover:bg-sidebar-accent hover:text-sidebar-foreground",
		activeProps: { className: "bg-sidebar-accent !text-sidebar-foreground" },
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "size-4" }), label]
	});
}
function AppLayout() {
	const [open, setOpen] = (0, import_react.useState)(false);
	const { user, loading, configured, signOut } = useAuth();
	const navigate = useNavigate();
	const pathname = useRouterState({ select: (state) => state.location.pathname });
	const isAppRoute = pathname === "/app" || pathname.startsWith("/app/");
	const close = () => setOpen(false);
	(0, import_react.useEffect)(() => {
		if (!loading && configured && !user && isAppRoute && pathname !== "/app/workspace") navigate({
			to: "/auth",
			replace: true
		});
	}, [
		loading,
		configured,
		user,
		isAppRoute,
		pathname,
		navigate
	]);
	const handleSignOut = async () => {
		await signOut();
		toast.success("Signed out");
		navigate({
			to: "/auth",
			replace: true
		});
	};
	if (loading) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "grid min-h-screen place-items-center",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "glass flex items-center gap-3 rounded-2xl px-6 py-4 text-sm text-muted-foreground",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin text-highlight" }), "Restoring your NEXORA session..."]
		})
	});
	if (configured && !user) {
		if (pathname === "/app/workspace") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {});
		return null;
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex min-h-screen gap-3 p-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
			className: cn("glass fixed inset-y-3 left-3 z-40 flex w-64 flex-col rounded-2xl bg-sidebar p-4 transition-transform lg:sticky lg:top-3 lg:h-[calc(100vh-1.5rem)] lg:translate-x-0", open ? "translate-x-0" : "-translate-x-[120%]"),
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-5 flex items-center justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Logo, {})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						"aria-label": "Close menu",
						onClick: close,
						className: "lg:hidden",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-4" })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					asChild: true,
					variant: "secondary",
					className: "justify-start",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/app/workspace",
						onClick: close,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {}), "New Chat"]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
					className: "mt-5 flex-1 space-y-0.5 overflow-y-auto",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "px-3 pb-1 text-xs text-muted-foreground",
							children: "Workspace"
						}),
						nav.map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavItem, {
							...n,
							onClick: close
						}, n.to)),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "my-3 h-px bg-sidebar-border" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "px-3 pb-1 text-xs text-muted-foreground",
							children: "Account"
						}),
						account.map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavItem, {
							...n,
							onClick: close
						}, n.to)),
						user && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => void handleSignOut(),
							className: "flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-sidebar-foreground/75 hover:bg-sidebar-accent hover:text-sidebar-foreground",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { className: "size-4" }), "Sign out"]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4 rounded-xl bg-sidebar-accent p-4 text-center",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crown, { className: "mx-auto size-4 text-highlight" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm font-medium",
							children: "Upgrade to premium"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-xs text-muted-foreground",
							children: "Unlimited agents, workflows and multi-agent runs."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							size: "sm",
							className: "mt-3 w-full bg-gradient-primary",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/pricing",
								children: "Upgrade"
							})
						})
					]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
			className: "glass min-w-0 flex-1 rounded-2xl p-5 sm:p-8",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					"aria-label": "Open menu",
					onClick: () => setOpen(true),
					className: "mb-4 lg:hidden",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, { className: "size-5" })
				}),
				!configured && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-6 rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-xs text-amber-200",
					children: [
						"Supabase is not configured yet. Add ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
							className: "font-mono",
							children: "VITE_SUPABASE_URL"
						}),
						" ",
						"and ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
							className: "font-mono",
							children: "VITE_SUPABASE_ANON_KEY"
						}),
						" to",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
							className: "font-mono",
							children: ".env"
						}),
						" to enable authentication and persistence."
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {})
			]
		})]
	});
}
//#endregion
export { AppLayout as component };
