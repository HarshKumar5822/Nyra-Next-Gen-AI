import { createFileRoute } from "@tanstack/react-router";
import PageShell from "@/components/PageShell";

export const Route = createFileRoute("/privacy")({
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <PageShell
      title="Privacy Policy"
      subtitle="How we handle your account details and data privacy boundaries."
    >
      <div className="glass rounded-3xl p-6 sm:p-10 space-y-6 max-w-3xl mx-auto font-sans leading-relaxed text-sm text-[color:var(--muted)]">
        <p className="text-xs font-mono">Last Updated: June 26, 2026</p>

        <h3 className="text-xl font-semibold text-[color:var(--arctic)] font-mono">
          1. Information We Collect
        </h3>
        <p>
          We collect account registration info (name, email) and system metrics (workflow
          throughput, API calls, latency logs) to maintain infrastructure health.
        </p>

        <h3 className="text-xl font-semibold text-[color:var(--arctic)] font-mono">
          2. Zero-Access Ingestion
        </h3>
        <p>
          For self-hosted or VPC deployments, pipeline payloads are processed in-memory inside your
          own private subnet. Nyra servers do not store or access payload content, ensuring 100%
          compliance with local data residency laws.
        </p>

        <h3 className="text-xl font-semibold text-[color:var(--arctic)] font-mono">
          3. Analytics & Cookies
        </h3>
        <p>
          We use functional cookies to store session states for developer consoles. No third-party
          ad retargeting trackers are integrated.
        </p>
      </div>
    </PageShell>
  );
}
