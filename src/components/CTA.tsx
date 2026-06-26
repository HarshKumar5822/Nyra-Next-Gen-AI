import { Link } from "@tanstack/react-router";
import { IconArrowRight } from "./Icons";

export default function CTA() {
  return (
    <section id="start" className="relative py-20 md:py-28">
      <div className="mx-auto max-w-5xl px-5">
        <div className="relative glass-strong rounded-3xl p-10 md:p-14 overflow-hidden text-center">
          <div
            aria-hidden
            className="absolute inset-0 -z-10 opacity-60"
            style={{
              background:
                "radial-gradient(60% 80% at 50% 0%, rgba(255,203,1,0.18), transparent 70%)",
            }}
          />
          <h2 className="text-3xl md:text-5xl font-semibold tracking-tight">
            Ship your first <span className="text-gradient">autonomous pipeline</span> today.
          </h2>
          <p className="mt-4 text-[color:var(--muted)] max-w-xl mx-auto">
            Free for 14 days. No credit card. Deploy in your cloud or ours.
          </p>
          <div className="mt-7 flex flex-col sm:flex-row justify-center items-center gap-3">
            <Link to="/signup" className="btn btn-primary w-full sm:w-auto">
              Start Building <IconArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/contact" className="btn btn-ghost w-full sm:w-auto">
              Talk to engineering
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
