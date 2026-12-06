import { n as __toESM } from "../_runtime.mjs";
import { _ as require_jsx_runtime, v as require_react } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { i as useAuth } from "./auth-DXST9rLE.mjs";
import { i as WandSparkles, x as LoaderCircle } from "../_libs/lucide-react.mjs";
import { i as PageHeader, n as Glass, o as cn } from "./ui-Cty_DvZx.mjs";
import { t as Button } from "./button-CKQfT8su.mjs";
import { x as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as createUserAgent } from "./nexora-api-BP7yAqsm.mjs";
import { i as useQueryClient, t as useMutation } from "../_libs/tanstack__react-query.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { n as Label, t as Input } from "./label-BVc9V-UY.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/studio-Cau0PaKs.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var Textarea = import_react.forwardRef(({ className, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
		className: cn("flex min-h-[60px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-base shadow-sm placeholder:text-muted-foreground focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm", className),
		ref,
		...props
	});
});
Textarea.displayName = "Textarea";
function Page() {
	const { user } = useAuth();
	const navigate = useNavigate();
	const queryClient = useQueryClient();
	const [name, setName] = (0, import_react.useState)("");
	const [description, setDescription] = (0, import_react.useState)("");
	const [instructions, setInstructions] = (0, import_react.useState)("");
	const createMutation = useMutation({
		mutationFn: () => {
			if (!user) throw new Error("You must be signed in.");
			return createUserAgent({
				userId: user.id,
				name,
				description,
				instructions
			});
		},
		onSuccess: () => {
			toast.success("Agent created!");
			if (user) queryClient.invalidateQueries({ queryKey: ["agents", user.id] });
			navigate({ to: "/app/agents" });
		},
		onError: (err) => {
			toast.error(err instanceof Error ? err.message : "Could not create agent.");
		}
	});
	const handleSubmit = (e) => {
		e.preventDefault();
		if (!name.trim()) {
			toast.error("Please enter an agent name.");
			return;
		}
		if (!instructions.trim()) {
			toast.error("Please provide system instructions for your agent.");
			return;
		}
		createMutation.mutate();
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-3xl",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			title: "Agent Studio",
			description: "Describe an agent in plain language and save it to your NEXORA workspace."
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Glass, {
			className: "p-6",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: handleSubmit,
				className: "space-y-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "agent-name",
							children: "Agent Name"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "agent-name",
							value: name,
							onChange: (e) => setName(e.target.value),
							placeholder: "e.g. Hackathon Pitch Coach",
							disabled: createMutation.isPending,
							required: true
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "agent-desc",
							children: "Short Description"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "agent-desc",
							value: description,
							onChange: (e) => setDescription(e.target.value),
							placeholder: "Helps structure 3-minute demo pitches and Q&A answers.",
							disabled: createMutation.isPending
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "agent-instructions",
							children: "System Instructions"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
							id: "agent-instructions",
							value: instructions,
							onChange: (e) => setInstructions(e.target.value),
							placeholder: "You are an expert startup mentor. Always structure feedback into Strengths, Risks, and Next Steps...",
							rows: 6,
							disabled: createMutation.isPending,
							required: true
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						type: "submit",
						disabled: createMutation.isPending,
						className: "bg-gradient-primary shadow-glow",
						children: [createMutation.isPending ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "mr-2 size-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WandSparkles, { className: "mr-2 size-4" }), "Create Agent"]
					})
				]
			})
		})]
	});
}
//#endregion
export { Page as component };
