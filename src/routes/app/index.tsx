import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import {
  Bot,
  Search,
  FileText,
  PenLine,
  Code2,
  BarChart3,
  Workflow,
  Activity,
  CheckCircle2,
  Crown,
  MessageSquare,
  Zap,
  Clock,
} from "lucide-react";
import { Glass, Pill, EmptyState } from "@/components/nexora/ui";
import { PromptBox } from "@/components/nexora/PromptBox";
import { useAuth } from "@/lib/auth";
import {
  fetchConversations,
  fetchProfile,
  fetchQuotaStatus,
  fetchUserAgents,
} from "@/lib/nexora-api";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/app/")({
  head: () => seo("Dashboard", "Your NEXORA AI control center."),
  component: Dashboard,
});

const quick = [
  { label: "Create an Agent", icon: Bot, to: "/app/studio" },
  { label: "Research a Topic", icon: Search, to: "/app/workspace" },
  { label: "Analyze a Document", icon: FileText, to: "/app/workspace" },
  { label: "Generate Content", icon: PenLine, to: "/app/workspace" },
  { label: "Write Code", icon: Code2, to: "/app/workspace" },
  { label: "Analyze Data", icon: BarChart3, to: "/app/workspace" },
  { label: "Build a Workflow", icon: Workflow, to: "/app/workflows" },
] as const;

function formatTrialCountdown(trialEndsAt: string | null | undefined): string {
  if (!trialEndsAt) return "Ended";
  const diffMs = new Date(trialEndsAt).getTime() - Date.now();
  if (diffMs <= 0) return "Expired (Free Plan)";
  const days = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diffMs % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  if (days > 0) return `${days}d ${hours}h left`;
  return `${hours}h left`;
}

function Dashboard() {
  const { user } = useAuth();
  const userId = user?.id ?? "";

  const { data: profile } = useQuery({
    queryKey: ["profile", userId],
    queryFn: () => fetchProfile(userId),
    enabled: Boolean(userId),
  });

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

  const { data: conversations = [] } = useQuery({
    queryKey: ["conversations", userId],
    queryFn: () => fetchConversations(userId),
    enabled: Boolean(userId),
  });

  const displayName =
    profile?.full_name ||
    (user?.user_metadata?.["full_name"] as string | undefined) ||
    user?.email?.split("@")[0] ||
    "there";
  const displayEmail = profile?.email || user?.email || "";

  const planLabel = quota
    ? quota.effective_plan === "trial"
      ? "7-Day Free Trial"
      : quota.effective_plan === "premium"
        ? "Premium Plan"
        : "Free Plan"
    : "Loading...";

  return (
    <div className="mx-auto max-w-5xl">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-border/60 pb-4">
        <div>
          <p className="text-sm font-medium">{displayName}</p>
          {displayEmail && <p className="text-xs text-muted-foreground">{displayEmail}</p>}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Pill>
            <Crown className="size-3 text-highlight" />
            {planLabel}
          </Pill>
          {quota?.is_trial_active && (
            <Pill>
              <Clock className="size-3 text-highlight" />
              Trial: {formatTrialCountdown(quota.trial_ends_at)}
            </Pill>
          )}
          <Pill>
            <Zap className="size-3 text-highlight" />
            {quota ? `${quota.remaining}/${quota.daily_limit} credits left today` : "..."}
          </Pill>
        </div>
      </div>

      <div className="flex flex-col items-center pt-4 text-center">
        <span className="orb size-14" />
        <h1 className="mt-5 text-2xl font-medium tracking-tight sm:text-3xl">
          Welcome back, {displayName}! What would you like to accomplish today?
        </h1>
      </div>

      <div className="mt-8 flex flex-wrap gap-2">
        {["Summarize this week's AI news", "Draft a launch email", "Plan my study schedule"].map(
          (s) => (
            <Pill key={s}>{s}</Pill>
          ),
        )}
      </div>

      <div className="mt-3">
        <PromptBox customAgents={userAgents} />
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
        {quick.map((q) => (
          <Link key={q.label} to={q.to} className="glass rounded-xl p-3 text-xs hover:bg-accent">
            <q.icon className="mb-2 size-4 text-highlight" />
            {q.label}
          </Link>
        ))}
      </div>

      <div className="mt-8 grid gap-3 sm:grid-cols-3">
        <Glass className="p-5">
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            Daily credits remaining
            <Zap className="size-4 text-highlight" />
          </div>
          <p className="mt-3 text-3xl font-semibold">{quota ? quota.remaining : "—"}</p>
          <p className="mt-1 text-xs text-muted-foreground">
            {quota
              ? `${quota.used_today} used of ${quota.daily_limit} today (IST)`
              : "Loading quota..."}
          </p>
        </Glass>
        <Glass className="p-5">
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            My custom agents
            <Bot className="size-4 text-highlight" />
          </div>
          <p className="mt-3 text-3xl font-semibold">{userAgents.length}</p>
          <p className="mt-1 text-xs text-muted-foreground">Saved in your workspace</p>
        </Glass>
        <Glass className="p-5">
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            Conversations
            <Activity className="size-4 text-highlight" />
          </div>
          <p className="mt-3 text-3xl font-semibold">{conversations.length}</p>
          <p className="mt-1 text-xs text-muted-foreground">Total saved threads</p>
        </Glass>
      </div>

      <div className="mt-3 grid gap-3 md:grid-cols-2">
        {userAgents.length === 0 ? (
          <EmptyState
            icon={<Bot className="size-5" />}
            title="No custom agents yet"
            text="Create a specialized AI agent in Agent Studio."
            action={
              <Link to="/app/studio" className="text-xs text-highlight hover:underline">
                Open Agent Studio →
              </Link>
            }
          />
        ) : (
          <Glass className="p-5">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-sm font-medium">Your Agents</h2>
              <Link to="/app/agents" className="text-xs text-highlight hover:underline">
                View all
              </Link>
            </div>
            <div className="space-y-2">
              {userAgents.slice(0, 4).map((a) => (
                <div
                  key={a.id}
                  className="flex items-center justify-between rounded-lg bg-secondary/40 px-3 py-2 text-xs"
                >
                  <div>
                    <p className="font-medium">{a.name}</p>
                    <p className="line-clamp-1 text-muted-foreground">
                      {a.description || "Custom AI agent"}
                    </p>
                  </div>
                  <CheckCircle2 className="size-3.5 shrink-0 text-highlight" />
                </div>
              ))}
            </div>
          </Glass>
        )}

        {conversations.length === 0 ? (
          <EmptyState
            icon={<MessageSquare className="size-5" />}
            title="No conversations yet"
            text="Start a chat in AI Workspace to see your history here."
          />
        ) : (
          <Glass className="p-5">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-sm font-medium">Recent Conversations</h2>
              <Link to="/app/history" className="text-xs text-highlight hover:underline">
                View all
              </Link>
            </div>
            <div className="space-y-2">
              {conversations.slice(0, 4).map((c) => (
                <Link
                  key={c.id}
                  to="/app/workspace"
                  search={{ c: c.id }}
                  className="flex items-center justify-between rounded-lg bg-secondary/40 px-3 py-2 text-xs hover:bg-accent"
                >
                  <span className="line-clamp-1 font-medium">{c.title}</span>
                  <span className="shrink-0 text-muted-foreground">
                    {new Date(c.created_at).toLocaleDateString()}
                  </span>
                </Link>
              ))}
            </div>
          </Glass>
        )}
      </div>
    </div>
  );
}
