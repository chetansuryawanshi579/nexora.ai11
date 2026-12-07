import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const requestSchema = z.object({
  prompt: z.string().trim().min(1).max(10_000),
  provider: z.enum(["gemini", "openai", "anthropic"]),
});

const authenticatedRequestSchema = z.object({
  accessToken: z.string().min(1),
  prompt: z.string().trim().min(1).max(10_000),
  agentInstructions: z.string().max(4_000).optional(),
  requestType: z.string().max(64).optional(),
});

const geminiResponseSchema = z.object({
  candidates: z.array(
    z.object({
      content: z.object({
        parts: z.array(z.object({ text: z.string().optional() })),
      }),
    }),
  ),
});

const openAIResponseSchema = z.object({
  choices: z.array(
    z.object({
      message: z.object({ content: z.string().nullable() }),
    }),
  ),
});

const anthropicResponseSchema = z.object({
  content: z.array(
    z.object({
      type: z.string(),
      text: z.string().optional(),
    }),
  ),
});

async function callGeminiServer(prompt: string, systemInstruction?: string): Promise<string> {
  const { env } = await import("node:process");
  const apiKey = env["GOOGLE_GENERATIVE_AI_API_KEY"];
  if (!apiKey) {
    throw new Error("Google Gemini is not configured on the server.");
  }

  const body: Record<string, unknown> = {
    contents: [{ parts: [{ text: prompt }] }],
  };
  if (systemInstruction?.trim()) {
    body["systemInstruction"] = { parts: [{ text: systemInstruction.trim() }] };
  }

  const response = await fetch(
    "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": apiKey,
      },
      body: JSON.stringify(body),
    },
  );

  if (!response.ok) {
    throw new Error(`Gemini request failed (HTTP ${response.status}).`);
  }

  const payload: unknown = await response.json();
  const parsed = geminiResponseSchema.safeParse(payload);
  if (!parsed.success) {
    throw new Error("Google Gemini returned an unexpected response.");
  }

  const text = parsed.data.candidates
    .flatMap((candidate) => candidate.content.parts)
    .map((part) => part.text?.trim())
    .filter((part): part is string => Boolean(part))
    .join("\n");

  if (!text) {
    throw new Error("Google Gemini returned no text for this request.");
  }
  return text;
}

export const generateWithAI = createServerFn({ method: "POST" })
  .validator((input: unknown) => requestSchema.parse(input))
  .handler(async ({ data }) => {
    const { env } = await import("node:process");
    if (data.provider === "gemini") {
      const text = await callGeminiServer(data.prompt);
      return { text };
    }

    const apiKey = {
      openai: env["OPENAI_API_KEY"],
      anthropic: env["ANTHROPIC_API_KEY"],
    }[data.provider];

    if (!apiKey) {
      const keyName = data.provider === "openai" ? "OPENAI_API_KEY" : "ANTHROPIC_API_KEY";
      throw new Error(
        `${data.provider} is not configured. Add ${keyName} to .env.local and restart the app.`,
      );
    }

    let response: Response;
    if (data.provider === "openai") {
      response = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: "gpt-4.1-mini",
          messages: [{ role: "user", content: data.prompt }],
        }),
      });
    } else {
      response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-api-key": apiKey,
          "anthropic-version": "2023-06-01",
        },
        body: JSON.stringify({
          model: "claude-haiku-4-5-20251001",
          max_tokens: 4096,
          messages: [{ role: "user", content: data.prompt }],
        }),
      });
    }

    if (!response.ok) {
      throw new Error(`${data.provider} request failed (HTTP ${response.status}).`);
    }

    const payload: unknown = await response.json();
    let text: string;
    if (data.provider === "openai") {
      const parsed = openAIResponseSchema.safeParse(payload);
      if (!parsed.success) throw new Error("OpenAI returned an unexpected response.");
      text = parsed.data.choices
        .map((choice) => choice.message.content?.trim())
        .filter((part): part is string => Boolean(part))
        .join("\n");
    } else {
      const parsed = anthropicResponseSchema.safeParse(payload);
      if (!parsed.success) throw new Error("Anthropic returned an unexpected response.");
      text = parsed.data.content
        .filter((part) => part.type === "text")
        .map((part) => part.text?.trim())
        .filter((part): part is string => Boolean(part))
        .join("\n");
    }

    if (!text) {
      throw new Error(`${data.provider} returned no text for this request.`);
    }

    return { text };
  });

export const generateAuthenticatedAI = createServerFn({ method: "POST" })
  .validator((input: unknown) => authenticatedRequestSchema.parse(input))
  .handler(async ({ data }) => {
    const supabaseUrl = (import.meta.env["VITE_SUPABASE_URL"] as string | undefined)?.trim();
    const supabaseAnonKey = (
      import.meta.env["VITE_SUPABASE_ANON_KEY"] as string | undefined
    )?.trim();

    if (!supabaseUrl || !supabaseAnonKey) {
      throw new Error("AUTH_CONFIG_ERROR: Supabase environment variables are not configured.");
    }

    // 1. Verify Supabase access token with Supabase Auth (never trust client-supplied user_id)
    const userRes = await fetch(`${supabaseUrl}/auth/v1/user`, {
      headers: {
        apikey: supabaseAnonKey,
        Authorization: `Bearer ${data.accessToken}`,
      },
    });

    if (!userRes.ok) {
      throw new Error("SESSION_EXPIRED: Your session has expired. Please sign in again.");
    }

    const userData = (await userRes.json()) as { id?: string };
    if (!userData.id) {
      throw new Error("SESSION_EXPIRED: Invalid user session.");
    }

    // 2. Atomically check & consume 1 daily credit in PostgreSQL (Asia/Kolkata)
    const rpcRes = await fetch(`${supabaseUrl}/rest/v1/rpc/consume_daily_credit`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        apikey: supabaseAnonKey,
        Authorization: `Bearer ${data.accessToken}`,
      },
      body: JSON.stringify({
        p_user_id: userData.id,
        p_request_type: data.requestType ?? "chat",
      }),
    });

    if (!rpcRes.ok) {
      throw new Error("QUOTA_CHECK_FAILED: Unable to verify daily credits.");
    }

    const quota = (await rpcRes.json()) as {
      allowed: boolean;
      reason?: string;
      effective_plan: string;
      daily_limit: number;
      used_today: number;
      remaining: number;
    };

    if (!quota.allowed) {
      throw new Error(
        `DAILY_LIMIT_REACHED: You have used all ${quota.daily_limit} daily credits on your ${quota.effective_plan} plan.`,
      );
    }

    // 3. Call Google Gemini API with server-side API key
    const text = await callGeminiServer(data.prompt, data.agentInstructions);

    return {
      text,
      quota,
    };
  });
