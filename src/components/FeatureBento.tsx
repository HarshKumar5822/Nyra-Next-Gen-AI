import type { ReactNode } from "react";

export type Feature = {
  title: string;
  description: string;
  detail: string;
  icon: ReactNode;
  span?: string;
};

interface FeatureBentoProps {
  features: Feature[];
  activeIndex: number;
  setActiveIndex: (index: number) => void;
}

export default function FeatureBento({ features, activeIndex, setActiveIndex }: FeatureBentoProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4" role="list">
      {features.map((f, i) => (
        <article
          key={f.title}
          onMouseEnter={() => setActiveIndex(i)}
          onFocus={() => setActiveIndex(i)}
          tabIndex={0}
          role="listitem"
          className={`bento-card glass rounded-2xl p-6 card-hover ${f.span ?? ""} ${activeIndex === i ? "is-active" : ""}`}
        >
          <div className="flex items-center justify-between">
            <div
              className="h-10 w-10 rounded-lg grid place-items-center"
              style={{
                background: "rgba(255,203,1,0.12)",
                color: "var(--forsythia)",
                border: "1px solid rgba(255,203,1,0.2)",
              }}
            >
              {f.icon}
            </div>
            <span className="font-mono text-[10px] uppercase tracking-widest text-[color:var(--muted)]">
              0{i + 1}
            </span>
          </div>
          <h3 className="mt-5 text-lg font-semibold">{f.title}</h3>
          <p className="mt-2 text-sm text-[color:var(--muted)] leading-relaxed">{f.description}</p>
          <div className="mt-5 pt-4 border-t border-white/10">
            <span className="font-mono text-[11px] text-[color:var(--mint)]">{f.detail}</span>
          </div>
        </article>
      ))}
    </div>
  );
}
