import { n as __toESM } from "../_runtime.mjs";
import { _ as require_jsx_runtime, v as require_react } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { i as useAuth } from "./auth-DXST9rLE.mjs";
import { x as LoaderCircle } from "../_libs/lucide-react.mjs";
import { n as Glass, r as Logo } from "./ui-Cty_DvZx.mjs";
import { t as Button } from "./button-CKQfT8su.mjs";
import { b as Link, x as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { n as Label, t as Input } from "./label-BVc9V-UY.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/auth-bLKfE27D.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Auth() {
	const [mode, setMode] = (0, import_react.useState)("signin");
	const [fullName, setFullName] = (0, import_react.useState)("");
	const [email, setEmail] = (0, import_react.useState)("");
	const [password, setPassword] = (0, import_react.useState)("");
	const [submitting, setSubmitting] = (0, import_react.useState)(false);
	const [errorMsg, setErrorMsg] = (0, import_react.useState)(null);
	const [infoMsg, setInfoMsg] = (0, import_react.useState)(null);
	const { user, loading, configured, signIn, signUp, resetPassword } = useAuth();
	const navigate = useNavigate();
	(0, import_react.useEffect)(() => {
		if (!loading && user) navigate({
			to: "/app",
			replace: true
		});
	}, [
		loading,
		user,
		navigate
	]);
	const switchMode = (next) => {
		setMode(next);
		setErrorMsg(null);
		setInfoMsg(null);
	};
	const submit = async (e) => {
		e.preventDefault();
		if (submitting) return;
		setErrorMsg(null);
		setInfoMsg(null);
		const trimmedEmail = email.trim();
		if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
			setErrorMsg("Please enter a valid email address.");
			return;
		}
		if (mode === "forgot") {
			setSubmitting(true);
			const res = await resetPassword(trimmedEmail);
			setSubmitting(false);
			if (res.error) {
				setErrorMsg(res.error);
				return;
			}
			toast.success("Password reset email sent.");
			setInfoMsg("Check your inbox for the password reset link.");
			setMode("signin");
			return;
		}
		if (password.length < 8) {
			setErrorMsg("Password must be at least 8 characters long.");
			return;
		}
		if (mode === "signup") {
			if (fullName.trim().length < 2) {
				setErrorMsg("Please enter your full name.");
				return;
			}
			setSubmitting(true);
			const res = await signUp({
				fullName,
				email: trimmedEmail,
				password
			});
			setSubmitting(false);
			if (res.error) {
				setErrorMsg(res.error);
				return;
			}
			if (res.needsEmailConfirmation) {
				toast.success("Account created! Please check your email to confirm.");
				setInfoMsg("We sent a confirmation link to your email. Confirm it, then sign in.");
				setMode("signin");
				return;
			}
			toast.success("Welcome to NEXORA AI! Your 7-day free trial is active.");
			navigate({
				to: "/app",
				replace: true
			});
			return;
		}
		setSubmitting(true);
		const res = await signIn({
			email: trimmedEmail,
			password
		});
		setSubmitting(false);
		if (res.error) {
			setErrorMsg(res.error);
			return;
		}
		toast.success("Signed in successfully.");
		navigate({
			to: "/app",
			replace: true
		});
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "grid min-h-screen place-items-center px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Glass, {
			className: "w-full max-w-sm p-8 shadow-glow",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Logo, {})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-8 text-2xl font-semibold",
					children: mode === "signin" ? "Welcome back" : mode === "signup" ? "Create your account" : "Reset your password"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-sm text-muted-foreground",
					children: "Your AI Workforce. One Workspace."
				}),
				!configured && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4 rounded-lg border border-amber-500/30 bg-amber-500/10 p-3 text-xs text-amber-200",
					children: [
						"Supabase environment variables are missing. Set",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
							className: "font-mono",
							children: "VITE_SUPABASE_URL"
						}),
						" and",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
							className: "font-mono",
							children: "VITE_SUPABASE_ANON_KEY"
						}),
						" in",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
							className: "font-mono",
							children: ".env"
						}),
						"."
					]
				}),
				errorMsg && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					role: "alert",
					className: "mt-4 rounded-lg border border-destructive/40 bg-destructive/10 p-3 text-xs text-destructive",
					children: errorMsg
				}),
				infoMsg && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-4 rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-3 text-xs text-emerald-200",
					children: infoMsg
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: (e) => void submit(e),
					className: "mt-6 space-y-4",
					children: [
						mode === "signup" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "name",
								children: "Full name"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "name",
								value: fullName,
								onChange: (e) => setFullName(e.target.value),
								placeholder: "Chetan Sharma",
								disabled: submitting,
								required: true
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "email",
								children: "Email"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "email",
								type: "email",
								value: email,
								onChange: (e) => setEmail(e.target.value),
								placeholder: "you@example.com",
								disabled: submitting,
								required: true
							})]
						}),
						mode !== "forgot" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "password",
									children: "Password"
								}), mode === "signin" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => switchMode("forgot"),
									className: "text-xs text-highlight",
									children: "Forgot password?"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "password",
								type: "password",
								value: password,
								onChange: (e) => setPassword(e.target.value),
								disabled: submitting,
								required: true,
								minLength: 8
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							type: "submit",
							disabled: submitting || !configured,
							className: "w-full bg-gradient-primary shadow-glow",
							children: [submitting && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "mr-2 size-4 animate-spin" }), mode === "signin" ? "Sign in" : mode === "signup" ? "Create account" : "Send reset link"]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-6 text-center text-sm text-muted-foreground",
					children: [mode === "signup" ? "Already have an account? " : mode === "signin" ? "New to NEXORA? " : "Remembered it? ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => switchMode(mode === "signup" ? "signin" : mode === "signin" ? "signup" : "signin"),
						className: "text-highlight",
						children: mode === "signin" ? "Create an account" : "Sign in"
					})]
				})
			]
		})
	});
}
//#endregion
export { Auth as component };
