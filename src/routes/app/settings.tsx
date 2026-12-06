import { createFileRoute } from "@tanstack/react-router";
import { Sparkles } from "lucide-react";
import { PageHeader, EmptyState } from "@/components/nexora/ui";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/app/settings")({
  head: () => seo("Settings", "Preferences, AI defaults and security."),
  component: Page,
});

function Page() {
  return (
    <div className="mx-auto max-w-5xl">
      <PageHeader title="Settings" description="Preferences, AI defaults and security." />
      <EmptyState icon={<Sparkles className="size-5" />} title="Settings" text="This section will fill in once your account and AI engine are connected." />
    </div>
  );
}
