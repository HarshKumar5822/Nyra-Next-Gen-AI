import { createFileRoute, Link } from "@tanstack/react-router";
import PageShell from "@/components/PageShell";

export const Route = createFileRoute("/careers")({
  component: CareersPage,
});

function CareersPage() {
  const jobs = [
    { title: "Senior Distributed Systems Engineer", dept: "Infrastructure", loc: "VPC / Remote" },
    { title: "AI Compiler Engineer (Rust/C++)", dept: "ML Engine", loc: "VPC / San Francisco" },
    { title: "Lead Frontend Engineer (React/TypeScript)", dept: "Product Console", loc: "Remote" },
  ];

  return (
    <PageShell
      title="Work at Nyra"
      subtitle="Build high-performance runtimes for autonomous AI systems."
    >
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="glass rounded-3xl p-6 sm:p-8 space-y-3 font-sans leading-relaxed text-sm text-[color:var(--muted)]">
          <h3 className="text-lg sm:text-xl font-semibold text-[color:var(--arctic)] font-mono">
            Our Culture
          </h3>
          <p>
            We are a small, focused group of engineers who love high-performance code, vectorized
            data execution, and clean API design. We value autonomy, direct communication, and deep
            technical ownership.
          </p>
        </div>

        <div className="glass rounded-3xl p-6 sm:p-8 space-y-4">
          <h3 className="font-mono text-xs uppercase tracking-widest text-[color:var(--muted)] border-b border-white/5 pb-3">
            Open Positions
          </h3>
          <div className="divide-y divide-white/5">
            {jobs.map((job) => (
              <div
                key={job.title}
                className="flex flex-col sm:flex-row justify-between sm:items-center py-4 first:pt-0 last:pb-0 gap-3"
              >
                <div>
                  <h4 className="font-mono text-sm font-semibold text-[color:var(--arctic)]">
                    {job.title}
                  </h4>
                  <p className="text-xs text-[color:var(--muted)] mt-1">
                    {job.dept} · {job.loc}
                  </p>
                </div>
                <Link to="/contact" className="btn btn-ghost text-xs self-start sm:self-auto">
                  Apply Now
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </PageShell>
  );
}
