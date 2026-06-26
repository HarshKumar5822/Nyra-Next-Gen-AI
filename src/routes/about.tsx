import { createFileRoute, Link } from "@tanstack/react-router";
import PageShell from "@/components/PageShell";

export const Route = createFileRoute("/about")({
  component: AboutPage,
});

function AboutPage() {
  return (
    <PageShell
      title="About Nyra"
      subtitle="Building the reasoning-aware foundation for next-generation data systems."
    >
      <div className="glass rounded-3xl p-6 sm:p-10 space-y-6 max-w-3xl mx-auto font-sans leading-relaxed text-sm text-[color:var(--muted)]">
        <h3 className="text-xl font-semibold text-[color:var(--arctic)] font-mono">Our Mission</h3>
        <p>
          Nyra was founded by a team of systems developers and machine learning researchers with a
          single vision: to make autonomous data processing safe, reliable, and instantaneous.
        </p>
        <p>
          Traditional pipelines are rigid, fragile, and lack semantic understanding. Nyra introduces
          a reasoning-aware control plane that dynamically manages data flows, monitors database
          schema changes, and resolves stream exceptions autonomously without engineering
          intervention.
        </p>
        <h3 className="text-xl font-semibold text-[color:var(--arctic)] font-mono mt-8">
          Engineering Principles
        </h3>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <strong>Reliability First:</strong> Autonomous agents must operate within deterministic
            boundaries and strict VPC network constraints.
          </li>
          <li>
            <strong>Developer Centric:</strong> We build tools that developers love. Simple SDKs,
            clear specifications, and high-performance vectorized runtimes.
          </li>
          <li>
            <strong>Efficiency:</strong> Minimize latency and CPU overhead so pipelines process
            millions of events in milliseconds.
          </li>
        </ul>
        <div className="pt-6 border-t border-white/5 flex gap-4">
          <Link to="/signup" className="btn btn-primary text-xs">
            Join the team
          </Link>
          <Link to="/contact" className="btn btn-ghost text-xs">
            Talk to us
          </Link>
        </div>
      </div>
    </PageShell>
  );
}
