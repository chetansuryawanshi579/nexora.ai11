import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { Sparkles, Paperclip, Mic, ArrowUp, Bot, Workflow } from "lucide-react";
import { toast } from "sonner";
import { generateWithAI } from "@/lib/ai";
import { aiProviders, defaultAIProvider, type AIProvider } from "@/lib/ai-providers";
import { useAuth } from "@/lib/auth";
import { sendNexoraPrompt, type UserAgent } from "@/lib/nexora-api";
import { agents as builtInAgents } from "./data";

export function PromptBox({
  placeholder = "Describe anything you want your AI workforce to accomplish...",
  onSend,
  onProviderChange,
  customAgents = [],
  disabled = false,
}: {
  placeholder?: string;
  onSend?: (
    text: string,
    provider: AIProvider,
    agentSelection?: { id: string; instructions?: string },
  ) => boolean | void | Promise<boolean | void>;
  onProviderChange?: (provider: AIProvider) => void;
  customAgents?: UserAgent[];
  disabled?: boolean;
}) {
  const [text, setText] = useState("");
  const [agent, setAgent] = useState("auto");
  const [provider, setProvider] = useState<AIProvider>(defaultAIProvider);
  const [reply, setReply] = useState("");
  const [pending, setPending] = useState(false);

  const { user, getAccessToken } = useAuth();
  const queryClient = useQueryClient();

  const send = async () => {
    const prompt = text.trim();
    if (!prompt || disabled || pending) return;
    setReply("");

    const customAgent = customAgents.find((a) => a.id === agent);
    const agentSelection = customAgent
      ? { id: customAgent.id, instructions: customAgent.instructions }
      : { id: agent };

    if (onSend) {
      const accepted = await onSend(prompt, provider, agentSelection);
      if (accepted !== false) setText("");
      return;
    }

    setText("");
    setPending(true);
    try {
      if (user) {
        const token = await getAccessToken();
        if (!token) {
          throw new Error("SESSION_EXPIRED: Your session has expired. Please sign in again.");
        }
        const result = await sendNexoraPrompt({
          userId: user.id,
          accessToken: token,
          prompt,
          agentId: agentSelection.id,
          agentInstructions: agentSelection.instructions,
          requestType: "dashboard_prompt",
        });
        setReply(result.text);
        void queryClient.invalidateQueries({ queryKey: ["quota", user.id] });
        void queryClient.invalidateQueries({ queryKey: ["conversations", user.id] });
      } else {
        const result = await generateWithAI({ data: { prompt, provider } });
        setReply(result.text);
      }
    } catch (error) {
      const raw = error instanceof Error ? error.message : "An unexpected error occurred.";
      const clean = raw.replace(
        /^(SESSION_EXPIRED|DAILY_LIMIT_REACHED|QUOTA_CHECK_FAILED|AUTH_CONFIG_ERROR):\s*/i,
        "",
      );
      toast.error(
        `${aiProviders.find((item) => item.id === provider)?.name ?? "AI"} request failed`,
        {
          description: clean,
        },
      );
    } finally {
      setPending(false);
    }
  };

  return (
    <div className="glass rounded-2xl p-4 shadow-glow">
      <div className="flex gap-3">
        <Sparkles className="mt-1 size-4 shrink-0 text-highlight" />
        <textarea
          aria-label="Prompt"
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              void send();
            }
          }}
          placeholder={placeholder}
          rows={3}
          disabled={disabled || pending}
          className="w-full resize-none bg-transparent text-sm outline-hidden placeholder:text-muted-foreground"
        />
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-1 text-xs text-muted-foreground">
        <button
          type="button"
          className="flex items-center gap-1.5 rounded-lg px-2 py-1.5 hover:bg-accent hover:text-foreground"
        >
          <Paperclip className="size-3.5" />
          Attach
        </button>
        <label className="flex items-center gap-1.5 rounded-lg px-2 py-1.5 hover:bg-accent">
          <Bot className="size-3.5" />
          <select
            aria-label="Agent"
            value={agent}
            onChange={(e) => setAgent(e.target.value)}
            disabled={disabled || pending}
            className="bg-transparent outline-hidden"
          >
            <option value="auto" className="bg-popover">
              Auto (Orchestrator)
            </option>
            {customAgents.map((a) => (
              <option key={a.id} value={a.id} className="bg-popover">
                {a.name} (Custom)
              </option>
            ))}
            {builtInAgents.map((a) => (
              <option key={a.id} value={a.id} className="bg-popover">
                {a.name}
              </option>
            ))}
          </select>
        </label>
        <label className="flex items-center gap-1.5 rounded-lg px-2 py-1.5 hover:bg-accent">
          <Sparkles className="size-3.5" />
          <select
            aria-label="AI provider"
            value={provider}
            onChange={(event) => {
              const selectedProvider = aiProviders.find((item) => item.id === event.target.value);
              if (!selectedProvider) return;
              setProvider(selectedProvider.id);
              onProviderChange?.(selectedProvider.id);
            }}
            disabled={disabled || pending}
            className="bg-transparent outline-hidden"
          >
            {aiProviders.map((item) => (
              <option key={item.id} value={item.id} className="bg-popover">
                {item.name}
              </option>
            ))}
          </select>
        </label>
        <button
          type="button"
          className="flex items-center gap-1.5 rounded-lg px-2 py-1.5 hover:bg-accent hover:text-foreground"
        >
          <Workflow className="size-3.5" />
          Run as workflow
        </button>
        <div className="ml-auto flex items-center gap-2">
          <button
            type="button"
            aria-label="Voice input"
            disabled={disabled || pending}
            className="grid size-8 place-items-center rounded-full bg-secondary hover:bg-accent disabled:opacity-50"
          >
            <Mic className="size-3.5" />
          </button>
          <button
            type="button"
            aria-label="Send"
            disabled={disabled || pending}
            onClick={() => void send()}
            className="grid size-8 place-items-center rounded-full bg-gradient-primary text-primary-foreground shadow-glow disabled:cursor-not-allowed disabled:opacity-50"
          >
            <ArrowUp className="size-4" />
          </button>
        </div>
      </div>
      {pending && (
        <p className="mt-3 text-xs text-muted-foreground">Waiting for Google Gemini...</p>
      )}
      {reply && (
        <div className="mt-4 whitespace-pre-wrap border-t border-border pt-4 text-sm">{reply}</div>
      )}
    </div>
  );
}
