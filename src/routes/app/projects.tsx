import { createFileRoute } from "@tanstack/react-router";
import { Sparkles } from "lucide-react";
import { PageHeader, EmptyState } from "@/components/nexora/ui";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/app/projects")({
  head: () => seo("Projects", "Group conversations, files and results."),
  component: Page,
});

function Page() {
  return (
    <div className="mx-auto max-w-5xl">
      <PageHeader title="Projects" description="Group conversations, files and results." />
      <EmptyState icon={<Sparkles className="size-5" />} title="No projects yet" text="This section will fill in once your account and AI engine are connected." />
    </div>
  );
}
