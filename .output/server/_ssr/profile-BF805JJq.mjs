import { n as __toESM } from "../_runtime.mjs";
import { _ as require_jsx_runtime, v as require_react } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { i as useAuth } from "./auth-DXST9rLE.mjs";
import { b as LogOut, d as Save, x as LoaderCircle } from "../_libs/lucide-react.mjs";
import { i as PageHeader, n as Glass } from "./ui-Cty_DvZx.mjs";
import { t as Button } from "./button-CKQfT8su.mjs";
import { x as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { d as updateProfileName, o as fetchProfile } from "./nexora-api-BP7yAqsm.mjs";
import { i as useQueryClient, n as useQuery, t as useMutation } from "../_libs/tanstack__react-query.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { n as Label, t as Input } from "./label-BVc9V-UY.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/profile-BF805JJq.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Page() {
	const { user, signOut } = useAuth();
	const userId = user?.id ?? "";
	const navigate = useNavigate();
	const queryClient = useQueryClient();
	const { data: profile, isLoading } = useQuery({
		queryKey: ["profile", userId],
		queryFn: () => fetchProfile(userId),
		enabled: Boolean(userId)
	});
	const [fullName, setFullName] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		if (profile?.full_name) setFullName(profile.full_name);
		else if (user?.user_metadata?.["full_name"]) setFullName(String(user.user_metadata["full_name"]));
	}, [profile, user]);
	const saveMutation = useMutation({
		mutationFn: () => updateProfileName(userId, fullName),
		onSuccess: () => {
			toast.success("Profile updated");
			queryClient.invalidateQueries({ queryKey: ["profile", userId] });
		},
		onError: (err) => {
			toast.error(err instanceof Error ? err.message : "Could not update profile");
		}
	});
	const handleSignOut = async () => {
		await signOut();
		toast.success("Signed out");
		navigate({
			to: "/auth",
			replace: true
		});
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-3xl",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			title: "Profile",
			description: "Your name, email and account details."
		}), isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center gap-2 text-sm text-muted-foreground",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin" }), "Loading profile..."]
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Glass, {
			className: "p-6",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: (e) => {
					e.preventDefault();
					if (!fullName.trim()) {
						toast.error("Name cannot be empty");
						return;
					}
					saveMutation.mutate();
				},
				className: "space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "profile-name",
							children: "Full Name"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "profile-name",
							value: fullName,
							onChange: (e) => setFullName(e.target.value),
							disabled: saveMutation.isPending
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "profile-email",
							children: "Email"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "profile-email",
							value: profile?.email || user?.email || "",
							disabled: true
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-3 pt-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							type: "submit",
							disabled: saveMutation.isPending,
							className: "bg-gradient-primary shadow-glow",
							children: [saveMutation.isPending ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "mr-2 size-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { className: "mr-2 size-4" }), "Save Changes"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							type: "button",
							variant: "secondary",
							onClick: () => void handleSignOut(),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { className: "mr-2 size-4" }), "Sign out"]
						})]
					})
				]
			})
		})]
	});
}
//#endregion
export { Page as component };
