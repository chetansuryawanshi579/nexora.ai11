import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Layers, Bot, Workflow, Plug, Network, Check, MessageSquare, Brain, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Glass, Logo, Pill } from "@/components/nexora/ui";
import { agents, plans } from "@/components/nexora/data";
import type { ReactNode } from "react";
import { SiteNav, SiteFooter } from "@/components/nexora/Site";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () => seo("Your AI Workforce. One Workspace.", "Create intelligent AI agents, automate complex workflows, and bring every AI capability together in one workspace."),
  component: Landing,
});

const faqs: [string, string][] = [
  ["What is NEXORA AI?", "An all-in-one AI workspace where you chat with AI, build specialized agents, automate workflows and coordinate multiple agents together."],
  ["Which AI powers NEXORA?", "Google Gemini is the primary intelligence engine behind every agent and the orchestrator."],
  ["Can I build my own agents?", "Yes. Describe the agent in plain language in Agent Studio and NEXORA turns it into a ready-to-test configuration."],
  ["Is there a free plan?", "Yes. The Free plan includes daily messages, a few custom agents and basic tools."],
];

function Section({ id, eyebrow, title, text, children }: { id?: string; eyebrow: string; title: string; text?: string; children: ReactNode }) {
  return (
    <section id={id} className="mx-auto max-w-6xl px-5 py-20">
      <p className="text-xs font-medium uppercase tracking-[0.2em] text-highlight">{eyebrow}</p>
      <h2 className="mt-3 max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
      {text && <p className="mt-3 max-w-2xl text-muted-foreground">{text}</p>}
      <div className="mt-10">{children}</div>
    </section>
  );
}

function WorkspacePreview() {
  return (
    <Glass className="mx-auto mt-16 grid max-w-5xl grid-cols-[200px_1fr] overflow-hidden p-0 shadow-glow max-md:grid-cols-1">
      <aside className="space-y-1 border-r border-border bg-sidebar p-4 text-xs text-muted-foreground max-md:hidden">
        <Logo className="mb-4 text-sm text-foreground" />
        <div className="rounded-lg bg-sidebar-accent px-3 py-2 text-foreground">+ New Chat</div>
        {["Overview", "AI Workspace", "My Agents", "Agent Studio", "Workflows", "Integrations"].map((x) => <div key={x} className="px-3 py-1.5">{x}</div>)}
      </aside>
      <div className="flex flex-col items-center px-6 py-12">
        <span className="orb size-14" />
        <p className="mt-4 text-lg">Ready to Create Something New?</p>
        <div className="mt-6 flex flex-wrap justify-center gap-2"><Pill>Research a topic</Pill><Pill>Build a workflow</Pill><Pill>Write code</Pill></div>
        <div className="glass mt-4 w-full max-w-lg rounded-xl p-4 text-left text-sm text-muted-foreground">✦ Research AI automation trends and prepare a presentation…</div>
        <div className="mt-4 grid w-full max-w-lg grid-cols-3 gap-2 text-[11px]">
          {["Research Agent", "Writing Agent", "Data Agent"].map((a, i) => (
            <div key={a} className="glass rounded-lg p-2"><div className="font-medium text-foreground">{a}</div><div className={i < 2 ? "text-success" : "text-warning"}>{i < 2 ? "Completed" : "Running…"}</div></div>
          ))}
        </div>
      </div>
    </Glass>
  );
}

function Landing() {
  return (
    <div>
      <SiteNav />
      <section className="mx-auto max-w-6xl px-5 pt-20 text-center">
        <Pill className="mx-auto"><Zap className="size-3 text-highlight" />Powered by Google Gemini</Pill>
        <h1 className="text-gradient mx-auto mt-6 max-w-3xl text-4xl font-semibold tracking-tight sm:text-6xl">Meet your AI team.</h1>
        <p className="mx-auto mt-5 max-w-3xl text-lg leading-relaxed text-foreground/80">Chat with Google Gemini, build custom AI agents, and automate tasks—all from one workspace.</p>
        <div className="mt-8 flex justify-center gap-3">
          <Button asChild size="lg" className="bg-gradient-primary shadow-glow"><Link to="/auth">Get Started <ArrowRight /></Link></Button>
          <Button asChild size="lg" variant="secondary"><Link to="/app/workspace">Preview</Link></Button>
        </div>
        <WorkspacePreview />
      </section>

      <Section eyebrow="The problem" title="Too many AI tools. Too much switching." text="Chat in one app, write in another, automate in a third. Context gets lost and work slows down.">
        <div className="grid gap-4 md:grid-cols-3">
          {["Scattered tools and subscriptions", "No shared context between AIs", "Manual copy-paste between steps"].map((p) => <Glass key={p} className="p-5 text-sm text-muted-foreground">{p}</Glass>)}
        </div>
      </Section>

      <Section id="features" eyebrow="The solution" title="One platform. Multiple AI agents. One intelligent workspace.">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[[MessageSquare, "Universal Workspace", "Describe any goal in plain language."], [Bot, "Agent Studio", "Build specialized agents in minutes."], [Workflow, "Automation", "Turn repeat work into workflows."], [Plug, "Integrations", "Connect the APIs and apps you use."]].map(([I, t, d]) => {
            const Icon = I as typeof Bot;
            return <Glass key={t as string} className="p-5"><Icon className="size-5 text-highlight" /><h3 className="mt-4 font-medium">{t as string}</h3><p className="mt-1 text-sm text-muted-foreground">{d as string}</p></Glass>;
          })}
        </div>
      </Section>

      <Section eyebrow="Core capabilities" title="Specialized agents for every kind of work">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {agents.map((a) => <Glass key={a.id} className="p-5"><a.icon className="size-5 text-highlight" /><h3 className="mt-4 font-medium">{a.name}</h3><p className="mt-1 text-sm text-muted-foreground">{a.description}</p></Glass>)}
        </div>
      </Section>

      <Section eyebrow="Multi-agent collaboration" title="Agents that plan, delegate and deliver together">
        <Glass className="grid gap-3 p-6 md:grid-cols-5">
          {[[Brain, "Orchestrator", "Understands the goal"], [Layers, "Plan", "Breaks it into tasks"], [Network, "Delegate", "Assigns agents"], [Zap, "Execute", "Runs tools & workflows"], [Check, "Deliver", "Combines results"]].map(([I, t, d], i) => {
            const Icon = I as typeof Bot;
            return <div key={t as string} className="rounded-xl bg-secondary p-4"><div className="flex items-center gap-2 text-xs text-muted-foreground"><span className="grid size-5 place-items-center rounded-full bg-gradient-primary text-[10px] text-primary-foreground">{i + 1}</span>{t as string}</div><Icon className="mt-3 size-5 text-highlight" /><p className="mt-2 text-sm">{d as string}</p></div>;
          })}
        </Glass>
      </Section>

      <Section eyebrow="Agent Studio & Automation" title="Describe it. NEXORA builds it.">
        <div className="grid gap-4 md:grid-cols-2">
          <Glass className="p-6"><p className="text-xs text-muted-foreground">Agent Studio</p><p className="mt-3 rounded-xl bg-secondary p-4 text-sm">"Create an agent that researches programming topics and turns them into beginner-friendly tutorials."</p><div className="mt-4 space-y-2 text-sm"><div className="flex justify-between"><span className="text-muted-foreground">Name</span>Tutorial Builder</div><div className="flex justify-between"><span className="text-muted-foreground">Tools</span>search_web, generate_content</div><div className="flex justify-between"><span className="text-muted-foreground">Status</span><span className="text-success">Ready to test</span></div></div></Glass>
          <Glass className="p-6"><p className="text-xs text-muted-foreground">Workflow</p><div className="mt-4 space-y-3">{["New form submission", "Research Agent enriches lead", "Writing Agent drafts reply", "Send via Gmail"].map((s, i) => <div key={s} className="flex items-center gap-3 rounded-xl bg-secondary p-3 text-sm"><span className="grid size-6 place-items-center rounded-full bg-accent text-xs">{i + 1}</span>{s}</div>)}</div></Glass>
        </div>
      </Section>

      <Section eyebrow="Integrations" title="Works with the tools you already use">
        <div className="flex flex-wrap gap-3">{["Gmail", "Google Drive", "Slack", "Notion", "GitHub", "Google Sheets", "Webhooks", "Custom APIs"].map((x) => <Pill key={x} className="px-4 py-2 text-sm">{x}</Pill>)}</div>
      </Section>

      <Section id="how" eyebrow="How it works" title="From idea to result in three steps">
        <div className="grid gap-4 md:grid-cols-3">
          {[["Describe", "Tell NEXORA what you want to accomplish."], ["Orchestrate", "Gemini plans the work and picks the right agents."], ["Deliver", "Get finished reports, code, content or automations."]].map(([t, d], i) => <Glass key={t} className="p-6"><span className="text-3xl font-semibold text-highlight">0{i + 1}</span><h3 className="mt-3 font-medium">{t}</h3><p className="mt-1 text-sm text-muted-foreground">{d}</p></Glass>)}
        </div>
      </Section>

      <Section eyebrow="Pricing" title="Start free. Scale when you're ready.">
        <div className="grid gap-4 md:grid-cols-3">
          {plans.map((p) => <Glass key={p.name} className={`p-6 ${p.featured ? "shadow-glow ring-1 ring-primary" : ""}`}><h3 className="font-medium">{p.name}</h3><p className="mt-2 text-3xl font-semibold">{p.price}<span className="text-sm font-normal text-muted-foreground"> {p.period}</span></p></Glass>)}
        </div>
        <Button asChild variant="secondary" className="mt-6"><Link to="/pricing">Compare plans <ArrowRight /></Link></Button>
      </Section>

      <Section id="faq" eyebrow="FAQ" title="Questions, answered">
        <Glass className="px-6">
          <Accordion type="single" collapsible>
            {faqs.map(([q, a]) => <AccordionItem key={q} value={q}><AccordionTrigger>{q}</AccordionTrigger><AccordionContent className="text-muted-foreground">{a}</AccordionContent></AccordionItem>)}
          </Accordion>
        </Glass>
      </Section>
      <SiteFooter />
    </div>
  );
}
