import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { LoaderCircle, Wand2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Glass, PageHeader } from "@/components/nexora/ui";
import { useAuth } from "@/lib/auth";
import { createUserAgent } from "@/lib/nexora-api";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/app/studio")({
  head: () =>
    seo("Agent Studio", "Describe an agent in plain language and save it to your workspace."),
  component: Page,
});

function Page() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [instructions, setInstructions] = useState("");

  const createMutation = useMutation({
    mutationFn: () => {
      if (!user) throw new Error("You must be signed in.");
      return createUserAgent({
        userId: user.id,
        name,
        description,
        instructions,
      });
    },
    onSuccess: () => {
      toast.success("Agent created!");
      if (user) {
        void queryClient.invalidateQueries({ queryKey: ["agents", user.id] });
      }
      void navigate({ to: "/app/agents" });
    },
    onError: (err) => {
      toast.error(err instanceof Error ? err.message : "Could not create agent.");
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      toast.error("Please enter an agent name.");
      return;
    }
    if (!instructions.trim()) {
      toast.error("Please provide system instructions for your agent.");
      return;
    }
    createMutation.mutate();
  };

  return (
    <div className="mx-auto max-w-3xl">
      <PageHeader
        title="Agent Studio"
        description="Describe an agent in plain language and save it to your NEXORA workspace."
      />
      <Glass className="p-6">
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-1.5">
            <Label htmlFor="agent-name">Agent Name</Label>
            <Input
              id="agent-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Hackathon Pitch Coach"
              disabled={createMutation.isPending}
              required
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="agent-desc">Short Description</Label>
            <Input
              id="agent-desc"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Helps structure 3-minute demo pitches and Q&A answers."
              disabled={createMutation.isPending}
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="agent-instructions">System Instructions</Label>
            <Textarea
              id="agent-instructions"
              value={instructions}
              onChange={(e) => setInstructions(e.target.value)}
              placeholder="You are an expert startup mentor. Always structure feedback into Strengths, Risks, and Next Steps..."
              rows={6}
              disabled={createMutation.isPending}
              required
            />
          </div>
          <Button
            type="submit"
            disabled={createMutation.isPending}
            className="bg-gradient-primary shadow-glow"
          >
            {createMutation.isPending ? (
              <LoaderCircle className="mr-2 size-4 animate-spin" />
            ) : (
              <Wand2 className="mr-2 size-4" />
            )}
            Create Agent
          </Button>
        </form>
      </Glass>
    </div>
  );
}
