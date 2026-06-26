import { createFileRoute } from "@tanstack/react-router";
import PageShell from "@/components/PageShell";

export const Route = createFileRoute("/status")({
  component: StatusPage,
});

function StatusPage() {
  const components = [
    { name: "API Gateway", status: "Operational", uptime: "99.99%" },
    { name: "Autonomous Agent Execution Node", status: "Operational", uptime: "99.98%" },
    { name: "Vector Schema Normalizer", status: "Operational", uptime: "100.00%" },
    { name: "Vector Indexing Engine", status: "Operational", uptime: "99.97%" },
    { name: "SDK / Documentation Site", status: "Operational", uptime: "100.00%" },
  ];

  return (
    <PageShell
      title="System Status"
      subtitle="Live health metrics across all Nyra ingestion runtimes."
    >
      <div className="max-w-2xl mx-auto space-y-6">
        {/* Main Status */}
        <div className="glass rounded-3xl p-6 flex items-center justify-between gap-4 border-emerald-500/20 bg-emerald-500/[0.02]">
          <div>
            <h3 className="text-lg font-semibold font-mono text-[color:var(--arctic)]">
              All Systems Operational
            </h3>
            <p className="text-xs text-[color:var(--muted)] mt-1">
              Uptime is monitored from 12 global regions.
            </p>
          </div>
          <span className="h-3.5 w-3.5 rounded-full bg-emerald-500 shadow-[0_0_12px_rgba(16,185,129,0.6)] animate-pulse" />
        </div>

        {/* Breakdown */}
        <div className="glass rounded-3xl p-6 sm:p-8 space-y-4">
          <h4 className="font-mono text-xs uppercase tracking-widest text-[color:var(--muted)] border-b border-white/5 pb-3">
            Service Availability
          </h4>
          <div className="divide-y divide-white/5">
            {components.map((c) => (
              <div
                key={c.name}
                className="flex justify-between items-center py-3.5 first:pt-0 last:pb-0 text-sm"
              >
                <span className="font-medium text-[color:var(--arctic)]">{c.name}</span>
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs text-[color:var(--muted)]">{c.uptime}</span>
                  <span className="text-xs text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                    {c.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </PageShell>
  );
}
