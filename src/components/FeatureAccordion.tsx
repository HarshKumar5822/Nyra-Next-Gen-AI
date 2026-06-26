import { IconChevron } from "./Icons";
import type { Feature } from "./FeatureBento";

interface FeatureAccordionProps {
  features: Feature[];
  activeIndex: number;
  setActiveIndex: (index: number) => void;
}

export default function FeatureAccordion({
  features,
  activeIndex,
  setActiveIndex,
}: FeatureAccordionProps) {
  return (
    <div className="flex flex-col gap-3" role="list">
      {features.map((f, i) => {
        const open = activeIndex === i;
        return (
          <div key={f.title} className="glass rounded-xl overflow-hidden" role="listitem">
            <button
              type="button"
              aria-expanded={open}
              onClick={() => setActiveIndex(open ? -1 : i)}
              className="w-full flex items-center gap-3 p-4 text-left hover:bg-white/[0.03] transition-colors focus-visible:outline-none"
            >
              <div
                className="h-9 w-9 rounded-lg grid place-items-center shrink-0"
                style={{ background: "rgba(255,203,1,0.12)", color: "var(--forsythia)" }}
              >
                {f.icon}
              </div>
              <span className="flex-1 font-medium text-sm sm:text-base">{f.title}</span>
              <IconChevron
                className={`h-5 w-5 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
              />
            </button>
            <div className={`acc-content ${open ? "open" : ""}`}>
              <div>
                <div className="px-4 pb-5 pl-16">
                  <p className="text-sm text-[color:var(--muted)] leading-relaxed">
                    {f.description}
                  </p>
                  <div className="mt-3 font-mono text-[11px] text-[color:var(--mint)]">
                    {f.detail}
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
