import { IconArrowRight, IconPlay, IconSpark, IconCheck } from "./Icons";

export default function Hero() {
  return (
    <section id="top" className="relative pt-36 md:pt-44 pb-20 md:pb-28">
      <div aria-hidden className="absolute inset-0 -z-10 bg-radial-glow" />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-grid [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]"
      />

      <div className="mx-auto max-w-7xl px-5">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          <div className="lg:col-span-7">
            <div className="anim-fade-up">
              <span className="chip">
                <span className="dot pulse-dot" /> v2.4 · Autonomous agents now in preview
              </span>
            </div>

            <h1 className="anim-fade-up delay-1 mt-6 text-[2.6rem] leading-[1.05] sm:text-6xl lg:text-7xl font-semibold tracking-tight">
              Next-Gen <span className="text-gradient">AI Data</span>
              <br />
              Automation Platform
            </h1>

            <p className="anim-fade-up delay-2 mt-6 max-w-xl text-base sm:text-lg text-[color:var(--muted)] leading-relaxed">
              Build intelligent workflows, deploy autonomous agents, and process data at scale. Nyra
              unifies your pipelines into a single, reasoning-aware control plane — from raw event
              to decision in milliseconds.
            </p>

            <div className="anim-fade-up delay-3 mt-8 flex flex-col sm:flex-row gap-3">
              <a href="#start" className="btn btn-primary w-full sm:w-auto">
                Start Building <IconArrowRight className="h-4 w-4" />
              </a>
              <a href="#demo" className="btn btn-ghost w-full sm:w-auto">
                <IconPlay className="h-4 w-4" /> View Demo
              </a>
            </div>

            <ul className="anim-fade-up delay-4 mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-[color:var(--muted)]">
              {["SOC 2 Type II", "99.99% uptime", "Self-hosted option"].map((t) => (
                <li key={t} className="inline-flex items-center gap-2">
                  <IconCheck className="h-4 w-4" style={{ color: "var(--forsythia)" }} /> {t}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5">
            <HeroVisual />
          </div>
        </div>
      </div>
    </section>
  );
}

function HeroVisual() {
  return (
    <div className="relative anim-fade-up delay-2">
      <div aria-hidden className="absolute -inset-6 bg-radial-glow blur-2xl opacity-60 -z-10" />

      {/* Main panel */}
      <div className="glass-strong rounded-2xl p-5 shadow-2xl float-slow">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full" style={{ background: "#FF6B6B" }} />
            <span className="h-2.5 w-2.5 rounded-full" style={{ background: "var(--forsythia)" }} />
            <span className="h-2.5 w-2.5 rounded-full" style={{ background: "#4ADE80" }} />
          </div>
          <span className="font-mono text-[10px] uppercase tracking-widest text-[color:var(--muted)]">
            agent · stream
          </span>
        </div>

        <div className="mt-4 font-mono text-xs leading-relaxed">
          <div className="text-[color:var(--mint)]">$ nyra run pipeline:ingest</div>
          <div className="text-[color:var(--muted)]">
            → resolving 12 sources · normalizing schema
          </div>
          <div style={{ color: "var(--forsythia)" }}>✓ ingested 1.42M events in 380ms</div>
          <div className="text-[color:var(--mint)] mt-1">$ agent.run("classify-anomalies")</div>
          <div className="text-[color:var(--muted)]">→ model: nyra-reasoner-7b · ctx 32k</div>
          <div style={{ color: "var(--saffron)" }}>◆ 24 anomalies routed to ops queue</div>
        </div>

        <div className="mt-5 space-y-2">
          <div className="dataline" />
          <div className="dataline" style={{ width: "82%" }} />
          <div className="dataline" style={{ width: "64%" }} />
        </div>

        <div className="mt-5 grid grid-cols-3 gap-3">
          {[
            { l: "Throughput", v: "1.4M/s" },
            { l: "Latency", v: "12ms" },
            { l: "Accuracy", v: "99.2%" },
          ].map((s) => (
            <div key={s.l} className="rounded-lg border border-white/10 bg-white/[0.03] p-3">
              <div className="text-[10px] uppercase tracking-widest text-[color:var(--muted)]">
                {s.l}
              </div>
              <div className="font-mono text-lg mt-0.5">{s.v}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Floating mini cards */}
      <div
        className="hidden sm:flex absolute -left-6 top-10 glass rounded-xl p-3 items-center gap-2 float-slower"
        style={{ animationDelay: "1s" }}
      >
        <IconSpark className="h-4 w-4" style={{ color: "var(--forsythia)" }} />
        <div className="text-xs">
          <div className="font-mono">+ agent.spawn()</div>
          <div className="text-[color:var(--muted)] text-[10px]">3 workers online</div>
        </div>
      </div>
      <div
        className="hidden sm:block absolute -right-4 -bottom-4 glass rounded-xl p-3 float-slow"
        style={{ animationDelay: "0.5s" }}
      >
        <div className="text-[10px] uppercase tracking-widest text-[color:var(--muted)]">
          Cost · this hour
        </div>
        <div className="font-mono text-base" style={{ color: "var(--forsythia)" }}>
          $0.0042 / 1k ops
        </div>
      </div>
    </div>
  );
}
