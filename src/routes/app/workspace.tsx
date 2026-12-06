import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import {
  Image,
  Lightbulb,
  ListChecks,
  Brain,
  Download,
  LoaderCircle,
  MessageSquare,
  FileText,
  Sparkles,
  Plus,
  Zap,
} from "lucide-react";
import { Glass, Logo, Pill } from "@/components/nexora/ui";
import { PromptBox } from "@/components/nexora/PromptBox";
import { aiProviders, defaultAIProvider, type AIProvider } from "@/lib/ai-providers";
import { generateWithAI } from "@/lib/ai";
import { useAuth } from "@/lib/auth";
import {
  fetchMessages,
  fetchQuotaStatus,
  fetchUserAgents,
  sendNexoraPrompt,
} from "@/lib/nexora-api";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { buttonVariants } from "@/components/ui/button";
import {
  FREE_PREVIEW_MESSAGES,
  PREVIEW_MESSAGE_COUNT_KEY,
  isComplexPreviewPrompt,
} from "@/lib/preview";
import { seo } from "@/lib/seo";

type WorkspaceSearch = {
  c?: string | undefined;
};

export const Route = createFileRoute("/app/workspace")({
  validateSearch: (search: Record<string, unknown>): WorkspaceSearch => ({
    c: typeof search["c"] === "string" ? search["c"] : undefined,
  }),
  head: () => seo("AI Workspace", "Chat with NEXORA's orchestrator and specialized agents."),
  component: Workspace,
});

type Msg = { role: "user" | "ai"; text: string };
type GateReason = "message-limit" | "complex-task";

const capabilities = [
  {
    icon: MessageSquare,
    title: "Chat naturally, get personal advice",
    description:
      "Build a chatbot that understands everyday language and tailors advice to each person.",
  },
  {
    icon: FileText,
    title: "Make complex research easier",
    description: "Create an app that analyzes research papers and summarizes the key ideas.",
  },
  {
    icon: Sparkles,
    title: "Create code, scripts, music & more",
    description: "Explore ideas and generate creative content across different formats.",
  },
];

function Workspace() {
  const { c: searchConversationId } = Route.useSearch();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { user, getAccessToken } = useAuth();
  const userId = user?.id ?? "";

  const [conversationId, setConversationId] = useState<string | null>(searchConversationId ?? null);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [pending, setPending] = useState(false);
  const [provider, setProvider] = useState<AIProvider>(defaultAIProvider);
  const [previewReady, setPreviewReady] = useState(false);
  const [previewCount, setPreviewCount] = useState(0);
  const [gateReason, setGateReason] = useState<GateReason>("message-limit");
  const [gateOpen, setGateOpen] = useState(false);

  useEffect(() => {
    const storedCount = Number(sessionStorage.getItem(PREVIEW_MESSAGE_COUNT_KEY) ?? "0");
    setPreviewCount(Number.isSafeInteger(storedCount) && storedCount > 0 ? storedCount : 0);
    setPreviewReady(true);
  }, []);

  useEffect(() => {
    setConversationId(searchConversationId ?? null);
    if (!searchConversationId) {
      setMsgs([]);
    }
  }, [searchConversationId]);

  const { data: quota } = useQuery({
    queryKey: ["quota", userId],
    queryFn: () => fetchQuotaStatus(userId),
    enabled: Boolean(userId),
  });

  const { data: userAgents = [] } = useQuery({
    queryKey: ["agents", userId],
    queryFn: () => fetchUserAgents(userId),
    enabled: Boolean(userId),
  });

  const { data: storedMessages } = useQuery({
    queryKey: ["messages", conversationId],
    queryFn: () => fetchMessages(conversationId!),
    enabled: Boolean(conversationId && userId),
  });

  useEffect(() => {
    if (storedMessages) {
      setMsgs(
        storedMessages.map((m) => ({
          role: m.role === "assistant" ? "ai" : "user",
          text: m.content,
        })),
      );
    }
  }, [storedMessages]);

  const startNewChat = () => {
    setConversationId(null);
    setMsgs([]);
    void navigate({ to: "/app/workspace", search: {} });
  };

  const exportChat = () => {
    if (msgs.length === 0) {
      toast("Nothing to export yet.");
      return;
    }
    const content = msgs
      .map((m) => `${m.role === "user" ? "You" : "NEXORA AI"}:\n${m.text}`)
      .join("\n\n---\n\n");
    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `nexora-chat-${new Date().toISOString().slice(0, 10)}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const send = async (
    text: string,
    selectedProvider: AIProvider,
    agentSelection?: { id: string; instructions?: string },
  ) => {
    if (!user) {
      if (!previewReady) return false;
      if (previewCount >= FREE_PREVIEW_MESSAGES) {
        setGateReason("message-limit");
        setGateOpen(true);
        return false;
      }
      if (isComplexPreviewPrompt(text)) {
        setGateReason("complex-task");
        setGateOpen(true);
        return false;
      }
    }

    if (user && quota && quota.remaining <= 0) {
      toast.error("Daily credit limit reached", {
        description: `You have used all ${quota.daily_limit} credits for today. Credits reset at midnight IST.`,
      });
      return false;
    }

    setMsgs((messages) => [...messages, { role: "user", text }]);
    setPending(true);
    try {
      let replyText: string;
      if (user) {
        const token = await getAccessToken();
        if (!token) {
          throw new Error("SESSION_EXPIRED: Your session has expired. Please sign in again.");
        }

        const result = await sendNexoraPrompt({
          userId: user.id,
          accessToken: token,
          prompt: text,
          conversationId,
          agentId: agentSelection?.id,
          agentInstructions: agentSelection?.instructions,
          requestType: "workspace_chat",
        });
        replyText = result.text;

        if (!conversationId && result.conversationId) {
          setConversationId(result.conversationId);
          void navigate({
            to: "/app/workspace",
            search: { c: result.conversationId },
            replace: true,
          });
        }
        void queryClient.invalidateQueries({ queryKey: ["quota", user.id] });
        void queryClient.invalidateQueries({ queryKey: ["conversations", user.id] });
      } else {
        const result = await generateWithAI({
          data: { prompt: text, provider: selectedProvider },
        });
        replyText = result.text;
      }

      setMsgs((messages) => [...messages, { role: "ai", text: replyText }]);
      if (!user) {
        const nextCount = previewCount + 1;
        sessionStorage.setItem(PREVIEW_MESSAGE_COUNT_KEY, String(nextCount));
        setPreviewCount(nextCount);
        if (nextCount >= FREE_PREVIEW_MESSAGES) {
          setGateReason("message-limit");
          setGateOpen(true);
        }
      }
      return true;
    } catch (error) {
      const raw = error instanceof Error ? error.message : "An unexpected error occurred.";
      const clean = raw.replace(
        /^(SESSION_EXPIRED|DAILY_LIMIT_REACHED|QUOTA_CHECK_FAILED|AUTH_CONFIG_ERROR):\s*/i,
        "",
      );
      const name = aiProviders.find((item) => item.id === selectedProvider)?.name ?? "AI";
      toast.error(`${name} request failed`, { description: clean });

      if (raw.startsWith("SESSION_EXPIRED")) {
        void navigate({ to: "/auth" });
      }
      return false;
    } finally {
      setPending(false);
    }
  };

  return (
    <>
      {!user && (
        <header className="mx-auto flex w-full max-w-5xl items-center justify-between gap-3 px-5 py-4">
          <Link to="/">
            <Logo />
          </Link>
          <div className="flex items-center gap-2">
            <Pill>Guest preview</Pill>
            <Link
              to="/auth"
              className={buttonVariants({ className: "bg-gradient-primary shadow-glow" })}
            >
              Start free trial
            </Link>
          </div>
        </header>
      )}
      <div className="mx-auto flex min-h-[calc(100vh-8rem)] w-full max-w-3xl flex-col px-4 pb-4">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <Pill>
            {aiProviders.find((item) => item.id === provider)?.name ?? "Google Gemini"} ·
            Orchestrator
          </Pill>
          <Pill>
            <Zap className="size-3 text-highlight" />
            {user
              ? quota
                ? `${quota.remaining}/${quota.daily_limit} credits left`
                : "Loading credits..."
              : `Free messages: ${previewCount}/${FREE_PREVIEW_MESSAGES}`}
          </Pill>
        </div>
        <div className="flex items-center gap-2">
          <button type="button" onClick={startNewChat}>
            <Pill className="cursor-pointer hover:bg-accent">
              <Plus className="size-3" />
              New Chat
            </Pill>
          </button>
          <button type="button" onClick={exportChat}>
            <Pill className="cursor-pointer hover:bg-accent">
              <Download className="size-3" />
              Export
            </Pill>
          </button>
        </div>
      </div>

      <div className="flex-1 space-y-4">
        {msgs.length === 0 ? (
          <div className="flex flex-col items-center pt-10 text-center">
            <span className="orb size-16" />
            <h1 className="mt-5 text-2xl">Ready to Create Something New?</h1>
            <p className="mt-2 max-w-xl text-sm text-muted-foreground">
              {user
                ? "Your conversations are saved automatically and powered by Google Gemini."
                : `Try ${FREE_PREVIEW_MESSAGES} free messages. Complex app builds and multi-step work require an account.`}
            </p>
            <div className="mt-8 grid w-full gap-3 sm:grid-cols-3">
              {[
                [Image, "Image Prompts", "Craft detailed prompts for image models."],
                [Lightbulb, "Brainstorm", "Generate ideas for anything."],
                [ListChecks, "Make a plan", "Break a goal into steps."],
              ].map(([I, t, d]) => {
                const Icon = I as typeof Image;
                return (
                  <Glass key={t as string} className="p-4 text-left">
                    <Icon className="size-4 text-highlight" />
                    <p className="mt-3 text-sm font-medium">{t as string}</p>
                    <p className="mt-1 text-xs text-muted-foreground">{d as string}</p>
                  </Glass>
                );
              })}
            </div>
            <h2 className="mt-10 text-left text-sm font-medium">What you can build with AI</h2>
            <div className="mt-3 grid w-full gap-3 text-left sm:grid-cols-3">
              {capabilities.map(({ icon: Icon, title, description }) => (
                <Glass key={title} className="p-4">
                  <Icon className="size-4 text-highlight" />
                  <p className="mt-3 text-sm font-medium">{title}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{description}</p>
                </Glass>
              ))}
            </div>
          </div>
        ) : (
          msgs.map((m, i) => (
            <div
              key={i}
              className={
                m.role === "user"
                  ? "ml-auto max-w-[80%] rounded-2xl bg-gradient-primary px-4 py-3 text-sm text-primary-foreground"
                  : "glass max-w-[85%] rounded-2xl px-4 py-3 text-sm"
              }
            >
              {m.role === "ai" && (
                <div className="mb-1 flex items-center gap-1.5 text-xs text-highlight">
                  <Brain className="size-3" />
                  NEXORA AI (Gemini)
                </div>
              )}
              <div className="whitespace-pre-wrap">{m.text}</div>
            </div>
          ))
        )}
        {pending && (
          <div className="glass flex w-fit items-center gap-2 rounded-2xl px-4 py-3 text-sm text-muted-foreground">
            <LoaderCircle className="size-4 animate-spin" />
            {aiProviders.find((item) => item.id === provider)?.name ?? "AI"} is responding...
          </div>
        )}
      </div>

      {quota && quota.remaining <= 0 && (
        <div className="mt-4 rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-xs text-amber-200">
          Daily limit reached ({quota.used_today}/{quota.daily_limit} credits used today).{" "}
          <Link to="/pricing" className="underline">
            Upgrade to Premium
          </Link>{" "}
          or wait until midnight IST for your daily reset.
        </div>
      )}

      <div className="sticky bottom-0 mt-6">
        <PromptBox
          placeholder="Ask anything..."
          onSend={send}
          onProviderChange={setProvider}
          customAgents={userAgents}
          disabled={pending}
        />
      </div>
      </div>
      {!user && (
        <AlertDialog open={gateOpen} onOpenChange={setGateOpen}>
          <AlertDialogContent className="glass">
            <AlertDialogHeader>
              <AlertDialogTitle>
                {gateReason === "message-limit"
                  ? "Your free preview is complete"
                  : "Sign in to start complex work"}
              </AlertDialogTitle>
              <AlertDialogDescription>
                {gateReason === "message-limit"
                  ? `You’ve used your ${FREE_PREVIEW_MESSAGES} free messages. Sign in or start a free trial to continue.`
                  : "Complex app builds and multi-step tasks are available after you sign in or start a free trial."}
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter className="flex-col gap-2 sm:flex-row">
              <AlertDialogAction asChild>
                <Link to="/auth">Sign in / Start free trial</Link>
              </AlertDialogAction>
              <AlertDialogCancel asChild>
                <Link to="/">Return to landing page</Link>
              </AlertDialogCancel>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      )}
    </>
  );
}
