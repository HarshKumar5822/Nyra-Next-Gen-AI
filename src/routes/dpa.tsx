import { createFileRoute } from "@tanstack/react-router";
import PageShell from "@/components/PageShell";

export const Route = createFileRoute("/dpa")({
  component: DPAPage,
});

function DPAPage() {
  return (
    <PageShell
      title="Data Processing Addendum"
      subtitle="Regulatory compliance schemas for automated cross-border processing."
    >
      <div className="glass rounded-3xl p-6 sm:p-10 space-y-6 max-w-3xl mx-auto font-sans leading-relaxed text-sm text-[color:var(--muted)]">
        <p className="text-xs font-mono">Effective Date: June 26, 2026</p>

        <h3 className="text-xl font-semibold text-[color:var(--arctic)] font-mono">
          1. Purpose and Scope
        </h3>
        <p>
          This Data Processing Addendum (DPA) supplements our Terms of Service when processing
          customer personal data governed by the General Data Protection Regulation (GDPR) or
          similar privacy frameworks.
        </p>

        <h3 className="text-xl font-semibold text-[color:var(--arctic)] font-mono">
          2. Processing Instructions
        </h3>
        <p>
          Nyra acts as the data processor, executing data streams, analytics conversions, and schema
          updates solely on behalf of the customer (the data controller) under strict, automated
          instruction matrices.
        </p>

        <h3 className="text-xl font-semibold text-[color:var(--arctic)] font-mono">
          3. Sub-Processors
        </h3>
        <p>
          We maintain an up-to-date registry of infrastructural sub-processors (such as cloud
          hosting and CDN partners). Customers receive proactive notifications of any planned
          sub-processor updates 30 days in advance.
        </p>
      </div>
    </PageShell>
  );
}
