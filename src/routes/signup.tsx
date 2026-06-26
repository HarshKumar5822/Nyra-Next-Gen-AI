import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import PageShell from "@/components/PageShell";

export const Route = createFileRoute("/signup")({
  component: SignupPage,
});

function SignupPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [teamSize, setTeamSize] = useState("1");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && email && password) {
      setSubmitted(true);
    }
  };

  return (
    <PageShell
      title="Start Building"
      subtitle="Create your free account and deploy autonomous pipelines in minutes."
    >
      <div className="glass rounded-3xl p-6 sm:p-10 max-w-md mx-auto relative overflow-hidden">
        {submitted ? (
          <div className="text-center py-8">
            <div className="h-12 w-12 rounded-full bg-green-500/10 border border-green-500/30 text-green-400 grid place-items-center mx-auto mb-5 text-xl font-bold">
              ✓
            </div>
            <h3 className="text-xl font-semibold">Welcome to Nyra!</h3>
            <p className="mt-2 text-sm text-[color:var(--muted)]">
              An activation email has been sent to{" "}
              <span className="text-[color:var(--arctic)] font-mono">{email}</span>.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="name"
                className="block text-xs font-mono uppercase tracking-widest text-[color:var(--muted)] mb-1.5"
              >
                Full Name
              </label>
              <input
                id="name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ada Lovelace"
                className="w-full px-4 py-2.5 rounded-xl border border-white/10 bg-white/[0.02] text-sm text-foreground placeholder:text-white/20 focus:outline-none focus:border-[color:var(--forsythia)] transition-colors"
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="block text-xs font-mono uppercase tracking-widest text-[color:var(--muted)] mb-1.5"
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
                className="w-full px-4 py-2.5 rounded-xl border border-white/10 bg-white/[0.02] text-sm text-foreground placeholder:text-white/20 focus:outline-none focus:border-[color:var(--forsythia)] transition-colors"
              />
            </div>

            <div>
              <label
                htmlFor="password"
                className="block text-xs font-mono uppercase tracking-widest text-[color:var(--muted)] mb-1.5"
              >
                Password
              </label>
              <input
                id="password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Minimum 8 characters"
                className="w-full px-4 py-2.5 rounded-xl border border-white/10 bg-white/[0.02] text-sm text-foreground placeholder:text-white/20 focus:outline-none focus:border-[color:var(--forsythia)] transition-colors"
              />
            </div>

            <div>
              <label
                htmlFor="team"
                className="block text-xs font-mono uppercase tracking-widest text-[color:var(--muted)] mb-1.5"
              >
                Team Size
              </label>
              <select
                id="team"
                value={teamSize}
                onChange={(e) => setTeamSize(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-white/10 bg-[#0B1A22] text-sm text-foreground focus:outline-none focus:border-[color:var(--forsythia)] transition-colors"
              >
                <option value="1">Just me</option>
                <option value="2-5">2 to 5 people</option>
                <option value="6-20">6 to 20 people</option>
                <option value="21+">More than 20 people</option>
              </select>
            </div>

            <button type="submit" className="btn btn-primary w-full mt-3">
              Create Account
            </button>

            <div className="text-center pt-3 border-t border-white/5">
              <span className="text-xs text-[color:var(--muted)]">
                Already have an account?{" "}
                <Link
                  to="/login"
                  className="text-[color:var(--forsythia)] hover:underline font-medium"
                >
                  Log in
                </Link>
              </span>
            </div>
          </form>
        )}
      </div>
    </PageShell>
  );
}
