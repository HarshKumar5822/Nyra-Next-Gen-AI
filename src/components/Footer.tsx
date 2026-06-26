/* eslint-disable @typescript-eslint/no-explicit-any */
import { Link } from "@tanstack/react-router";
import { IconLogo } from "./Icons";

const cols = [
  {
    title: "Product",
    links: [
      { label: "Platform", to: "/", hash: "platform" },
      { label: "Agents", to: "/", hash: "features" },
      { label: "Pricing", to: "/", hash: "pricing" },
      { label: "Changelog", to: "/changelog" },
    ],
  },
  {
    title: "Developers",
    links: [
      { label: "Docs", to: "/docs" },
      { label: "API", to: "/docs", hash: "pipelines" },
      { label: "SDKs", to: "/docs", hash: "pipelines" },
      { label: "Status", to: "/status" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", to: "/about" },
      { label: "Careers", to: "/careers" },
      { label: "Blog", to: "/blog" },
      { label: "Contact", to: "/contact" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy", to: "/privacy" },
      { label: "Terms", to: "/terms" },
      { label: "Security", to: "/security" },
      { label: "DPA", to: "/dpa" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 mt-10">
      <div className="mx-auto max-w-7xl px-5 py-14">
        <div className="grid lg:grid-cols-6 gap-10">
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2.5">
              <IconLogo className="h-8 w-8" />
              <span className="font-mono text-lg font-semibold">
                nyra<span style={{ color: "var(--forsythia)" }}>.</span>
              </span>
            </Link>
            <p className="mt-4 text-sm text-[color:var(--muted)] max-w-xs">
              The reasoning-aware control plane for modern data automation.
            </p>
          </div>

          {cols.map((c) => (
            <div key={c.title}>
              <div className="font-mono text-[11px] uppercase tracking-widest text-[color:var(--muted)]">
                {c.title}
              </div>
              <ul className="mt-4 space-y-2.5">
                {c.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      to={l.to as any}
                      hash={l.hash}
                      className="text-sm text-[color:var(--arctic)]/85 hover:text-[color:var(--forsythia)] transition-colors duration-150"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <span className="font-mono text-xs text-[color:var(--muted)]">
            © {new Date().getFullYear()} Nyra Systems, Inc.
          </span>
          <span className="font-mono text-xs text-[color:var(--muted)]">
            Built for engineers · v2.4.0
          </span>
        </div>
      </div>
    </footer>
  );
}
