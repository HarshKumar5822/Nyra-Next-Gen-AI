import { createFileRoute } from "@tanstack/react-router";
import PageShell from "@/components/PageShell";

export const Route = createFileRoute("/terms")({
  component: TermsPage,
});

function TermsPage() {
  return (
    <PageShell
      title="Terms of Service"
      subtitle="Please read these terms carefully before using the Nyra platform."
    >
      <div className="glass rounded-3xl p-6 sm:p-10 space-y-6 max-w-3xl mx-auto font-sans leading-relaxed text-sm text-[color:var(--muted)]">
        <p className="text-xs font-mono">Last Updated: June 26, 2026</p>

        <h3 className="text-xl font-semibold text-[color:var(--arctic)] font-mono">
          1. Agreement to Terms
        </h3>
        <p>
          By accessing or using our developer tools, SDKs, or hosting platform, you agree to comply
          with and be bound by these Terms of Service.
        </p>

        <h3 className="text-xl font-semibold text-[color:var(--arctic)] font-mono">
          2. Usage Rules & Limits
        </h3>
        <p>
          You are responsible for all data pipelines and autonomous agents deployed under your
          account. Any abuse of system resources, network scans, or attempts to circumvent pipeline
          rate-limits will result in immediate API key revocation.
        </p>

        <h3 className="text-xl font-semibold text-[color:var(--arctic)] font-mono">
          3. Data Integrity & Safety
        </h3>
        <p>
          While Nyra's autonomous agents include schema self-healing guardrails, you maintain
          ultimate ownership and liability for data storage schema conversions and pipeline
          destinations.
        </p>

        <h3 className="text-xl font-semibold text-[color:var(--arctic)] font-mono">
          4. Fees and Payment
        </h3>
        <p>
          Fees are billed monthly or annually according to your selected plan. Late payments may
          cause automated workload suspension.
        </p>
      </div>
    </PageShell>
  );
}
