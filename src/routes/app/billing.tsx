import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { Crown, Clock, Zap, LoaderCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Glass, PageHeader, Pill } from "@/components/nexora/ui";
import { useAuth } from "@/lib/auth";
import { fetchQuotaStatus } from "@/lib/nexora-api";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/app/billing")({
  head: () => seo("Billing", "Your plan, trial status and daily credits."),
  component: Page,
});

function Page() {
  const { user } = useAuth();
  const userId = user?.id ?? "";

  const { data: quota, isLoading } = useQuery({
    queryKey: ["quota", userId],
    queryFn: () => fetchQuotaStatus(userId),
    enabled: Boolean(userId),
  });

  const planTitle =
    quota?.effective_plan === "trial"
      ? "7-Day Free Trial"
      : quota?.effective_plan === "premium"
        ? "Premium Plan"
        : "Free Plan";

  return (
    <div className="mx-auto max-w-4xl">
      <PageHeader title="Billing" description="Your plan, trial status and daily credits." />

      {isLoading ? (
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <LoaderCircle className="size-4 animate-spin" />
          Loading subscription details...
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          <Glass className="p-6">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Current Plan</span>
              <Pill>
                <Crown className="size-3 text-highlight" />
                {planTitle}
              </Pill>
            </div>
            <p className="mt-4 text-2xl font-semibold">{planTitle}</p>
            {quota?.is_trial_active && quota.trial_ends_at ? (
              <p className="mt-2 flex items-center gap-1.5 text-xs text-muted-foreground">
                <Clock className="size-3.5 text-highlight" />
                Trial ends on {new Date(quota.trial_ends_at).toLocaleString()}
              </p>
            ) : (
              <p className="mt-2 text-xs text-muted-foreground">
                {quota?.effective_plan === "free"
                  ? "Includes 10 daily AI credits (resets at midnight IST)."
                  : "Premium limits active."}
              </p>
            )}
            <div className="mt-6">
              <Button asChild className="bg-gradient-primary shadow-glow">
                <Link to="/pricing">View Upgrade Plans (Razorpay coming soon)</Link>
              </Button>
            </div>
          </Glass>

          <Glass className="p-6">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Daily Usage (Asia/Kolkata)</span>
              <Zap className="size-4 text-highlight" />
            </div>
            <p className="mt-4 text-3xl font-semibold">
              {quota ? `${quota.remaining} / ${quota.daily_limit}` : "—"}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              {quota ? `${quota.used_today} credits used today (${quota.ist_date})` : ""}
            </p>
          </Glass>
        </div>
      )}
    </div>
  );
}
