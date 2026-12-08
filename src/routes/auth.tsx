import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowLeft, LoaderCircle } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Glass, Logo } from "@/components/nexora/ui";
import { useAuth } from "@/lib/auth";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/auth")({
  head: () => seo("Sign in", "Sign in or create your NEXORA AI account."),
  component: Auth,
});

type Mode = "signin" | "signup" | "forgot";

function Auth() {
  const [mode, setMode] = useState<Mode>("signin");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [infoMsg, setInfoMsg] = useState<string | null>(null);

  const { user, loading, configured, signIn, signUp, resetPassword } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && user) {
      void navigate({ to: "/app", replace: true });
    }
  }, [loading, user, navigate]);

  const switchMode = (next: Mode) => {
    setMode(next);
    setErrorMsg(null);
    setInfoMsg(null);
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setErrorMsg(null);
    setInfoMsg(null);

    const trimmedEmail = email.trim();
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMsg("Please enter a valid email address.");
      return;
    }

    if (mode === "forgot") {
      setSubmitting(true);
      const res = await resetPassword(trimmedEmail);
      setSubmitting(false);
      if (res.error) {
        setErrorMsg(res.error);
        return;
      }
      toast.success("Password reset email sent.");
      setInfoMsg("Check your inbox for the password reset link.");
      setMode("signin");
      return;
    }

    if (password.length < 8) {
      setErrorMsg("Password must be at least 8 characters long.");
      return;
    }

    if (mode === "signup") {
      if (fullName.trim().length < 2) {
        setErrorMsg("Please enter your full name.");
        return;
      }
      setSubmitting(true);
      const res = await signUp({ fullName, email: trimmedEmail, password });
      setSubmitting(false);
      if (res.error) {
        setErrorMsg(res.error);
        return;
      }
      if (res.needsEmailConfirmation) {
        toast.success("Account created! Please check your email to confirm.");
        setInfoMsg("We sent a confirmation link to your email. Confirm it, then sign in.");
        setMode("signin");
        return;
      }
      toast.success("Welcome to NEXORA AI! Your 7-day free trial is active.");
      void navigate({ to: "/app", replace: true });
      return;
    }

    setSubmitting(true);
    const res = await signIn({ email: trimmedEmail, password });
    setSubmitting(false);
    if (res.error) {
      setErrorMsg(res.error);
      return;
    }
    toast.success("Signed in successfully.");
    void navigate({ to: "/app", replace: true });
  };

  const title =
    mode === "signin"
      ? "Welcome back"
      : mode === "signup"
        ? "Create your account"
        : "Reset your password";

  return (
    <main className="auth-page">
      <aside className="auth-side">
        <Link to="/" className="back-home">
          <ArrowLeft size={15} /> Back to home
        </Link>
        <div className="auth-celestial" aria-hidden="true">
          <div className="auth-planet" />
          <div className="auth-orbit" />
        </div>
        <div className="auth-quote">
          <span className="section-kicker">A CALMER WAY TO GET THINGS DONE</span>
          <h2>
            Everyday help,
            <br />
            <em>in your own orbit.</em>
          </h2>
        </div>
      </aside>
      <section className="auth-form-side" aria-label="Account access">
        <Glass className="auth-card w-full max-w-sm p-8 shadow-glow">
          <Link to="/">
            <Logo />
          </Link>
          <h1 className="mt-8 text-2xl font-semibold">{title}</h1>
          <p className="mt-1 text-sm text-muted-foreground">Your AI Workforce. One Workspace.</p>

          {!configured && (
            <div className="mt-4 rounded-lg border border-amber-500/30 bg-amber-500/10 p-3 text-xs text-amber-200">
              Supabase environment variables are missing. Set{" "}
              <code className="font-mono">VITE_SUPABASE_URL</code> and{" "}
              <code className="font-mono">VITE_SUPABASE_ANON_KEY</code> in{" "}
              <code className="font-mono">.env</code>.
            </div>
          )}

          {errorMsg && (
            <div
              role="alert"
              className="mt-4 rounded-lg border border-destructive/40 bg-destructive/10 p-3 text-xs text-destructive"
            >
              {errorMsg}
            </div>
          )}

          {infoMsg && (
            <div className="mt-4 rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-3 text-xs text-emerald-200">
              {infoMsg}
            </div>
          )}

          <form onSubmit={(e) => void submit(e)} className="mt-6 space-y-4">
            {mode === "signup" && (
              <div className="space-y-1.5">
                <Label htmlFor="name">Full name</Label>
                <Input
                  id="name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Chetan Sharma"
                  disabled={submitting}
                  required
                />
              </div>
            )}
            <div className="space-y-1.5">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                disabled={submitting}
                required
              />
            </div>
            {mode !== "forgot" && (
              <div className="space-y-1.5">
                <div className="flex justify-between">
                  <Label htmlFor="password">Password</Label>
                  {mode === "signin" && (
                    <button
                      type="button"
                      onClick={() => switchMode("forgot")}
                      className="text-xs text-highlight"
                    >
                      Forgot password?
                    </button>
                  )}
                </div>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={submitting}
                  required
                  minLength={8}
                />
              </div>
            )}
            <Button
              type="submit"
              disabled={submitting || !configured}
              className="w-full bg-gradient-primary shadow-glow"
            >
              {submitting && <LoaderCircle className="mr-2 size-4 animate-spin" />}
              {mode === "signin"
                ? "Sign in"
                : mode === "signup"
                  ? "Create account"
                  : "Send reset link"}
            </Button>
          </form>
          <p className="mt-6 text-center text-sm text-muted-foreground">
            {mode === "signup"
              ? "Already have an account? "
              : mode === "signin"
                ? "New to NEXORA? "
                : "Remembered it? "}
            <button
              type="button"
              onClick={() =>
                switchMode(mode === "signup" ? "signin" : mode === "signin" ? "signup" : "signin")
              }
              className="text-highlight"
            >
              {mode === "signin" ? "Create an account" : "Sign in"}
            </button>
          </p>
        </Glass>
      </section>
    </main>
  );
}
