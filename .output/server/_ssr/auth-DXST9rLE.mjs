import { n as __toESM } from "../_runtime.mjs";
import { _ as require_jsx_runtime, v as require_react } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as createClient } from "../_libs/supabase__supabase-js.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/auth-DXST9rLE.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var supabaseUrl = {
	"BASE_URL": "/",
	"DEV": false,
	"MODE": "production",
	"PROD": true,
	"SSR": true,
	"TSS_DEV_SERVER": "false",
	"TSS_DEV_SSR_STYLES_BASEPATH": "/",
	"TSS_DEV_SSR_STYLES_ENABLED": "true",
	"TSS_DISABLE_CSRF_MIDDLEWARE_WARNING": "false",
	"TSS_INLINE_CSS_ENABLED": "false",
	"TSS_ROUTER_BASEPATH": "",
	"TSS_SERVER_FN_BASE": "/_serverFn/",
	"VITE_N8N_WEBHOOK_URL": "",
	"VITE_SUPABASE_ANON_KEY": "sb_publishable_EfG-3xSyT7FuubcX_lsM9Q_rVJSMrqA",
	"VITE_SUPABASE_URL": "https://bjhlxhbjcwrwnkgsiwuj.supabase.co"
}["VITE_SUPABASE_URL"]?.trim() ?? "";
var supabaseAnonKey = {
	"BASE_URL": "/",
	"DEV": false,
	"MODE": "production",
	"PROD": true,
	"SSR": true,
	"TSS_DEV_SERVER": "false",
	"TSS_DEV_SSR_STYLES_BASEPATH": "/",
	"TSS_DEV_SSR_STYLES_ENABLED": "true",
	"TSS_DISABLE_CSRF_MIDDLEWARE_WARNING": "false",
	"TSS_INLINE_CSS_ENABLED": "false",
	"TSS_ROUTER_BASEPATH": "",
	"TSS_SERVER_FN_BASE": "/_serverFn/",
	"VITE_N8N_WEBHOOK_URL": "",
	"VITE_SUPABASE_ANON_KEY": "sb_publishable_EfG-3xSyT7FuubcX_lsM9Q_rVJSMrqA",
	"VITE_SUPABASE_URL": "https://bjhlxhbjcwrwnkgsiwuj.supabase.co"
}["VITE_SUPABASE_ANON_KEY"]?.trim() ?? "";
var isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);
var supabase = isSupabaseConfigured ? createClient(supabaseUrl, supabaseAnonKey, { auth: {
	persistSession: true,
	autoRefreshToken: true,
	detectSessionInUrl: true
} }) : null;
function requireSupabase() {
	if (!supabase) throw new Error("Supabase is not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to your .env file.");
	return supabase;
}
var AuthContext = (0, import_react.createContext)(null);
function formatAuthError(error) {
	if (!(error instanceof Error)) return "Authentication failed. Please try again.";
	const msg = error.message.toLowerCase();
	const status = typeof error === "object" && error !== null && "status" in error && typeof error.status === "number" ? error.status : void 0;
	if (msg.includes("invalid login credentials")) return "Invalid email or password.";
	if (msg.includes("email not confirmed")) return "Please confirm your email address before signing in.";
	if (msg.includes("user already registered")) return "An account with this email already exists.";
	if (status === 429 || msg.includes("rate limit") || msg.includes("too many attempts") || msg.includes("too many requests")) return "Supabase temporarily rate-limited sign-in after repeated attempts. Wait for the cooldown before retrying; repeated attempts can extend it.";
	if (msg.includes("network") || msg.includes("fetch")) return "Network error while contacting authentication service. Please check your connection.";
	return error.message;
}
function AuthProvider({ children }) {
	const [session, setSession] = (0, import_react.useState)(null);
	const [loading, setLoading] = (0, import_react.useState)(isSupabaseConfigured);
	(0, import_react.useEffect)(() => {
		if (!supabase) {
			setLoading(false);
			return;
		}
		let mounted = true;
		supabase.auth.getSession().then(({ data, error }) => {
			if (!mounted) return;
			if (error) setSession(null);
			else setSession(data.session ?? null);
			setLoading(false);
		}).catch(() => {
			if (!mounted) return;
			setSession(null);
			setLoading(false);
		});
		const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, nextSession) => {
			if (!mounted) return;
			setSession(nextSession ?? null);
			setLoading(false);
		});
		return () => {
			mounted = false;
			subscription.unsubscribe();
		};
	}, []);
	const signUp = (0, import_react.useCallback)(async ({ fullName, email, password }) => {
		try {
			const client = requireSupabase();
			const trimmedName = fullName.trim();
			const trimmedEmail = email.trim();
			const { data, error } = await client.auth.signUp({
				email: trimmedEmail,
				password,
				options: { data: { full_name: trimmedName } }
			});
			if (error) return { error: formatAuthError(error) };
			if (data.session) setSession(data.session);
			return {
				error: null,
				needsEmailConfirmation: !data.session
			};
		} catch (error) {
			return { error: formatAuthError(error) };
		}
	}, []);
	const signIn = (0, import_react.useCallback)(async ({ email, password }) => {
		try {
			const { data, error } = await requireSupabase().auth.signInWithPassword({
				email: email.trim(),
				password
			});
			if (error) return { error: formatAuthError(error) };
			setSession(data.session ?? null);
			return { error: null };
		} catch (error) {
			return { error: formatAuthError(error) };
		}
	}, []);
	const signOut = (0, import_react.useCallback)(async () => {
		if (!supabase) return;
		await supabase.auth.signOut();
		setSession(null);
	}, []);
	const resetPassword = (0, import_react.useCallback)(async (email) => {
		try {
			const client = requireSupabase();
			const redirectTo = typeof window !== "undefined" ? `${window.location.origin}/auth` : void 0;
			const { error } = await client.auth.resetPasswordForEmail(email.trim(), redirectTo ? { redirectTo } : void 0);
			if (error) return { error: formatAuthError(error) };
			return { error: null };
		} catch (error) {
			return { error: formatAuthError(error) };
		}
	}, []);
	const getAccessToken = (0, import_react.useCallback)(async () => {
		if (!supabase) return null;
		const { data, error } = await supabase.auth.getSession();
		if (error || !data.session) return null;
		if ((data.session.expires_at ?? 0) * 1e3 - Date.now() < 6e4) {
			const refreshed = await supabase.auth.refreshSession();
			if (refreshed.error || !refreshed.data.session) return null;
			return refreshed.data.session.access_token;
		}
		return data.session.access_token;
	}, []);
	const value = (0, import_react.useMemo)(() => ({
		user: session?.user ?? null,
		session,
		loading,
		configured: isSupabaseConfigured,
		signUp,
		signIn,
		signOut,
		resetPassword,
		getAccessToken
	}), [
		session,
		loading,
		signUp,
		signIn,
		signOut,
		resetPassword,
		getAccessToken
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthContext.Provider, {
		value,
		children
	});
}
function useAuth() {
	const ctx = (0, import_react.useContext)(AuthContext);
	if (!ctx) throw new Error("useAuth must be used within an AuthProvider");
	return ctx;
}
//#endregion
export { useAuth as i, requireSupabase as n, supabase as r, AuthProvider as t };
