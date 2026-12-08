import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Bot,
  Check,
  FileText,
  MessageSquare,
  Network,
  Plug,
  Search,
  Sparkles,
  Workflow,
  Zap,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Glass, Pill } from "@/components/nexora/ui";
import { SiteFooter, SiteNav } from "@/components/nexora/Site";
import { agents, plans } from "@/components/nexora/data";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () =>
    seo(
      "Your AI Workforce. One Workspace.",
      "Create intelligent AI agents, automate complex workflows, and bring every AI capability together in one workspace.",
    ),
  component: Landing,
});

const faqs: [string, string][] = [
  [
    "What is NEXORA AI?",
    "An all-in-one AI workspace where you chat with AI, build specialized agents, automate workflows and coordinate multiple agents together.",
  ],
  [
    "Which AI powers NEXORA?",
    "Google Gemini is the primary intelligence engine behind every agent and the orchestrator.",
  ],
  [
    "Can I build my own agents?",
    "Yes. Describe the agent in plain language in Agent Studio and NEXORA turns it into a ready-to-test configuration.",
  ],
  [
    "Is there a free plan?",
    "Yes. The Free plan includes daily messages, a few custom agents and basic tools.",
  ],
];

const features = [
  {
    icon: MessageSquare,
    title: "Universal workspace",
    text: "Describe any goal in plain language and work with AI in one place.",
  },
  {
    icon: Bot,
    title: "Agent Studio",
    text: "Build specialized AI agents for the work you do every day.",
  },
  {
    icon: Workflow,
    title: "Automation",
    text: "Turn repeat tasks into workflows that keep moving.",
  },
  {
    icon: Plug,
    title: "Integrations",
    text: "Bring the tools and services you already use together.",
  },
];

const steps = [
  { title: "Describe", text: "Tell NEXORA what you want to accomplish." },
  { title: "Orchestrate", text: "Gemini plans the work and picks the right agents." },
  { title: "Deliver", text: "Get finished reports, code, content or automations." },
];

function Landing() {
  const freePlan = plans.find((plan) => plan.name === "Free");

  return (
    <div className="landing-page">
      <SiteNav />
      <main>
        <section className="hero-section">
          <div className="planet-scene" aria-hidden="true">
            <div className="starwash" />
            <div className="orbit orbit-back" />
            <div className="planet">
              <div className="planet-craters" />
            </div>
            <div className="orbit orbit-front" />
            <div className="orbit-grain" />
          </div>
          <div className="hero-copy">
            <div className="eyebrow">
              <span className="status-dot" /> YOUR DAY, IN A NEW ORBIT
            </div>
            <h1>
              NEXORA
              <br />
              <span>AI.</span>
            </h1>
            <p className="hero-tagline">One AI. Infinite possibilities.</p>
            <p className="hero-lede">
              Chat, create specialized agents, and automate the work ahead—all from one calm,
              connected workspace.
            </p>
            <div className="hero-actions">
              <Button asChild size="lg" className="bg-gradient-primary shadow-glow">
                <Link to="/app/workspace">
                  Try 10 free messages <ArrowRight />
                </Link>
              </Button>
              <a href="#features" className="text-link">
                Explore features <ArrowDown size={15} />
              </a>
            </div>
            <div className="hero-note">
              <Sparkles size={15} /> 10 free AI replies in the preview. Sign in to continue.
            </div>
          </div>
          <div className="hero-caption">
            <span>01 / MEET NEXORA AI</span>
            <span>YOUR IDEAS, IN A NEW ORBIT</span>
          </div>
        </section>

        <div className="ticker" aria-label="NEXORA AI values">
          <span>THOUGHTFUL BY DESIGN</span>
          <i />
          <span>BUILT FOR COMPLEX WORK</span>
          <i />
          <span>MADE TO MOVE WITH YOU</span>
        </div>

        <section className="free-preview-section" aria-label="Workspace preview">
          <div className="preview-copy">
              <span className="section-kicker">YOUR FIRST 10 REPLIES ARE FREE</span>
            <h2>
              Bring your ideas.
              <br />
              <em>Find your flow.</em>
            </h2>
            <p>
              Start chatting in the workspace without an account. After 10 successful AI replies,
              we’ll ask you to sign in to continue.
            </p>
            <Button asChild className="bg-gradient-primary shadow-glow">
              <Link to="/app/workspace">
                Start free preview <ArrowRight size={15} />
              </Link>
            </Button>
            <small>Sign in after your preview to save conversations and keep going.</small>
          </div>
          <div className="preview-window">
            <div className="preview-window-top">
              <span>
                <i /> NEXORA AI
              </span>
                <b>10 FREE MESSAGES</b>
            </div>
            <div className="preview-window-content">
              <div className="preview-orbit-mark">
                <Sparkles size={20} />
              </div>
              <span className="section-kicker">A FRESH PAGE, A LITTLE POSSIBILITY</span>
              <h3>
                Your next thought
                <br />
                <em>starts here.</em>
              </h3>
              <p>Choose an agent, bring a question, and take the next step.</p>
              <div className="preview-agent-row">
                <span>
                  <Search size={14} /> Research
                </span>
                <span>
                  <FileText size={14} /> Writing
                </span>
                <span>
                  <BarChart3 size={14} /> Data
                </span>
              </div>
            </div>
            <div className="preview-input">
              <span>Ask NEXORA AI anything…</span>
              <span>
                <ArrowRight size={14} />
              </span>
            </div>
          </div>
        </section>

        <section className="section-wrap features-section" id="features">
          <div className="section-heading">
            <div>
              <span className="section-kicker">A SPACE FOR EVERY KIND OF THINKING</span>
              <h2>
                From “where do I start?”
                <br />
                <em>to “that’s just right.”</em>
              </h2>
            </div>
            <p>
              One flexible AI workspace, ready to meet the task in front of you. Start with a
              question and find your way forward.
            </p>
          </div>
          <div className="feature-grid">
            {features.map(({ icon: Icon, title, text }, index) => (
              <Link to="/app/workspace" className="feature-card" key={title}>
                <div className="feature-top">
                  <span className="feature-icon">
                    <Icon size={19} />
                  </span>
                  <span className="feature-index">0{index + 1}</span>
                </div>
                <h3>{title}</h3>
                <p>{text}</p>
                <span className="feature-arrow">
                  <ArrowUpRight size={17} />
                </span>
              </Link>
            ))}
          </div>
        </section>

        <section className="agents-section section-wrap">
          <div className="section-heading">
            <div>
              <span className="section-kicker">SPECIALIZED AI, WORKING TOGETHER</span>
              <h2>
                Meet your team
                <br />
                <em>of AI agents.</em>
              </h2>
            </div>
            <p>
              Give every kind of work the right expertise, then bring agents together to tackle
              bigger goals.
            </p>
          </div>
          <div className="agent-grid">
            {agents.slice(0, 6).map((agent, index) => (
              <Link to="/app/agents" className="agent-card" key={agent.id}>
                <span className="feature-icon">
                  <agent.icon size={18} />
                </span>
                <span className="feature-index">0{index + 1}</span>
                <h3>{agent.name}</h3>
                <p>{agent.description}</p>
              </Link>
            ))}
          </div>
          <Link to="/app/agents" className="section-link">
            Explore all agents <ArrowRight size={15} />
          </Link>
        </section>

        <section className="how-section" id="how-it-works">
          <div className="section-wrap how-inner">
            <div>
              <span className="section-kicker">A SIMPLE WAY TO BEGIN</span>
              <h2>
                Less setup.
                <br />
                <em>More momentum.</em>
              </h2>
              <p>
                Bring a question, a project, or a process you want to improve. NEXORA gives it a
                place to go.
              </p>
              <Button asChild variant="secondary">
                <Link to="/app/workspace">
                  Open your workspace <ArrowRight size={15} />
                </Link>
              </Button>
            </div>
            <div className="steps-list">
              {steps.map((step, index) => (
                <div className="step-row" key={step.title}>
                  <span>0{index + 1}</span>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                  </div>
                  {index === 0 ? (
                    <Sparkles size={17} />
                  ) : index === 1 ? (
                    <Network size={17} />
                  ) : (
                    <Check size={17} />
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="pricing-preview section-wrap" id="about">
          <div className="pricing-copy">
            <span className="section-kicker">ROOM TO GROW</span>
            <h2>
              Good ideas deserve
              <br />
              <em>good tools.</em>
            </h2>
            <p>Start with the essentials. Find the right plan as your work takes shape.</p>
            <Link to="/pricing" className="text-link">
              See plans <ArrowRight size={15} />
            </Link>
          </div>
          <div className="mini-plan">
            <div className="mini-plan-top">
              <span>THE STARTING POINT</span>
              <span className="mini-tag">FREE</span>
            </div>
            {freePlan && (
              <>
                <h3>{freePlan.name}</h3>
                <p>Everyday AI help, right when you need it.</p>
                <div className="mini-plan-bottom">
                  <span>
                    <b>{freePlan.price}</b> / {freePlan.period}
                  </span>
                  <Link to="/pricing" aria-label="Explore plans">
                    <ArrowUpRight size={18} />
                  </Link>
                </div>
              </>
            )}
          </div>
        </section>

        <section className="faq-section section-wrap" id="faq">
          <div className="section-heading">
            <div>
              <span className="section-kicker">GOOD QUESTIONS</span>
              <h2>
                Questions,
                <br />
                <em>answered.</em>
              </h2>
            </div>
          </div>
          <Glass className="faq-card">
            <Accordion type="single" collapsible>
              {faqs.map(([question, answer]) => (
                <AccordionItem key={question} value={question}>
                  <AccordionTrigger>{question}</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">{answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Glass>
        </section>

        <section className="closing-cta">
          <div className="closing-glow" />
          <span className="section-kicker">YOUR NEXT THING STARTS HERE</span>
          <h2>
            A little help can
            <br />
            go a long way.
          </h2>
          <Button asChild size="lg" className="bg-gradient-primary shadow-glow">
            <Link to="/auth">
              Step inside <ArrowRight />
            </Link>
          </Button>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
