import { createFileRoute } from "@tanstack/react-router";
import PageShell from "@/components/PageShell";

export const Route = createFileRoute("/changelog")({
  component: ChangelogPage,
});

function ChangelogPage() {
  const updates = [
    {
      date: "June 24, 2026",
      version: "v2.4.0",
      title: "Autonomous agents preview is live",
      desc: "Deploy goal-driven AI agents with long-horizon context memory and secure VPC integrations. Added 14 native database operators.",
    },
    {
      date: "May 12, 2026",
      version: "v2.3.2",
      title: "Vector DB native integration",
      desc: "Direct ingestion triggers for pgvector, Pinecone, and Qdrant. Vector indexing pipeline latency reduced to under 12ms.",
    },
    {
      date: "April 02, 2026",
      version: "v2.2.0",
      title: "Self-healing schema transitions",
      desc: "Workflows can now automatically resolve SQL schema changes and update database tables dynamically.",
    },
  ];

  return (
    <PageShell
      title="Changelog"
      subtitle="Keep track of recent updates, runtime fixes, and SDK releases."
    >
      <div className="max-w-3xl mx-auto space-y-6">
        {updates.map((up) => (
          <article
            key={up.version}
            className="glass rounded-3xl p-6 sm:p-8 space-y-3 relative overflow-hidden"
          >
            <div className="flex flex-wrap items-center gap-2.5 justify-between">
              <span className="font-mono text-xs text-[color:var(--muted)]">{up.date}</span>
              <span className="chip">
                <span className="dot" /> {up.version}
              </span>
            </div>
            <h3 className="text-lg sm:text-xl font-semibold text-[color:var(--arctic)] font-mono">
              {up.title}
            </h3>
            <p className="text-sm text-[color:var(--muted)] leading-relaxed">{up.desc}</p>
          </article>
        ))}
      </div>
    </PageShell>
  );
}
