import { createFileRoute } from "@tanstack/react-router";
import { Sparkles } from "lucide-react";
import { PageHeader, EmptyState } from "@/components/nexora/ui";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/app/tools")({
  head: () => seo("AI Tools", "Search ready-made AI tools by category."),
  component: Page,
});

function Page() {
  return (
    <div className="mx-auto max-w-5xl">
      <PageHeader title="AI Tools" description="Search ready-made AI tools by category." />
      <EmptyState icon={<Sparkles className="size-5" />} title="Tools library" text="This section will fill in once your account and AI engine are connected." />
    </div>
  );
}
