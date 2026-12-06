import { createFileRoute, Link } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Bot, Plus, Trash2, LoaderCircle } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { PageHeader, EmptyState, Glass } from "@/components/nexora/ui";
import { useAuth } from "@/lib/auth";
import { deleteUserAgent, fetchUserAgents } from "@/lib/nexora-api";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/app/agents")({
  head: () => seo("My Agents", "Manage, activate and test your AI agents."),
  component: Page,
});

function Page() {
  const { user } = useAuth();
  const userId = user?.id ?? "";
  const queryClient = useQueryClient();

  const { data: userAgents = [], isLoading } = useQuery({
    queryKey: ["agents", userId],
    queryFn: () => fetchUserAgents(userId),
    enabled: Boolean(userId),
  });

  const removeMutation = useMutation({
    mutationFn: (id: string) => deleteUserAgent(id),
    onSuccess: () => {
      toast.success("Agent deleted");
      void queryClient.invalidateQueries({ queryKey: ["agents", userId] });
    },
    onError: (err) => {
      toast.error(err instanceof Error ? err.message : "Could not delete agent");
    },
  });

  return (
    <div className="mx-auto max-w-5xl">
      <PageHeader
        title="My Agents"
        description="Manage, activate and test your AI agents."
        action={
          <Button asChild className="bg-gradient-primary shadow-glow">
            <Link to="/app/studio">
              <Plus className="mr-1.5 size-4" />
              New Agent
            </Link>
          </Button>
        }
      />

      {isLoading ? (
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <LoaderCircle className="size-4 animate-spin" />
          Loading your agents...
        </div>
      ) : userAgents.length === 0 ? (
        <EmptyState
          icon={<Bot className="size-5" />}
          title="No custom agents yet"
          text="Create your first custom AI agent in Agent Studio."
          action={
            <Button asChild size="sm" className="bg-gradient-primary">
              <Link to="/app/studio">Open Agent Studio</Link>
            </Button>
          }
        />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {userAgents.map((agent) => (
            <Glass key={agent.id} className="flex flex-col justify-between p-5">
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="grid size-8 place-items-center rounded-lg bg-accent text-highlight">
                      <Bot className="size-4" />
                    </span>
                    <h3 className="font-medium">{agent.name}</h3>
                  </div>
                  <button
                    type="button"
                    aria-label={`Delete ${agent.name}`}
                    onClick={() => removeMutation.mutate(agent.id)}
                    disabled={removeMutation.isPending}
                    className="rounded-md p-1.5 text-muted-foreground hover:bg-destructive/15 hover:text-destructive"
                  >
                    <Trash2 className="size-4" />
                  </button>
                </div>
                <p className="mt-3 text-xs text-muted-foreground">
                  {agent.description || "Custom NEXORA AI agent"}
                </p>
                {agent.instructions && (
                  <p className="mt-3 line-clamp-3 rounded-lg bg-secondary/40 p-2.5 text-xs text-muted-foreground">
                    {agent.instructions}
                  </p>
                )}
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-border/60 pt-3">
                <span className="text-[11px] text-muted-foreground">
                  Created {new Date(agent.created_at).toLocaleDateString()}
                </span>
                <Link to="/app/workspace" className="text-xs text-highlight hover:underline">
                  Use in Workspace →
                </Link>
              </div>
            </Glass>
          ))}
        </div>
      )}
    </div>
  );
}
