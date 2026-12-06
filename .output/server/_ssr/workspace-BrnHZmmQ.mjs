import { n as __toESM } from "../_runtime.mjs";
import { _ as require_jsx_runtime, v as require_react } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { i as useAuth } from "./auth-DXST9rLE.mjs";
import { A as Download, B as Brain, C as Lightbulb, E as Image, S as ListChecks, c as Sparkles, f as Plus, k as FileText, t as Zap, v as MessageSquare, x as LoaderCircle } from "../_libs/lucide-react.mjs";
import { a as Pill, n as Glass, o as cn, r as Logo } from "./ui-Cty_DvZx.mjs";
import { n as buttonVariants } from "./button-CKQfT8su.mjs";
import { b as Link, x as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as fetchMessages, c as fetchUserAgents, l as generateWithAI, s as fetchQuotaStatus, u as sendNexoraPrompt } from "./nexora-api-BP7yAqsm.mjs";
import { i as useQueryClient, n as useQuery } from "../_libs/tanstack__react-query.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { n as aiProviders, r as defaultAIProvider, t as PromptBox } from "./PromptBox-BpnG59vF.mjs";
import { t as Route } from "./workspace-BmH-Uc2u.mjs";
import { a as AlertDialogDescription$1, c as AlertDialogTitle$1, i as AlertDialogContent$1, n as AlertDialogAction$1, o as AlertDialogOverlay$1, r as AlertDialogCancel$1, s as AlertDialogPortal$1, t as AlertDialog$1 } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/workspace-BrnHZmmQ.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var AlertDialog = AlertDialog$1;
var AlertDialogPortal = AlertDialogPortal$1;
var AlertDialogOverlay = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogOverlay$1, {
	className: cn("fixed inset-0 z-50 bg-black/80 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0", className),
	...props,
	ref
}));
AlertDialogOverlay.displayName = AlertDialogOverlay$1.displayName;
var AlertDialogContent = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogPortal, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogOverlay, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogContent$1, {
	ref,
	className: cn("fixed left-[50%] top-[50%] z-50 grid w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 border bg-background p-6 shadow-lg duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 sm:rounded-lg", className),
	...props
})] }));
AlertDialogContent.displayName = AlertDialogContent$1.displayName;
var AlertDialogHeader = ({ className, ...props }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	className: cn("flex flex-col space-y-2 text-center sm:text-left", className),
	...props
});
AlertDialogHeader.displayName = "AlertDialogHeader";
var AlertDialogFooter = ({ className, ...props }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	className: cn("flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2", className),
	...props
});
AlertDialogFooter.displayName = "AlertDialogFooter";
var AlertDialogTitle = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogTitle$1, {
	ref,
	className: cn("text-lg font-semibold", className),
	...props
}));
AlertDialogTitle.displayName = AlertDialogTitle$1.displayName;
var AlertDialogDescription = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogDescription$1, {
	ref,
	className: cn("text-sm text-muted-foreground", className),
	...props
}));
AlertDialogDescription.displayName = AlertDialogDescription$1.displayName;
var AlertDialogAction = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogAction$1, {
	ref,
	className: cn(buttonVariants(), className),
	...props
}));
AlertDialogAction.displayName = AlertDialogAction$1.displayName;
var AlertDialogCancel = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogCancel$1, {
	ref,
	className: cn(buttonVariants({ variant: "outline" }), "mt-2 sm:mt-0", className),
	...props
}));
AlertDialogCancel.displayName = AlertDialogCancel$1.displayName;
var PREVIEW_MESSAGE_COUNT_KEY = "nexora.previewMessages";
var complexPromptPattern = /\b(?:multi[- ]agent|workflow|automation|automate|orchestrat(?:e|ion)|end[- ]to[- ]end|full[- ]stack|production[- ]ready)\b|\b(?:build|create|develop|design|implement)\b.{0,80}\b(?:(?:complete|full|entire)\s+)?(?:app(?:lication)?|website|platform|system|chatbot)\b/i;
function isComplexPreviewPrompt(prompt) {
	const trimmedPrompt = prompt.trim();
	const numberedItems = trimmedPrompt.match(/(?:^|\n)\s*(?:\d+[.)]|[-*])\s+/g) ?? [];
	return trimmedPrompt.length > 500 || complexPromptPattern.test(trimmedPrompt) || numberedItems.length >= 3;
}
var capabilities = [
	{
		icon: MessageSquare,
		title: "Chat naturally, get personal advice",
		description: "Build a chatbot that understands everyday language and tailors advice to each person."
	},
	{
		icon: FileText,
		title: "Make complex research easier",
		description: "Create an app that analyzes research papers and summarizes the key ideas."
	},
	{
		icon: Sparkles,
		title: "Create code, scripts, music & more",
		description: "Explore ideas and generate creative content across different formats."
	}
];
function Workspace() {
	const { c: searchConversationId } = Route.useSearch();
	const navigate = useNavigate();
	const queryClient = useQueryClient();
	const { user, getAccessToken } = useAuth();
	const userId = user?.id ?? "";
	const [conversationId, setConversationId] = (0, import_react.useState)(searchConversationId ?? null);
	const [msgs, setMsgs] = (0, import_react.useState)([]);
	const [pending, setPending] = (0, import_react.useState)(false);
	const [provider, setProvider] = (0, import_react.useState)(defaultAIProvider);
	const [previewReady, setPreviewReady] = (0, import_react.useState)(false);
	const [previewCount, setPreviewCount] = (0, import_react.useState)(0);
	const [gateReason, setGateReason] = (0, import_react.useState)("message-limit");
	const [gateOpen, setGateOpen] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const storedCount = Number(sessionStorage.getItem("nexora.previewMessages") ?? "0");
		setPreviewCount(Number.isSafeInteger(storedCount) && storedCount > 0 ? storedCount : 0);
		setPreviewReady(true);
	}, []);
	(0, import_react.useEffect)(() => {
		setConversationId(searchConversationId ?? null);
		if (!searchConversationId) setMsgs([]);
	}, [searchConversationId]);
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
	const { data: storedMessages } = useQuery({
		queryKey: ["messages", conversationId],
		queryFn: () => fetchMessages(conversationId),
		enabled: Boolean(conversationId && userId)
	});
	(0, import_react.useEffect)(() => {
		if (storedMessages) setMsgs(storedMessages.map((m) => ({
			role: m.role === "assistant" ? "ai" : "user",
			text: m.content
		})));
	}, [storedMessages]);
	const startNewChat = () => {
		setConversationId(null);
		setMsgs([]);
		navigate({
			to: "/app/workspace",
			search: {}
		});
	};
	const exportChat = () => {
		if (msgs.length === 0) {
			toast("Nothing to export yet.");
			return;
		}
		const content = msgs.map((m) => `${m.role === "user" ? "You" : "NEXORA AI"}:\n${m.text}`).join("\n\n---\n\n");
		const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
		const url = URL.createObjectURL(blob);
		const a = document.createElement("a");
		a.href = url;
		a.download = `nexora-chat-${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.txt`;
		a.click();
		URL.revokeObjectURL(url);
	};
	const send = async (text, selectedProvider, agentSelection) => {
		if (!user) {
			if (!previewReady) return false;
			if (previewCount >= 10) {
				setGateReason("message-limit");
				setGateOpen(true);
				return false;
			}
			if (isComplexPreviewPrompt(text)) {
				setGateReason("complex-task");
				setGateOpen(true);
				return false;
			}
		}
		if (user && quota && quota.remaining <= 0) {
			toast.error("Daily credit limit reached", { description: `You have used all ${quota.daily_limit} credits for today. Credits reset at midnight IST.` });
			return false;
		}
		setMsgs((messages) => [...messages, {
			role: "user",
			text
		}]);
		setPending(true);
		try {
			let replyText;
			if (user) {
				const token = await getAccessToken();
				if (!token) throw new Error("SESSION_EXPIRED: Your session has expired. Please sign in again.");
				const result = await sendNexoraPrompt({
					userId: user.id,
					accessToken: token,
					prompt: text,
					conversationId,
					agentId: agentSelection?.id,
					agentInstructions: agentSelection?.instructions,
					requestType: "workspace_chat"
				});
				replyText = result.text;
				if (!conversationId && result.conversationId) {
					setConversationId(result.conversationId);
					navigate({
						to: "/app/workspace",
						search: { c: result.conversationId },
						replace: true
					});
				}
				queryClient.invalidateQueries({ queryKey: ["quota", user.id] });
				queryClient.invalidateQueries({ queryKey: ["conversations", user.id] });
			} else replyText = (await generateWithAI({ data: {
				prompt: text,
				provider: selectedProvider
			} })).text;
			setMsgs((messages) => [...messages, {
				role: "ai",
				text: replyText
			}]);
			if (!user) {
				const nextCount = previewCount + 1;
				sessionStorage.setItem(PREVIEW_MESSAGE_COUNT_KEY, String(nextCount));
				setPreviewCount(nextCount);
				if (nextCount >= 10) {
					setGateReason("message-limit");
					setGateOpen(true);
				}
			}
			return true;
		} catch (error) {
			const raw = error instanceof Error ? error.message : "An unexpected error occurred.";
			const clean = raw.replace(/^(SESSION_EXPIRED|DAILY_LIMIT_REACHED|QUOTA_CHECK_FAILED|AUTH_CONFIG_ERROR):\s*/i, "");
			const name = aiProviders.find((item) => item.id === selectedProvider)?.name ?? "AI";
			toast.error(`${name} request failed`, { description: clean });
			if (raw.startsWith("SESSION_EXPIRED")) navigate({ to: "/auth" });
			return false;
		} finally {
			setPending(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		!user && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
			className: "mx-auto flex w-full max-w-5xl items-center justify-between gap-3 px-5 py-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Logo, {})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, { children: "Guest preview" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/auth",
					className: buttonVariants({ className: "bg-gradient-primary shadow-glow" }),
					children: "Start free trial"
				})]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto flex min-h-[calc(100vh-8rem)] w-full max-w-3xl flex-col px-4 pb-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-4 flex flex-wrap items-center justify-between gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Pill, { children: [aiProviders.find((item) => item.id === provider)?.name ?? "Google Gemini", " · Orchestrator"] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Pill, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, { className: "size-3 text-highlight" }), user ? quota ? `${quota.remaining}/${quota.daily_limit} credits left` : "Loading credits..." : `Free messages: ${previewCount}/10`] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: startNewChat,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Pill, {
								className: "cursor-pointer hover:bg-accent",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-3" }), "New Chat"]
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: exportChat,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Pill, {
								className: "cursor-pointer hover:bg-accent",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "size-3" }), "Export"]
							})
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex-1 space-y-4",
					children: [msgs.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col items-center pt-10 text-center",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "orb size-16" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "mt-5 text-2xl",
								children: "Ready to Create Something New?"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 max-w-xl text-sm text-muted-foreground",
								children: user ? "Your conversations are saved automatically and powered by Google Gemini." : `Try 10 free messages. Complex app builds and multi-step work require an account.`
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-8 grid w-full gap-3 sm:grid-cols-3",
								children: [
									[
										Image,
										"Image Prompts",
										"Craft detailed prompts for image models."
									],
									[
										Lightbulb,
										"Brainstorm",
										"Generate ideas for anything."
									],
									[
										ListChecks,
										"Make a plan",
										"Break a goal into steps."
									]
								].map(([I, t, d]) => {
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Glass, {
										className: "p-4 text-left",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(I, { className: "size-4 text-highlight" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "mt-3 text-sm font-medium",
												children: t
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "mt-1 text-xs text-muted-foreground",
												children: d
											})
										]
									}, t);
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "mt-10 text-left text-sm font-medium",
								children: "What you can build with AI"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-3 grid w-full gap-3 text-left sm:grid-cols-3",
								children: capabilities.map(({ icon: Icon, title, description }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Glass, {
									className: "p-4",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "size-4 text-highlight" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-3 text-sm font-medium",
											children: title
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-1 text-xs text-muted-foreground",
											children: description
										})
									]
								}, title))
							})
						]
					}) : msgs.map((m, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: m.role === "user" ? "ml-auto max-w-[80%] rounded-2xl bg-gradient-primary px-4 py-3 text-sm text-primary-foreground" : "glass max-w-[85%] rounded-2xl px-4 py-3 text-sm",
						children: [m.role === "ai" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mb-1 flex items-center gap-1.5 text-xs text-highlight",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Brain, { className: "size-3" }), "NEXORA AI (Gemini)"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "whitespace-pre-wrap",
							children: m.text
						})]
					}, i)), pending && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "glass flex w-fit items-center gap-2 rounded-2xl px-4 py-3 text-sm text-muted-foreground",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin" }),
							aiProviders.find((item) => item.id === provider)?.name ?? "AI",
							" is responding..."
						]
					})]
				}),
				quota && quota.remaining <= 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4 rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-xs text-amber-200",
					children: [
						"Daily limit reached (",
						quota.used_today,
						"/",
						quota.daily_limit,
						" credits used today).",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/pricing",
							className: "underline",
							children: "Upgrade to Premium"
						}),
						" ",
						"or wait until midnight IST for your daily reset."
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "sticky bottom-0 mt-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PromptBox, {
						placeholder: "Ask anything...",
						onSend: send,
						onProviderChange: setProvider,
						customAgents: userAgents,
						disabled: pending
					})
				})
			]
		}),
		!user && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialog, {
			open: gateOpen,
			onOpenChange: setGateOpen,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogContent, {
				className: "glass",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogTitle, { children: gateReason === "message-limit" ? "Your free preview is complete" : "Sign in to start complex work" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogDescription, { children: gateReason === "message-limit" ? `You’ve used your 10 free messages. Sign in or start a free trial to continue.` : "Complex app builds and multi-step tasks are available after you sign in or start a free trial." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogFooter, {
					className: "flex-col gap-2 sm:flex-row",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogAction, {
						asChild: true,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/auth",
							children: "Sign in / Start free trial"
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogCancel, {
						asChild: true,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/",
							children: "Return to landing page"
						})
					})]
				})]
			})
		})
	] });
}
//#endregion
export { Workspace as component };
