import { n as __toESM } from "../_runtime.mjs";
import { _ as require_jsx_runtime, v as require_react } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { i as useAuth } from "./auth-DXST9rLE.mjs";
import { H as Bot, U as ArrowUp, _ as Mic, c as Sparkles, h as Paperclip, r as Workflow } from "../_libs/lucide-react.mjs";
import { l as generateWithAI, u as sendNexoraPrompt } from "./nexora-api-BP7yAqsm.mjs";
import { i as useQueryClient } from "../_libs/tanstack__react-query.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as agents } from "./data-D9HxYk90.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/PromptBox-BpnG59vF.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var aiProviders = [
	{
		id: "gemini",
		name: "Google Gemini"
	},
	{
		id: "openai",
		name: "OpenAI"
	},
	{
		id: "anthropic",
		name: "Anthropic"
	}
];
var defaultAIProvider = "gemini";
function PromptBox({ placeholder = "Describe anything you want your AI workforce to accomplish...", onSend, onProviderChange, customAgents = [], disabled = false }) {
	const [text, setText] = (0, import_react.useState)("");
	const [agent, setAgent] = (0, import_react.useState)("auto");
	const [provider, setProvider] = (0, import_react.useState)(defaultAIProvider);
	const [reply, setReply] = (0, import_react.useState)("");
	const [pending, setPending] = (0, import_react.useState)(false);
	const { user, getAccessToken } = useAuth();
	const queryClient = useQueryClient();
	const send = async () => {
		const prompt = text.trim();
		if (!prompt || disabled || pending) return;
		setReply("");
		const customAgent = customAgents.find((a) => a.id === agent);
		const agentSelection = customAgent ? {
			id: customAgent.id,
			instructions: customAgent.instructions
		} : { id: agent };
		if (onSend) {
			if (await onSend(prompt, provider, agentSelection) !== false) setText("");
			return;
		}
		setText("");
		setPending(true);
		try {
			if (user) {
				const token = await getAccessToken();
				if (!token) throw new Error("SESSION_EXPIRED: Your session has expired. Please sign in again.");
				const result = await sendNexoraPrompt({
					userId: user.id,
					accessToken: token,
					prompt,
					agentId: agentSelection.id,
					agentInstructions: agentSelection.instructions,
					requestType: "dashboard_prompt"
				});
				setReply(result.text);
				queryClient.invalidateQueries({ queryKey: ["quota", user.id] });
				queryClient.invalidateQueries({ queryKey: ["conversations", user.id] });
			} else {
				const result = await generateWithAI({ data: {
					prompt,
					provider
				} });
				setReply(result.text);
			}
		} catch (error) {
			const clean = (error instanceof Error ? error.message : "An unexpected error occurred.").replace(/^(SESSION_EXPIRED|DAILY_LIMIT_REACHED|QUOTA_CHECK_FAILED|AUTH_CONFIG_ERROR):\s*/i, "");
			toast.error(`${aiProviders.find((item) => item.id === provider)?.name ?? "AI"} request failed`, { description: clean });
		} finally {
			setPending(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "glass rounded-2xl p-4 shadow-glow",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "mt-1 size-4 shrink-0 text-highlight" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
					"aria-label": "Prompt",
					value: text,
					onChange: (e) => setText(e.target.value),
					onKeyDown: (e) => {
						if (e.key === "Enter" && !e.shiftKey) {
							e.preventDefault();
							send();
						}
					},
					placeholder,
					rows: 3,
					disabled: disabled || pending,
					className: "w-full resize-none bg-transparent text-sm outline-hidden placeholder:text-muted-foreground"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-3 flex flex-wrap items-center gap-1 text-xs text-muted-foreground",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						className: "flex items-center gap-1.5 rounded-lg px-2 py-1.5 hover:bg-accent hover:text-foreground",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Paperclip, { className: "size-3.5" }), "Attach"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "flex items-center gap-1.5 rounded-lg px-2 py-1.5 hover:bg-accent",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bot, { className: "size-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							"aria-label": "Agent",
							value: agent,
							onChange: (e) => setAgent(e.target.value),
							disabled: disabled || pending,
							className: "bg-transparent outline-hidden",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "auto",
									className: "bg-popover",
									children: "Auto (Orchestrator)"
								}),
								customAgents.map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
									value: a.id,
									className: "bg-popover",
									children: [a.name, " (Custom)"]
								}, a.id)),
								agents.map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: a.id,
									className: "bg-popover",
									children: a.name
								}, a.id))
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "flex items-center gap-1.5 rounded-lg px-2 py-1.5 hover:bg-accent",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "size-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
							"aria-label": "AI provider",
							value: provider,
							onChange: (event) => {
								const selectedProvider = aiProviders.find((item) => item.id === event.target.value);
								if (!selectedProvider) return;
								setProvider(selectedProvider.id);
								onProviderChange?.(selectedProvider.id);
							},
							disabled: disabled || pending,
							className: "bg-transparent outline-hidden",
							children: aiProviders.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: item.id,
								className: "bg-popover",
								children: item.name
							}, item.id))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						className: "flex items-center gap-1.5 rounded-lg px-2 py-1.5 hover:bg-accent hover:text-foreground",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Workflow, { className: "size-3.5" }), "Run as workflow"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "ml-auto flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							"aria-label": "Voice input",
							disabled: disabled || pending,
							className: "grid size-8 place-items-center rounded-full bg-secondary hover:bg-accent disabled:opacity-50",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mic, { className: "size-3.5" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							"aria-label": "Send",
							disabled: disabled || pending,
							onClick: () => void send(),
							className: "grid size-8 place-items-center rounded-full bg-gradient-primary text-primary-foreground shadow-glow disabled:cursor-not-allowed disabled:opacity-50",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUp, { className: "size-4" })
						})]
					})
				]
			}),
			pending && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-xs text-muted-foreground",
				children: "Waiting for Google Gemini..."
			}),
			reply && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-4 whitespace-pre-wrap border-t border-border pt-4 text-sm",
				children: reply
			})
		]
	});
}
//#endregion
export { aiProviders as n, defaultAIProvider as r, PromptBox as t };
