import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Logo } from "./ui";

export function SiteNav() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="nav-shell">
        <Link to="/">
          <Logo />
        </Link>
        <button
          type="button"
          className="mobile-menu"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={19} /> : <Menu size={19} />}
        </button>
        <nav className={menuOpen ? "nav-links nav-open" : "nav-links"} aria-label="Main navigation">
          <a href="/#features" onClick={() => setMenuOpen(false)}>
            Features
          </a>
          <a href="/#how-it-works" onClick={() => setMenuOpen(false)}>
            How it works
          </a>
          <Link to="/pricing" onClick={() => setMenuOpen(false)}>
            Pricing
          </Link>
          <a href="/#faq" onClick={() => setMenuOpen(false)}>
            FAQ
          </a>
        </nav>
        <div className="nav-actions">
          <Link to="/auth" className="nav-login">
            Sign in
          </Link>
          <Button asChild size="sm" className="bg-gradient-primary shadow-glow nav-cta">
            <Link to="/auth">
              Get started <ArrowUpRight size={15} />
            </Link>
          </Button>
        </div>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div>
          <Logo />
          <p>Make room for your next thought.</p>
        </div>
        <div className="footer-links">
          <Link to="/pricing">Plans</Link>
          <a href="/#features">Features</a>
          <Link to="/auth">Sign in</Link>
          <Link to="/app">Workspace</Link>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2026 NEXORA AI</span>
        <span>MADE FOR THE MANY THINGS YOU DO</span>
      </div>
    </footer>
  );
}
