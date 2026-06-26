import { createFileRoute } from "@tanstack/react-router";
import PageShell from "@/components/PageShell";

export const Route = createFileRoute("/security")({
  component: SecurityPage,
});

function SecurityPage() {
  return (
    <PageShell
      title="Security & Compliance"
      subtitle="Platform isolation policies, corporate encryption, and trust audits."
    >
      <div className="glass rounded-3xl p-6 sm:p-10 space-y-6 max-w-3xl mx-auto font-sans leading-relaxed text-sm text-[color:var(--muted)]">
        <h3 className="text-xl font-semibold text-[color:var(--arctic)] font-mono">
          VPC & Subnet Isolation
        </h3>
        <p>
          Nyra processes your data inside dedicated virtual subnets. When self-hosted, our control
          plane establishes zero-trust network peering with your infrastructure (via AWS VPC Peering
          or GCP VPC Network Peering) so that no traffic traverses the public internet.
        </p>

        <h3 className="text-xl font-semibold text-[color:var(--arctic)] font-mono">
          Encryption Standards
        </h3>
        <p>
          All data is encrypted in transit using TLS 1.3 and at rest using AES-256-GCM. We support
          Bring Your Own Key (BYOK) configurations where you manage encryption keys via AWS KMS or
          HashiCorp Vault.
        </p>

        <h3 className="text-xl font-semibold text-[color:var(--arctic)] font-mono">
          Compliance Certifications
        </h3>
        <p>
          Our infrastructure is regularly audited against global standards. We maintain active
          compliance and reports for:
        </p>
        <ul className="list-disc pl-5 space-y-2 mt-2">
          <li>
            <strong>SOC 2 Type II:</strong> Evaluated annually for security, confidentiality, and
            availability.
          </li>
          <li>
            <strong>HIPAA:</strong> Full Business Associate Agreement (BAA) coverage for processing
            healthcare data.
          </li>
          <li>
            <strong>GDPR / CCPA:</strong> Compliant data processing schemas and zero-access logs.
          </li>
        </ul>
      </div>
    </PageShell>
  );
}
