import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import {
  ArrowUpRight,
  Bot,
  Clock3,
  Image,
  LayoutDashboard,
  Lightbulb,
  ListChecks,
  Menu,
  Settings2,
  Workflow,
  X,
  Download,
  LoaderCircle,
  MessageSquare,
  Sparkles,
  Plus,
  Zap,
} from "lucide-react";
import { Logo } from "@/components/nexora/ui";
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

const suggestedPrompts = [
  { icon: Image, label: "Create an image prompt" },
  { icon: Lightbulb, label: "Brainstorm an idea" },
  { icon: ListChecks, label: "Make a simple plan" },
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
  const [sidebarOpen, setSidebarOpen] = useState(false);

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
    <div className="workspace-shell">
      <aside
        className={`workspace-sidebar ${sidebarOpen ? "sidebar-open" : ""}`}
        aria-label="Workspace navigation"
      >
        <div className="workspace-brand">
          <Link to="/" aria-label="Nexora AI home">
            <Logo />
          </Link>
          <button
            type="button"
            className="sidebar-close"
            aria-label="Close navigation"
            onClick={() => setSidebarOpen(false)}
          >
            <X size={17} />
          </button>
        </div>
        <button type="button" className="sidebar-new-chat" onClick={startNewChat}>
          <Plus size={15} /> New chat
        </button>
        <nav className="workspace-nav">
          <span className="workspace-nav-label">YOUR WORKSPACE</span>
          <Link to="/app" onClick={() => setSidebarOpen(false)}>
            <LayoutDashboard size={16} /> <span>Overview</span>
          </Link>
          <Link
            to="/app/workspace"
            activeProps={{ className: "active" }}
            onClick={() => setSidebarOpen(false)}
          >
            <MessageSquare size={16} /> <span>AI chat</span>
          </Link>
          <Link to="/app/agents" onClick={() => setSidebarOpen(false)}>
            <Bot size={16} /> <span>AI agents</span>
          </Link>
          <Link to="/app/studio" onClick={() => setSidebarOpen(false)}>
            <Sparkles size={16} /> <span>Agent Studio</span>
          </Link>
          <Link to="/app/workflows" onClick={() => setSidebarOpen(false)}>
            <Workflow size={16} /> <span>Workflows</span>
          </Link>
          <Link to="/app/history" onClick={() => setSidebarOpen(false)}>
            <Clock3 size={16} /> <span>History</span>
          </Link>
          <Link to="/app/settings" onClick={() => setSidebarOpen(false)}>
            <Settings2 size={16} /> <span>Settings</span>
          </Link>
        </nav>
        <div className="sidebar-preview-card">
          <div className="sidebar-preview-heading">
            <Sparkles size={14} /> <span>{user ? "Daily credits" : "Free preview"}</span>
          </div>
          <div className="sidebar-preview-meter" aria-hidden="true">
            <span
              style={{
                width: `${user && quota ? Math.max(0, (quota.remaining / quota.daily_limit) * 100) : (previewCount / FREE_PREVIEW_MESSAGES) * 100}%`,
              }}
            />
          </div>
          <p>
            {user
              ? quota
                ? `${quota.remaining} of ${quota.daily_limit} credits left today`
                : "Loading your credits..."
              : `${previewCount} of ${FREE_PREVIEW_MESSAGES} free replies used`}
          </p>
          {!user && (
            <Link to="/auth" className="sidebar-signin">
              Sign in to continue <ArrowUpRight size={13} />
            </Link>
          )}
        </div>
        <div className="sidebar-profile">
          <Link to={user ? "/app/profile" : "/auth"} className="profile-row">
            <span className="profile-avatar">{user?.email?.slice(0, 1).toUpperCase() ?? "N"}</span>
            <span className="profile-copy">
              <b>{user?.email ?? "Guest preview"}</b>
              <small>{user ? "Connected workspace" : "10 free AI replies"}</small>
            </span>
            <ArrowUpRight size={14} />
          </Link>
        </div>
      </aside>

      <button
        type="button"
        className={`sidebar-backdrop ${sidebarOpen ? "visible" : ""}`}
        aria-label="Close navigation"
        onClick={() => setSidebarOpen(false)}
      />

      <div className="workspace-main">
        <header className="workspace-topbar">
          <button
            type="button"
            className="workspace-menu"
            aria-label="Open navigation"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu size={18} />
          </button>
          <div className="workspace-crumb">
            <span>Workspace</span><span aria-hidden="true">/</span><b>AI chat</b>
          </div>
          <div className="workspace-topbar-actions">
            <span className="workspace-provider-pill">
              <Sparkles size={12} />
              {aiProviders.find((item) => item.id === provider)?.name ?? "Google Gemini"}
            </span>
            <span className="workspace-usage-pill">
              <Zap size={12} />
              {user
                ? quota
                  ? `${quota.remaining}/${quota.daily_limit} credits`
                  : "Loading credits"
                : `${previewCount}/${FREE_PREVIEW_MESSAGES} free`}
            </span>
            <button type="button" className="workspace-icon-button" onClick={startNewChat} aria-label="New chat">
              <Plus size={16} />
            </button>
            <button type="button" className="workspace-icon-button" onClick={exportChat} aria-label="Export conversation">
              <Download size={15} />
            </button>
            <Link to={user ? "/pricing" : "/auth"} className="workspace-account-link">
              {user ? "Plans" : "Sign in"} <ArrowUpRight size={13} />
            </Link>
          </div>
        </header>

        <main className={`chat-stage ${msgs.length ? "has-messages" : ""}`}>
          <div className="chat-column">
            {msgs.length === 0 ? (
              <div className="welcome-state">
                <div className="welcome-symbol"><Sparkles size={22} /></div>
                {!user && <span className="section-kicker">YOUR FIRST 10 REPLIES ARE FREE</span>}
                <h1>What can I help you<br /><em>accomplish today?</em></h1>
                <p>
                  {user
                    ? "Bring a question, a project, or a process you want to improve. Your conversations are saved to your workspace."
                    : "Start with a question, a thought, or something you’re working through. Sign in after 10 successful replies to keep going."}
                </p>
                <div className="prompt-chips" aria-label="Try a suggested prompt">
                  {suggestedPrompts.map(({ icon: SuggestionIcon, label: prompt }) => {
                    return (
                      <button
                        type="button"
                        key={prompt}
                        onClick={() => void send(prompt, provider, { id: "auto" })}
                        disabled={pending}
                      >
                        <SuggestionIcon size={14} /> {prompt} <ArrowUpRight size={12} />
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div className="workspace-messages" aria-live="polite">
                {msgs.map((message, index) => (
                  <article className={`workspace-message-row ${message.role}`} key={`${index}-${message.role}`}>
                    <div className="workspace-message-avatar">
                      {message.role === "ai" ? <Sparkles size={14} /> : "Y"}
                    </div>
                    <div className="workspace-message-body">
                      <span className="workspace-message-name">{message.role === "ai" ? "NEXORA AI" : "You"}</span>
                      <p>{message.text}</p>
                    </div>
                  </article>
                ))}
                {pending && (
                  <div className="assistant-loading" role="status">
                    <LoaderCircle className="size-4 animate-spin" />
                    {aiProviders.find((item) => item.id === provider)?.name ?? "AI"} is responding...
                  </div>
                )}
              </div>
            )}

            {quota && quota.remaining <= 0 && (
              <div className="workspace-quota-notice" role="status">
                Daily limit reached ({quota.used_today}/{quota.daily_limit} credits used today).{" "}
                <Link to="/pricing">Explore plans</Link> or come back after the daily reset.
              </div>
            )}

            <div className="workspace-composer">
              <PromptBox
                placeholder="Ask Nexora AI anything..."
                onSend={send}
                onProviderChange={setProvider}
                customAgents={userAgents}
                disabled={pending}
              />
            </div>
            <div className="chat-disclaimer">
              <ShieldCheck size={13} />
              <span>
                {user
                  ? "Your conversations are saved in your Nexora workspace."
                  : "10 free AI replies. Sign in after your preview to continue."}
              </span>
              {msgs.length > 0 && <button type="button" onClick={startNewChat}>New conversation</button>}
            </div>
          </div>
        </main>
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
    </div>
  );
}
