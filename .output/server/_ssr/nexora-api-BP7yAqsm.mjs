import { n as requireSupabase, r as supabase } from "./auth-DXST9rLE.mjs";
import { t as getServerFnById } from "../__23tanstack-start-server-fn-resolver-CZEnVYfk.mjs";
import { a as TSS_SERVER_FUNCTION, l as createServerFn } from "./createServerFn-yTfeHp1H.mjs";
import { i as string, r as object, t as _enum } from "../_libs/zod.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/nexora-api-BP7yAqsm.js
var createSsrRpc = (functionId) => {
	const url = "/_serverFn/" + functionId;
	const serverFnMeta = { id: functionId };
	const fn = async (...args) => {
		return (await getServerFnById(functionId, { origin: "server" }))(...args);
	};
	return Object.assign(fn, {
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
var generateWithAI = createServerFn({ method: "POST" }).validator((input) => requestSchema.parse(input)).handler(createSsrRpc("3c5c39047c0aef874dc98f5bdc1eac080e2d9b609bdc402f3910764115efd8e8"));
var generateAuthenticatedAI = createServerFn({ method: "POST" }).validator((input) => authenticatedRequestSchema.parse(input)).handler(createSsrRpc("d8e29d5a55a7214507746e1486f7fe3fe7aac4162ad0b3e1b54e0329e765de7e"));
async function fetchProfile(userId) {
	if (!supabase) return null;
	const { data, error } = await supabase.from("profiles").select("id, full_name, email, created_at").eq("id", userId).maybeSingle();
	if (error) throw new Error("Unable to load profile.");
	return data;
}
async function updateProfileName(userId, fullName) {
	const { data, error } = await requireSupabase().from("profiles").update({ full_name: fullName.trim() }).eq("id", userId).select("id, full_name, email, created_at").single();
	if (error) throw new Error("Unable to update profile.");
	return data;
}
async function fetchQuotaStatus(userId) {
	if (!supabase) return null;
	const { data, error } = await supabase.rpc("get_user_quota_status", { p_user_id: userId });
	if (error) throw new Error("Unable to load subscription quota.");
	return data;
}
async function fetchUserAgents(userId) {
	if (!supabase) return [];
	const { data, error } = await supabase.from("agents").select("id, user_id, name, description, instructions, created_at").eq("user_id", userId).order("created_at", { ascending: false });
	if (error) throw new Error("Unable to load agents.");
	return data ?? [];
}
async function createUserAgent(input) {
	const { data, error } = await requireSupabase().from("agents").insert({
		user_id: input.userId,
		name: input.name.trim(),
		description: input.description.trim(),
		instructions: input.instructions.trim()
	}).select("id, user_id, name, description, instructions, created_at").single();
	if (error) throw new Error("Unable to create agent.");
	return data;
}
async function deleteUserAgent(agentId) {
	const { error } = await requireSupabase().from("agents").delete().eq("id", agentId);
	if (error) throw new Error("Unable to delete agent.");
}
async function fetchConversations(userId) {
	if (!supabase) return [];
	const { data, error } = await supabase.from("conversations").select("id, user_id, title, created_at").eq("user_id", userId).order("created_at", { ascending: false });
	if (error) throw new Error("Unable to load conversation history.");
	return data ?? [];
}
async function createConversation(userId, title) {
	const { data, error } = await requireSupabase().from("conversations").insert({
		user_id: userId,
		title: title.trim().slice(0, 80) || "New Chat"
	}).select("id, user_id, title, created_at").single();
	if (error) throw new Error("Unable to create conversation.");
	return data;
}
async function deleteConversation(conversationId) {
	const { error } = await requireSupabase().from("conversations").delete().eq("id", conversationId);
	if (error) throw new Error("Unable to delete conversation.");
}
async function fetchMessages(conversationId) {
	if (!supabase) return [];
	const { data, error } = await supabase.from("messages").select("id, conversation_id, user_id, role, content, created_at").eq("conversation_id", conversationId).order("created_at", { ascending: true });
	if (error) throw new Error("Unable to load messages.");
	return data ?? [];
}
async function saveMessage(input) {
	const { data, error } = await requireSupabase().from("messages").insert({
		conversation_id: input.conversationId,
		user_id: input.userId,
		role: input.role,
		content: input.content
	}).select("id, conversation_id, user_id, role, content, created_at").single();
	if (error) throw new Error("Unable to save message.");
	return data;
}
async function sendNexoraPrompt(params) {
	const n8nWebhookUrl = {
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
	}["VITE_N8N_WEBHOOK_URL"]?.trim() ?? "";
	let conversationId = params.conversationId ?? null;
	if (!conversationId) conversationId = (await createConversation(params.userId, params.prompt)).id;
	await saveMessage({
		conversationId,
		userId: params.userId,
		role: "user",
		content: params.prompt
	});
	let replyText = "";
	let remaining;
	if (n8nWebhookUrl) {
		let response;
		try {
			response = await fetch(n8nWebhookUrl, {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
					Authorization: `Bearer ${params.accessToken}`
				},
				body: JSON.stringify({
					prompt: params.prompt,
					conversation_id: conversationId,
					agent_id: params.agentId ?? "auto",
					agent_instructions: params.agentInstructions ?? "",
					request_type: params.requestType ?? "chat"
				})
			});
		} catch {
			throw new Error("Network error: could not reach the AI automation server.");
		}
		if (response.status === 401) throw new Error("SESSION_EXPIRED: Your session has expired. Please sign in again.");
		if (response.status === 429) throw new Error("DAILY_LIMIT_REACHED: You have reached your daily credit limit.");
		if (!response.ok) throw new Error("The AI service encountered an error. Please try again.");
		const payload = await response.json();
		replyText = (payload.text ?? payload.reply ?? payload.output ?? "").trim();
		if (!replyText) throw new Error("The AI service returned an empty response.");
		remaining = payload.remaining;
		if (!payload.saved) await saveMessage({
			conversationId,
			userId: params.userId,
			role: "assistant",
			content: replyText
		});
	} else {
		const result = await generateAuthenticatedAI({ data: {
			accessToken: params.accessToken,
			prompt: params.prompt,
			agentInstructions: params.agentInstructions,
			requestType: params.requestType ?? "chat"
		} });
		replyText = result.text;
		remaining = result.quota.remaining;
		await saveMessage({
			conversationId,
			userId: params.userId,
			role: "assistant",
			content: replyText
		});
	}
	return {
		text: replyText,
		conversationId,
		remaining
	};
}
//#endregion
export { fetchMessages as a, fetchUserAgents as c, updateProfileName as d, fetchConversations as i, generateWithAI as l, deleteConversation as n, fetchProfile as o, deleteUserAgent as r, fetchQuotaStatus as s, createUserAgent as t, sendNexoraPrompt as u };
