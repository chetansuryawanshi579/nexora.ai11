import { generateAuthenticatedAI } from "./ai";
import { requireSupabase, supabase } from "./supabase";

export type Profile = {
  id: string;
  full_name: string;
  email: string;
  created_at: string;
};

export type QuotaStatus = {
  user_id: string;
  effective_plan: "trial" | "free" | "premium";
  stored_plan: "trial" | "free" | "premium";
  is_trial_active: boolean;
  trial_started_at: string | null;
  trial_ends_at: string | null;
  daily_limit: number;
  used_today: number;
  remaining: number;
  timezone: string;
  ist_date: string;
};

export type UserAgent = {
  id: string;
  user_id: string;
  name: string;
  description: string;
  instructions: string;
  created_at: string;
};

export type Conversation = {
  id: string;
  user_id: string;
  title: string;
  created_at: string;
};

export type ChatMessage = {
  id: string;
  conversation_id: string;
  user_id: string;
  role: "user" | "assistant";
  content: string;
  created_at: string;
};

export async function fetchProfile(userId: string): Promise<Profile | null> {
  if (!supabase) return null;
  const { data, error } = await supabase
    .from("profiles")
    .select("id, full_name, email, created_at")
    .eq("id", userId)
    .maybeSingle();

  if (error) throw new Error("Unable to load profile.");
  return data as Profile | null;
}

export async function updateProfileName(userId: string, fullName: string): Promise<Profile> {
  const client = requireSupabase();
  const { data, error } = await client
    .from("profiles")
    .update({ full_name: fullName.trim() })
    .eq("id", userId)
    .select("id, full_name, email, created_at")
    .single();

  if (error) throw new Error("Unable to update profile.");
  return data as Profile;
}

export async function fetchQuotaStatus(userId: string): Promise<QuotaStatus | null> {
  if (!supabase) return null;
  const { data, error } = await supabase.rpc("get_user_quota_status", {
    p_user_id: userId,
  });
  if (error) throw new Error("Unable to load subscription quota.");
  return data as QuotaStatus;
}

export async function fetchUserAgents(userId: string): Promise<UserAgent[]> {
  if (!supabase) return [];
  const { data, error } = await supabase
    .from("agents")
    .select("id, user_id, name, description, instructions, created_at")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  if (error) throw new Error("Unable to load agents.");
  return (data ?? []) as UserAgent[];
}

export async function createUserAgent(input: {
  userId: string;
  name: string;
  description: string;
  instructions: string;
}): Promise<UserAgent> {
  const client = requireSupabase();
  const { data, error } = await client
    .from("agents")
    .insert({
      user_id: input.userId,
      name: input.name.trim(),
      description: input.description.trim(),
      instructions: input.instructions.trim(),
    })
    .select("id, user_id, name, description, instructions, created_at")
    .single();

  if (error) throw new Error("Unable to create agent.");
  return data as UserAgent;
}

export async function deleteUserAgent(agentId: string): Promise<void> {
  const client = requireSupabase();
  const { error } = await client.from("agents").delete().eq("id", agentId);
  if (error) throw new Error("Unable to delete agent.");
}

export async function fetchConversations(userId: string): Promise<Conversation[]> {
  if (!supabase) return [];
  const { data, error } = await supabase
    .from("conversations")
    .select("id, user_id, title, created_at")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  if (error) throw new Error("Unable to load conversation history.");
  return (data ?? []) as Conversation[];
}

export async function createConversation(userId: string, title: string): Promise<Conversation> {
  const client = requireSupabase();
  const { data, error } = await client
    .from("conversations")
    .insert({
      user_id: userId,
      title: title.trim().slice(0, 80) || "New Chat",
    })
    .select("id, user_id, title, created_at")
    .single();

  if (error) throw new Error("Unable to create conversation.");
  return data as Conversation;
}

export async function deleteConversation(conversationId: string): Promise<void> {
  const client = requireSupabase();
  const { error } = await client.from("conversations").delete().eq("id", conversationId);
  if (error) throw new Error("Unable to delete conversation.");
}

export async function fetchMessages(conversationId: string): Promise<ChatMessage[]> {
  if (!supabase) return [];
  const { data, error } = await supabase
    .from("messages")
    .select("id, conversation_id, user_id, role, content, created_at")
    .eq("conversation_id", conversationId)
    .order("created_at", { ascending: true });

  if (error) throw new Error("Unable to load messages.");
  return (data ?? []) as ChatMessage[];
}

export async function saveMessage(input: {
  conversationId: string;
  userId: string;
  role: "user" | "assistant";
  content: string;
}): Promise<ChatMessage> {
  const client = requireSupabase();
  const { data, error } = await client
    .from("messages")
    .insert({
      conversation_id: input.conversationId,
      user_id: input.userId,
      role: input.role,
      content: input.content,
    })
    .select("id, conversation_id, user_id, role, content, created_at")
    .single();

  if (error) throw new Error("Unable to save message.");
  return data as ChatMessage;
}

export type NexoraAIResponse = {
  text: string;
  conversationId: string;
  remaining?: number | undefined;
};

export async function sendNexoraPrompt(params: {
  userId: string;
  accessToken: string;
  prompt: string;
  conversationId?: string | null | undefined;
  agentId?: string | undefined;
  agentInstructions?: string | undefined;
  requestType?: string | undefined;
}): Promise<NexoraAIResponse> {
  const n8nWebhookUrl =
    (import.meta.env["VITE_N8N_WEBHOOK_URL"] as string | undefined)?.trim() ?? "";

  let conversationId = params.conversationId ?? null;
  if (!conversationId) {
    const conv = await createConversation(params.userId, params.prompt);
    conversationId = conv.id;
  }

  await saveMessage({
    conversationId,
    userId: params.userId,
    role: "user",
    content: params.prompt,
  });

  let replyText = "";
  let remaining: number | undefined;

  if (n8nWebhookUrl) {
    let response: Response;
    try {
      response = await fetch(n8nWebhookUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${params.accessToken}`,
        },
        body: JSON.stringify({
          prompt: params.prompt,
          conversation_id: conversationId,
          agent_id: params.agentId ?? "auto",
          agent_instructions: params.agentInstructions ?? "",
          request_type: params.requestType ?? "chat",
        }),
      });
    } catch {
      throw new Error("Network error: could not reach the AI automation server.");
    }

    if (response.status === 401) {
      throw new Error("SESSION_EXPIRED: Your session has expired. Please sign in again.");
    }
    if (response.status === 429) {
      throw new Error("DAILY_LIMIT_REACHED: You have reached your daily credit limit.");
    }
    if (!response.ok) {
      throw new Error("The AI service encountered an error. Please try again.");
    }

    const payload = (await response.json()) as {
      text?: string;
      reply?: string;
      output?: string;
      remaining?: number;
      saved?: boolean;
    };

    replyText = (payload.text ?? payload.reply ?? payload.output ?? "").trim();
    if (!replyText) {
      throw new Error("The AI service returned an empty response.");
    }
    remaining = payload.remaining;

    if (!payload.saved) {
      await saveMessage({
        conversationId,
        userId: params.userId,
        role: "assistant",
        content: replyText,
      });
    }
  } else {
    const result = await generateAuthenticatedAI({
      data: {
        accessToken: params.accessToken,
        prompt: params.prompt,
        agentInstructions: params.agentInstructions,
        requestType: params.requestType ?? "chat",
      },
    });
    replyText = result.text;
    remaining = result.quota.remaining;

    await saveMessage({
      conversationId,
      userId: params.userId,
      role: "assistant",
      content: replyText,
    });
  }

  return {
    text: replyText,
    conversationId,
    remaining,
  };
}
