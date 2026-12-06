import { createFileRoute } from "@tanstack/react-router";
import { Sparkles } from "lucide-react";
import { PageHeader, EmptyState } from "@/components/nexora/ui";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/app/workflows")({
  head: () => seo("Workflows", "Automate repeat work with multi-step workflows."),
  component: Page,
});

function Page() {
  return (
    <div className="mx-auto max-w-5xl">
      <PageHeader title="Workflows" description="Automate repeat work with multi-step workflows." />
      <EmptyState icon={<Sparkles className="size-5" />} title="No workflows yet" text="This section will fill in once your account and AI engine are connected." />
    </div>
  );
}
