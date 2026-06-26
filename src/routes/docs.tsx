import { createFileRoute } from "@tanstack/react-router";
import PageShell from "@/components/PageShell";

export const Route = createFileRoute("/docs")({
  component: DocsPage,
});

function DocsPage() {
  return (
    <PageShell
      title="Documentation"
      subtitle="API reference, pipeline operators, and deployment options."
    >
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        {/* Sidebar Nav */}
        <aside className="md:col-span-3 glass rounded-2xl p-5 space-y-5">
          <div>
            <h4 className="font-mono text-xs uppercase tracking-widest text-[color:var(--forsythia)] font-semibold">
              Getting Started
            </h4>
            <ul className="mt-2.5 space-y-2 text-sm text-[color:var(--muted)]">
              <li>
                <a
                  href="#quickstart"
                  className="hover:text-[color:var(--arctic)] transition-colors"
                >
                  Quickstart Guide
                </a>
              </li>
              <li>
                <a
                  href="#architecture"
                  className="hover:text-[color:var(--arctic)] transition-colors"
                >
                  System Architecture
                </a>
              </li>
              <li>
                <a href="#cli" className="hover:text-[color:var(--arctic)] transition-colors">
                  Nyra CLI Tool
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-xs uppercase tracking-widest text-[color:var(--forsythia)] font-semibold">
              Core Runtime
            </h4>
            <ul className="mt-2.5 space-y-2 text-sm text-[color:var(--muted)]">
              <li>
                <a href="#pipelines" className="hover:text-[color:var(--arctic)] transition-colors">
                  Pipeline Definitions
                </a>
              </li>
              <li>
                <a href="#agents" className="hover:text-[color:var(--arctic)] transition-colors">
                  Autonomous Agents
                </a>
              </li>
              <li>
                <a
                  href="#connectors"
                  className="hover:text-[color:var(--arctic)] transition-colors"
                >
                  Data Source Connectors
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-xs uppercase tracking-widest text-[color:var(--forsythia)] font-semibold">
              API Reference
            </h4>
            <ul className="mt-2.5 space-y-2 text-sm text-[color:var(--muted)]">
              <li>
                <a href="#auth" className="hover:text-[color:var(--arctic)] transition-colors">
                  Authentication
                </a>
              </li>
              <li>
                <a
                  href="#endpoint-runs"
                  className="hover:text-[color:var(--arctic)] transition-colors"
                >
                  POST /v2/runs
                </a>
              </li>
              <li>
                <a
                  href="#endpoint-agents"
                  className="hover:text-[color:var(--arctic)] transition-colors"
                >
                  GET /v2/agents
                </a>
              </li>
            </ul>
          </div>
        </aside>

        {/* Documentation Content */}
        <section className="md:col-span-9 glass rounded-2xl p-6 sm:p-10 space-y-8 font-sans">
          <div id="quickstart" className="space-y-3">
            <h2 className="text-2xl font-semibold font-mono tracking-tight text-[color:var(--arctic)]">
              Quickstart Guide
            </h2>
            <p className="text-sm text-[color:var(--muted)] leading-relaxed">
              Get up and running with the Nyra SDK in under 5 minutes. The SDK provides native
              support for JavaScript, TypeScript, Python, and Go.
            </p>
            <div className="bg-[#0B1A22] rounded-xl border border-white/5 p-4 font-mono text-xs text-[color:var(--mint)] leading-relaxed overflow-x-auto">
              npm install @nyra-systems/sdk
            </div>
          </div>

          <div id="pipelines" className="space-y-3 border-t border-white/5 pt-8">
            <h2 className="text-2xl font-semibold font-mono tracking-tight text-[color:var(--arctic)]">
              Pipeline Definitions
            </h2>
            <p className="text-sm text-[color:var(--muted)] leading-relaxed">
              Pipelines are defined as Directed Acyclic Graphs (DAGs) representing sequence chains.
              Workflows automatically compile schemas and run error self-healing rules when
              execution failures occur.
            </p>
            <div className="bg-[#0B1A22] rounded-xl border border-white/5 p-4 font-mono text-xs text-[color:var(--muted)] leading-relaxed overflow-x-auto">
              <span className="text-[color:var(--forsythia)]">import</span> {"{"} NyraClient {"}"}{" "}
              <span className="text-[color:var(--forsythia)]">from</span>{" "}
              <span className="text-green-400">"@nyra-systems/sdk"</span>;
              <br />
              <br />
              <span className="text-[color:var(--forsythia)]">const</span> client ={" "}
              <span className="text-[color:var(--forsythia)]">new</span> NyraClient({"{"} apiKey:{" "}
              <span className="text-green-400">process.env.NYRA_KEY</span> {"}"});
              <br />
              <br />
              <span className="text-[color:var(--forsythia)]">await</span> client.pipelines.run(
              <span className="text-green-400">"anomaly-detector-pipeline"</span>, {"{"}
              <br />
              &nbsp;&nbsp;source: <span className="text-green-400">"kafka.events-stream"</span>,
              <br />
              &nbsp;&nbsp;destination: <span className="text-green-400">"s3.alerts-bucket"</span>
              <br />
              {"}"});
            </div>
          </div>

          <div id="endpoint-runs" className="space-y-3 border-t border-white/5 pt-8">
            <h2 className="text-2xl font-semibold font-mono tracking-tight text-[color:var(--arctic)]">
              POST /v2/runs
            </h2>
            <p className="text-sm text-[color:var(--muted)] leading-relaxed">
              Trigger a pipeline run programmatically by sending a POST request to the runtime
              endpoints.
            </p>
            <div className="bg-[#0B1A22] rounded-xl border border-white/5 p-4 font-mono text-xs text-[color:var(--muted)] leading-relaxed overflow-x-auto">
              <span className="text-blue-400">POST</span> https://api.nyra.ai/v2/runs
              <br />
              <span className="text-gray-500">Authorization: Bearer &lt;API_KEY&gt;</span>
              <br />
              <span className="text-gray-500">Content-Type: application/json</span>
              <br />
              <br />
              {"{"}
              <br />
              &nbsp;&nbsp;<span className="text-[color:var(--forsythia)]">"pipelineId"</span>:{" "}
              <span className="text-green-400">"classify-events"</span>,
              <br />
              &nbsp;&nbsp;<span className="text-[color:var(--forsythia)]">"async"</span>:{" "}
              <span className="text-purple-400">true</span>
              <br />
              {"}"}
            </div>
          </div>
        </section>
      </div>
    </PageShell>
  );
}
