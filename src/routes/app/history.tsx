import { createFileRoute, Link } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { History, MessageSquare, Trash2, LoaderCircle } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { PageHeader, EmptyState, Glass } from "@/components/nexora/ui";
import { useAuth } from "@/lib/auth";
import { deleteConversation, fetchConversations } from "@/lib/nexora-api";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/app/history")({
  head: () => seo("Conversation History", "Find and reopen past conversations."),
  component: Page,
});

function Page() {
  const { user } = useAuth();
  const userId = user?.id ?? "";
  const queryClient = useQueryClient();

  const { data: conversations = [], isLoading } = useQuery({
    queryKey: ["conversations", userId],
    queryFn: () => fetchConversations(userId),
    enabled: Boolean(userId),
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => deleteConversation(id),
    onSuccess: () => {
      toast.success("Conversation deleted");
      void queryClient.invalidateQueries({ queryKey: ["conversations", userId] });
    },
    onError: (err) => {
      toast.error(err instanceof Error ? err.message : "Could not delete conversation");
    },
  });

  return (
    <div className="mx-auto max-w-5xl">
      <PageHeader
        title="Conversation History"
        description="Find and reopen past conversations."
        action={
          <Button asChild className="bg-gradient-primary shadow-glow">
            <Link to="/app/workspace">New Chat</Link>
          </Button>
        }
      />

      {isLoading ? (
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <LoaderCircle className="size-4 animate-spin" />
          Loading conversation history...
        </div>
      ) : conversations.length === 0 ? (
        <EmptyState
          icon={<History className="size-5" />}
          title="No conversations yet"
          text="Start a chat in AI Workspace and it will appear here automatically."
          action={
            <Button asChild size="sm" className="bg-gradient-primary">
              <Link to="/app/workspace">Start a Chat</Link>
            </Button>
          }
        />
      ) : (
        <div className="space-y-3">
          {conversations.map((conv) => (
            <Glass key={conv.id} className="flex items-center justify-between gap-4 p-4">
              <Link
                to="/app/workspace"
                search={{ c: conv.id }}
                className="flex min-w-0 flex-1 items-center gap-3 hover:opacity-90"
              >
                <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-accent text-highlight">
                  <MessageSquare className="size-4" />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium">{conv.title}</p>
                  <p className="text-xs text-muted-foreground">
                    {new Date(conv.created_at).toLocaleString()}
                  </p>
                </div>
              </Link>
              <button
                type="button"
                aria-label="Delete conversation"
                onClick={() => deleteMutation.mutate(conv.id)}
                disabled={deleteMutation.isPending}
                className="rounded-md p-2 text-muted-foreground hover:bg-destructive/15 hover:text-destructive"
              >
                <Trash2 className="size-4" />
              </button>
            </Glass>
          ))}
        </div>
      )}
    </div>
  );
}
