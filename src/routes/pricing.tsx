import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SiteNav, SiteFooter } from "@/components/nexora/Site";
import { plans } from "@/components/nexora/data";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/pricing")({
  head: () =>
    seo(
      "Pricing",
      "Simple plans for NEXORA AI — start free and upgrade as your AI workforce grows.",
    ),
  component: Pricing,
});

function Pricing() {
  return (
    <div>
      <SiteNav />
      <section className="pricing-page section-wrap">
        <div className="pricing-intro">
          <span className="section-kicker">PLANS THAT KEEP THINGS SIMPLE</span>
          <h1>
            Find your <em>flow.</em>
          </h1>
          <p>Start small. Choose more room when you need it.</p>
        </div>
        <div className="plans-grid">
          {plans.map((p) => (
            <article key={p.name} className={`plan-card ${p.featured ? "plan-featured" : ""}`}>
              <div className="plan-card-top">
                <span>{p.name.toUpperCase()}</span>
                {p.featured && <span className="popular-tag">MOST FLEXIBLE</span>}
              </div>
              <div className="plan-price">
                {p.price}
                <small> / {p.period}</small>
              </div>
              <p className="plan-detail">
                {p.name === "Free"
                  ? "A thoughtful place to begin"
                  : p.name === "Pro"
                    ? "For your ideas in motion"
                    : "For teams building together"}
              </p>
              <Button
                asChild
                className={`plan-choose ${p.featured ? "bg-gradient-primary" : ""}`}
                variant={p.featured ? "default" : "secondary"}
              >
                <Link to="/auth">
                  {p.cta}
                  <ArrowRight size={15} />
                </Link>
              </Button>
              <div className="plan-divider" />
              <span className="includes-label">WHAT’S INCLUDED</span>
              <ul>
                {p.features.map((feature) => (
                  <li key={feature}>
                    <Check size={14} />
                    {feature}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <p className="pricing-footnote">
          Plans are billed securely in INR. You can change your plan at any time.
        </p>
      </section>
      <SiteFooter />
    </div>
  );
}
