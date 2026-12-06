import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Logo } from "./ui";

export function SiteNav() {
  return (
    <header className="sticky top-0 z-30 border-b border-border bg-sidebar backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <Link to="/"><Logo /></Link>
        <nav className="hidden gap-7 text-sm text-muted-foreground md:flex">
          <a href="#features" className="hover:text-foreground">Features</a>
          <a href="#how" className="hover:text-foreground">How it works</a>
          <Link to="/pricing" className="hover:text-foreground">Pricing</Link>
          <a href="#faq" className="hover:text-foreground">FAQ</a>
        </nav>
        <div className="flex gap-2">
          <Button asChild variant="ghost" size="sm"><Link to="/auth">Sign in</Link></Button>
          <Button asChild size="sm" className="bg-gradient-primary shadow-glow"><Link to="/auth">Get Started</Link></Button>
        </div>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-10 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <div><Logo className="text-foreground" /><p className="mt-2">Your AI Workforce. One Workspace.</p></div>
        <div className="flex gap-6"><Link to="/pricing">Pricing</Link><Link to="/auth">Sign in</Link><Link to="/app">Dashboard</Link></div>
        <p>© 2026 NEXORA AI</p>
      </div>
    </footer>
  );
}

