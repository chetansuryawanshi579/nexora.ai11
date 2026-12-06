import { a as TSS_SERVER_FUNCTION, l as createServerFn } from "./createServerFn-yTfeHp1H.mjs";
import { i as string, n as array, r as object, t as _enum } from "../_libs/zod.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/ai-BpMNF8tw.js
var createServerRpc = (serverFnMeta, splitImportFn) => {
	const url = "/_serverFn/" + serverFnMeta.id;
	return Object.assign(splitImportFn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
var requestSchema = object({
	prompt: string().trim().min(1).max(1e4),
	provider: _enum([
		"gemini",
		"openai",
		"anthropic"
	])
});
var authenticatedRequestSchema = object({
	accessToken: string().min(1),
	prompt: string().trim().min(1).max(1e4),
	agentInstructions: string().max(4e3).optional(),
	requestType: string().max(64).optional()
});
var geminiResponseSchema = object({ candidates: array(object({ content: object({ parts: array(object({ text: string().optional() })) }) })) });
var openAIResponseSchema = object({ choices: array(object({ message: object({ content: string().nullable() }) })) });
var anthropicResponseSchema = object({ content: array(object({
	type: string(),
	text: string().optional()
})) });
async function callGeminiServer(prompt, systemInstruction) {
	const { env } = await import("node:process");
	const apiKey = env["GOOGLE_GENERATIVE_AI_API_KEY"];
	if (!apiKey) throw new Error("Google Gemini is not configured on the server.");
	const body = { contents: [{ parts: [{ text: prompt }] }] };
	if (systemInstruction?.trim()) body["systemInstruction"] = { parts: [{ text: systemInstruction.trim() }] };
	const response = await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent", {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
			"x-goog-api-key": apiKey
		},
		body: JSON.stringify(body)
	});
	if (!response.ok) throw new Error(`Gemini request failed (HTTP ${response.status}).`);
	const payload = await response.json();
	const parsed = geminiResponseSchema.safeParse(payload);
	if (!parsed.success) throw new Error("Google Gemini returned an unexpected response.");
	const text = parsed.data.candidates.flatMap((candidate) => candidate.content.parts).map((part) => part.text?.trim()).filter((part) => Boolean(part)).join("\n");
	if (!text) throw new Error("Google Gemini returned no text for this request.");
	return text;
}
var generateWithAI_createServerFn_handler = createServerRpc({
	id: "3c5c39047c0aef874dc98f5bdc1eac080e2d9b609bdc402f3910764115efd8e8",
	name: "generateWithAI",
	filename: "src/lib/ai.ts"
}, (opts) => generateWithAI.__executeServer(opts));
var generateWithAI = createServerFn({ method: "POST" }).validator((input) => requestSchema.parse(input)).handler(generateWithAI_createServerFn_handler, async ({ data }) => {
	const { env } = await import("node:process");
	if (data.provider === "gemini") return { text: await callGeminiServer(data.prompt) };
	const apiKey = {
		openai: env["OPENAI_API_KEY"],
		anthropic: env["ANTHROPIC_API_KEY"]
	}[data.provider];
	if (!apiKey) {
		const keyName = data.provider === "openai" ? "OPENAI_API_KEY" : "ANTHROPIC_API_KEY";
		throw new Error(`${data.provider} is not configured. Add ${keyName} to .env.local and restart the app.`);
	}
	let response;
	if (data.provider === "openai") response = await fetch("https://api.openai.com/v1/chat/completions", {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
			Authorization: `Bearer ${apiKey}`
		},
		body: JSON.stringify({
			model: "gpt-4.1-mini",
			messages: [{
				role: "user",
				content: data.prompt
			}]
		})
	});
	else response = await fetch("https://api.anthropic.com/v1/messages", {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
			"x-api-key": apiKey,
			"anthropic-version": "2023-06-01"
		},
		body: JSON.stringify({
			model: "claude-haiku-4-5-20251001",
			max_tokens: 4096,
			messages: [{
				role: "user",
				content: data.prompt
			}]
		})
	});
	if (!response.ok) throw new Error(`${data.provider} request failed (HTTP ${response.status}).`);
	const payload = await response.json();
	let text;
	if (data.provider === "openai") {
		const parsed = openAIResponseSchema.safeParse(payload);
		if (!parsed.success) throw new Error("OpenAI returned an unexpected response.");
		text = parsed.data.choices.map((choice) => choice.message.content?.trim()).filter((part) => Boolean(part)).join("\n");
	} else {
		const parsed = anthropicResponseSchema.safeParse(payload);
		if (!parsed.success) throw new Error("Anthropic returned an unexpected response.");
		text = parsed.data.content.filter((part) => part.type === "text").map((part) => part.text?.trim()).filter((part) => Boolean(part)).join("\n");
	}
	if (!text) throw new Error(`${data.provider} returned no text for this request.`);
	return { text };
});
var generateAuthenticatedAI_createServerFn_handler = createServerRpc({
	id: "d8e29d5a55a7214507746e1486f7fe3fe7aac4162ad0b3e1b54e0329e765de7e",
	name: "generateAuthenticatedAI",
	filename: "src/lib/ai.ts"
}, (opts) => generateAuthenticatedAI.__executeServer(opts));
var generateAuthenticatedAI = createServerFn({ method: "POST" }).validator((input) => authenticatedRequestSchema.parse(input)).handler(generateAuthenticatedAI_createServerFn_handler, async ({ data }) => {
	const supabaseUrl = {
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
	}["VITE_SUPABASE_URL"]?.trim();
	const supabaseAnonKey = {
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
	}["VITE_SUPABASE_ANON_KEY"]?.trim();
	if (!supabaseUrl || !supabaseAnonKey) throw new Error("AUTH_CONFIG_ERROR: Supabase environment variables are not configured.");
	const userRes = await fetch(`${supabaseUrl}/auth/v1/user`, { headers: {
		apikey: supabaseAnonKey,
		Authorization: `Bearer ${data.accessToken}`
	} });
	if (!userRes.ok) throw new Error("SESSION_EXPIRED: Your session has expired. Please sign in again.");
	const userData = await userRes.json();
	if (!userData.id) throw new Error("SESSION_EXPIRED: Invalid user session.");
	const rpcRes = await fetch(`${supabaseUrl}/rest/v1/rpc/consume_daily_credit`, {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
			apikey: supabaseAnonKey,
			Authorization: `Bearer ${data.accessToken}`
		},
		body: JSON.stringify({
			p_user_id: userData.id,
			p_request_type: data.requestType ?? "chat"
		})
	});
	if (!rpcRes.ok) throw new Error("QUOTA_CHECK_FAILED: Unable to verify daily credits.");
	const quota = await rpcRes.json();
	if (!quota.allowed) throw new Error(`DAILY_LIMIT_REACHED: You have used all ${quota.daily_limit} daily credits on your ${quota.effective_plan} plan.`);
	return {
		text: await callGeminiServer(data.prompt, data.agentInstructions),
		quota
	};
});
//#endregion
export { generateAuthenticatedAI_createServerFn_handler, generateWithAI_createServerFn_handler };
