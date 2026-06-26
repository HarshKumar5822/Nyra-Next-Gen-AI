import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import PageShell from "@/components/PageShell";

export const Route = createFileRoute("/login")({
  component: LoginPage,
});

function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && password) {
      setSubmitted(true);
    }
  };

  return (
    <PageShell title="Welcome Back" subtitle="Log in to access your AI reasoning control plane.">
      <div className="glass rounded-3xl p-6 sm:p-10 max-w-md mx-auto relative overflow-hidden">
        {submitted ? (
          <div className="text-center py-8">
            <div className="h-12 w-12 rounded-full bg-green-500/10 border border-green-500/30 text-green-400 grid place-items-center mx-auto mb-5 text-xl font-bold">
              ✓
            </div>
            <h3 className="text-xl font-semibold">Success!</h3>
            <p className="mt-2 text-sm text-[color:var(--muted)]">
              Redirecting you to the console...
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label
                htmlFor="email"
                className="block text-xs font-mono uppercase tracking-widest text-[color:var(--muted)] mb-2"
              >
                Email Address
              </label>
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="developer@nyra.ai"
                className="w-full px-4 py-3 rounded-xl border border-white/10 bg-white/[0.02] text-sm text-foreground placeholder:text-white/20 focus:outline-none focus:border-[color:var(--forsythia)] transition-colors"
              />
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <label
                  htmlFor="password"
                  className="block text-xs font-mono uppercase tracking-widest text-[color:var(--muted)]"
                >
                  Password
                </label>
                <a href="#forgot" className="text-xs text-[color:var(--forsythia)] hover:underline">
                  Forgot?
                </a>
              </div>
              <input
                id="password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full px-4 py-3 rounded-xl border border-white/10 bg-white/[0.02] text-sm text-foreground placeholder:text-white/20 focus:outline-none focus:border-[color:var(--forsythia)] transition-colors"
              />
            </div>

            <button type="submit" className="btn btn-primary w-full mt-2">
              Sign In
            </button>

            <div className="text-center pt-4 border-t border-white/5">
              <span className="text-xs text-[color:var(--muted)]">
                Don't have an account?{" "}
                <Link
                  to="/signup"
                  className="text-[color:var(--forsythia)] hover:underline font-medium"
                >
                  Create one
                </Link>
              </span>
            </div>
          </form>
        )}
      </div>
    </PageShell>
  );
}
