import { createFileRoute } from "@tanstack/react-router";
import { Sparkles } from "lucide-react";
import { PageHeader, EmptyState } from "@/components/nexora/ui";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/app/integrations")({
  head: () => seo("Integrations", "Connect the apps and APIs your agents use."),
  component: Page,
});

function Page() {
  return (
    <div className="mx-auto max-w-5xl">
      <PageHeader title="Integrations" description="Connect the apps and APIs your agents use." />
      <EmptyState icon={<Sparkles className="size-5" />} title="No integrations connected" text="This section will fill in once your account and AI engine are connected." />
    </div>
  );
}
