import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import PageShell from "@/components/PageShell";

export const Route = createFileRoute("/contact")({
  component: ContactPage,
});

function ContactPage() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [useCase, setUseCase] = useState("pipelines");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && message) {
      setSubmitted(true);
    }
  };

  return (
    <PageShell
      title="Talk to Engineering"
      subtitle="Connect directly with our core database and AI agents infrastructure team."
    >
      <div className="glass rounded-3xl p-6 sm:p-10 max-w-xl mx-auto relative overflow-hidden">
        {submitted ? (
          <div className="text-center py-8">
            <div className="h-12 w-12 rounded-full bg-green-500/10 border border-green-500/30 text-green-400 grid place-items-center mx-auto mb-5 text-xl font-bold">
              ✓
            </div>
            <h3 className="text-xl font-semibold">Message Received</h3>
            <p className="mt-2 text-sm text-[color:var(--muted)]">
              An engineer will review your request and get back to you at{" "}
              <span className="text-[color:var(--arctic)] font-mono">{email}</span> within 4 hours.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="email"
                  className="block text-xs font-mono uppercase tracking-widest text-[color:var(--muted)] mb-2"
                >
                  Work Email
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="cto@yourcompany.com"
                  className="w-full px-4 py-3 rounded-xl border border-white/10 bg-white/[0.02] text-sm text-foreground placeholder:text-white/20 focus:outline-none focus:border-[color:var(--forsythia)] transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="useCase"
                  className="block text-xs font-mono uppercase tracking-widest text-[color:var(--muted)] mb-2"
                >
                  Primary Focus
                </label>
                <select
                  id="useCase"
                  value={useCase}
                  onChange={(e) => setUseCase(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-white/10 bg-[#0B1A22] text-sm text-foreground focus:outline-none focus:border-[color:var(--forsythia)] transition-colors"
                >
                  <option value="pipelines">AI Workflow Pipelines</option>
                  <option value="agents">Autonomous Web Agents</option>
                  <option value="analytics">Real-time Vector/SQL Ingestion</option>
                  <option value="infra">Self-Hosted/VPC Deployments</option>
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="message"
                className="block text-xs font-mono uppercase tracking-widest text-[color:var(--muted)] mb-2"
              >
                Describe your project or scale requirements
              </label>
              <textarea
                id="message"
                required
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="What is your current throughput? What tools are your agents interacting with?"
                className="w-full px-4 py-3 rounded-xl border border-white/10 bg-white/[0.02] text-sm text-foreground placeholder:text-white/20 focus:outline-none focus:border-[color:var(--forsythia)] transition-colors resize-none"
              />
            </div>

            <button type="submit" className="btn btn-primary w-full sm:w-auto">
              Submit Inquiry
            </button>
          </form>
        )}
      </div>
    </PageShell>
  );
}
