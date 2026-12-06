import { createFileRoute, Link } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Glass } from "@/components/nexora/ui";
import { SiteNav, SiteFooter } from "@/components/nexora/Site";
import { plans } from "@/components/nexora/data";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/pricing")({
  head: () => seo("Pricing", "Simple plans for NEXORA AI — start free and upgrade as your AI workforce grows."),
  component: Pricing,
});

function Pricing() {
  return (
    <div>
      <SiteNav />
      <section className="mx-auto max-w-6xl px-5 py-20">
        <div className="text-center">
          <h1 className="text-gradient text-4xl font-semibold tracking-tight sm:text-5xl">Plans for every AI workforce</h1>
          <p className="mt-4 text-muted-foreground">Start free. Upgrade anytime. Billed securely in INR.</p>
        </div>
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {plans.map((p) => (
            <Glass key={p.name} className={`flex flex-col p-7 ${p.featured ? "shadow-glow ring-1 ring-primary" : ""}`}>
              <div className="flex items-center justify-between"><h2 className="text-lg font-medium">{p.name}</h2>{p.featured && <span className="rounded-full bg-gradient-primary px-2.5 py-0.5 text-xs text-primary-foreground">Popular</span>}</div>
              <p className="mt-4 text-4xl font-semibold">{p.price}<span className="text-sm font-normal text-muted-foreground"> {p.period}</span></p>
              <ul className="mt-6 flex-1 space-y-3 text-sm">{p.features.map((f) => <li key={f} className="flex gap-2"><Check className="size-4 shrink-0 text-success" />{f}</li>)}</ul>
              <Button asChild className={`mt-8 ${p.featured ? "bg-gradient-primary" : ""}`} variant={p.featured ? "default" : "secondary"}><Link to="/auth">{p.cta}</Link></Button>
            </Glass>
          ))}
        </div>
      </section>
      <SiteFooter />
    </div>
  );
}
