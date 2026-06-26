import { useEffect, useState } from "react";
import { IconWorkflow, IconChart, IconCube, IconAgent, IconCloud, IconBrain } from "./Icons";
import FeatureBento from "./FeatureBento";
import FeatureAccordion from "./FeatureAccordion";
import type { Feature } from "./FeatureBento";

const features: Feature[] = [
  {
    title: "AI Workflow Automation",
    description: "Compose multi-step pipelines that reason, branch, and self-heal.",
    detail: "DAG runtime · 14 native operators · visual + code editor",
    icon: <IconWorkflow className="h-6 w-6" />,
    span: "md:col-span-2",
  },
  {
    title: "Smart Data Processing",
    description: "Schema-aware ingestion across SQL, streams, and unstructured sources.",
    detail: "ANSI SQL · Parquet · Kafka · S3",
    icon: <IconCube className="h-6 w-6" />,
  },
  {
    title: "Real-Time Analytics",
    description: "Sub-second OLAP on streaming and historical data, in one query plane.",
    detail: "p99 ~ 18ms · vectorized engine",
    icon: <IconChart className="h-6 w-6" />,
  },
  {
    title: "Autonomous Agents",
    description: "Goal-driven agents that plan, act, and review outcomes across systems.",
    detail: "Tool calling · long-horizon memory · guardrails",
    icon: <IconAgent className="h-6 w-6" />,
    span: "md:col-span-2",
  },
  {
    title: "Secure Cloud Integration",
    description: "Deploy in your VPC with end-to-end encryption and zero-trust networking.",
    detail: "SOC 2 · HIPAA · BYOK",
    icon: <IconCloud className="h-6 w-6" />,
  },
  {
    title: "Predictive Intelligence",
    description: "Forecast, classify, and recommend — wired directly into your workflows.",
    detail: "AutoML · drift monitoring · A/B routing",
    icon: <IconBrain className="h-6 w-6" />,
  },
];

export default function Features() {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [isMobile, setIsMobile] = useState<boolean>(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const sync = () => setIsMobile(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  return (
    <section id="features" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5">
        <div className="max-w-2xl">
          <span className="chip">
            <span className="dot" /> Platform
          </span>
          <h2 className="mt-5 text-4xl md:text-5xl font-semibold tracking-tight">
            One control plane for every data agent you ship.
          </h2>
          <p className="mt-4 text-[color:var(--muted)]">
            Compose, observe, and govern autonomous data systems — from ingestion to decision.
          </p>
        </div>

        <div className="mt-12">
          {isMobile ? (
            <FeatureAccordion
              features={features}
              activeIndex={activeIndex}
              setActiveIndex={setActiveIndex}
            />
          ) : (
            <FeatureBento
              features={features}
              activeIndex={activeIndex}
              setActiveIndex={setActiveIndex}
            />
          )}
        </div>
      </div>
    </section>
  );
}
