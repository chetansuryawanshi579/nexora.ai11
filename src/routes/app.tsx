import { createFileRoute, Link, Outlet, useNavigate, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  LayoutGrid,
  MessageSquare,
  Bot,
  Wand2,
  Boxes,
  Workflow,
  Plug,
  FolderKanban,
  History,
  Tag,
  Settings,
  Crown,
  Plus,
  Menu,
  X,
  CreditCard,
  UserRound,
  LogOut,
  LoaderCircle,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/nexora/ui";
import { useAuth } from "@/lib/auth";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/app")({ component: AppLayout });

const nav = [
  { to: "/app", label: "Overview", icon: LayoutGrid },
  { to: "/app/workspace", label: "AI Workspace", icon: MessageSquare },
  { to: "/app/agents", label: "My Agents", icon: Bot },
  { to: "/app/studio", label: "Agent Studio", icon: Wand2 },
  { to: "/app/tools", label: "AI Tools", icon: Boxes },
  { to: "/app/workflows", label: "Workflows", icon: Workflow },
  { to: "/app/integrations", label: "Integrations", icon: Plug },
  { to: "/app/projects", label: "Projects", icon: FolderKanban },
  { to: "/app/history", label: "History", icon: History },
] as const;
const account = [
  { to: "/pricing", label: "Pricing", icon: Tag },
  { to: "/app/billing", label: "Billing", icon: CreditCard },
  { to: "/app/profile", label: "Profile", icon: UserRound },
  { to: "/app/settings", label: "Settings", icon: Settings },
] as const;

function NavItem({
  to,
  label,
  icon: Icon,
  onClick,
}: {
  to: string;
  label: string;
  icon: typeof Bot;
  onClick: () => void;
}) {
  return (
    <Link
      to={to}
      onClick={onClick}
      activeOptions={{ exact: true }}
      className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-sidebar-foreground/75 hover:bg-sidebar-accent hover:text-sidebar-foreground"
      activeProps={{ className: "bg-sidebar-accent !text-sidebar-foreground" }}
    >
      <Icon className="size-4" />
      {label}
    </Link>
  );
}

function AppLayout() {
  const [open, setOpen] = useState(false);
  const { user, loading, configured, signOut } = useAuth();
  const navigate = useNavigate();
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const isAppRoute = pathname === "/app" || pathname.startsWith("/app/");
  const close = () => setOpen(false);

  useEffect(() => {
    if (!loading && configured && !user && isAppRoute && pathname !== "/app/workspace") {
      void navigate({ to: "/auth", replace: true });
    }
  }, [loading, configured, user, isAppRoute, pathname, navigate]);

  const handleSignOut = async () => {
    await signOut();
    toast.success("Signed out");
    void navigate({ to: "/auth", replace: true });
  };

  if (loading) {
    return (
      <div className="grid min-h-screen place-items-center">
        <div className="glass flex items-center gap-3 rounded-2xl px-6 py-4 text-sm text-muted-foreground">
          <LoaderCircle className="size-4 animate-spin text-highlight" />
          Restoring your NEXORA session...
        </div>
      </div>
    );
  }

  if (configured && !user) {
    if (pathname === "/app/workspace") {
      return <Outlet />;
    }
    return null;
  }

  return (
    <div className="flex min-h-screen gap-3 p-3">
      <aside
        className={cn(
          "glass fixed inset-y-3 left-3 z-40 flex w-64 flex-col rounded-2xl bg-sidebar p-4 transition-transform lg:sticky lg:top-3 lg:h-[calc(100vh-1.5rem)] lg:translate-x-0",
          open ? "translate-x-0" : "-translate-x-[120%]",
        )}
      >
        <div className="mb-5 flex items-center justify-between">
          <Link to="/">
            <Logo />
          </Link>
          <button aria-label="Close menu" onClick={close} className="lg:hidden">
            <X className="size-4" />
          </button>
        </div>
        <Button asChild variant="secondary" className="justify-start">
          <Link to="/app/workspace" onClick={close}>
            <Plus />
            New Chat
          </Link>
        </Button>
        <nav className="mt-5 flex-1 space-y-0.5 overflow-y-auto">
          <p className="px-3 pb-1 text-xs text-muted-foreground">Workspace</p>
          {nav.map((n) => (
            <NavItem key={n.to} {...n} onClick={close} />
          ))}
          <div className="my-3 h-px bg-sidebar-border" />
          <p className="px-3 pb-1 text-xs text-muted-foreground">Account</p>
          {account.map((n) => (
            <NavItem key={n.to} {...n} onClick={close} />
          ))}
          {user && (
            <button
              type="button"
              onClick={() => void handleSignOut()}
              className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-sidebar-foreground/75 hover:bg-sidebar-accent hover:text-sidebar-foreground"
            >
              <LogOut className="size-4" />
              Sign out
            </button>
          )}
        </nav>
        <div className="mt-4 rounded-xl bg-sidebar-accent p-4 text-center">
          <Crown className="mx-auto size-4 text-highlight" />
          <p className="mt-2 text-sm font-medium">Upgrade to premium</p>
          <p className="mt-1 text-xs text-muted-foreground">
            Unlimited agents, workflows and multi-agent runs.
          </p>
          <Button asChild size="sm" className="mt-3 w-full bg-gradient-primary">
            <Link to="/pricing">Upgrade</Link>
          </Button>
        </div>
      </aside>
      <main className="glass min-w-0 flex-1 rounded-2xl p-5 sm:p-8">
        <button aria-label="Open menu" onClick={() => setOpen(true)} className="mb-4 lg:hidden">
          <Menu className="size-5" />
        </button>
        {!configured && (
          <div className="mb-6 rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-xs text-amber-200">
            Supabase is not configured yet. Add <code className="font-mono">VITE_SUPABASE_URL</code>{" "}
            and <code className="font-mono">VITE_SUPABASE_ANON_KEY</code> to{" "}
            <code className="font-mono">.env</code> to enable authentication and persistence.
          </div>
        )}
        <Outlet />
      </main>
    </div>
  );
}
