import type { ReactNode } from "react";
import Header from "./Header";
import Footer from "./Footer";

interface PageShellProps {
  children: ReactNode;
  title: string;
  subtitle?: string;
  loading?: boolean;
}

export default function PageShell({ children, title, subtitle }: PageShellProps) {
  return (
    <>
      <Header />
      <main className="min-h-screen relative pt-32 pb-16 flex flex-col justify-between overflow-hidden">
        {/* Background glow and grids */}
        <div aria-hidden className="absolute inset-0 -z-10 bg-radial-glow" />
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-grid [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_85%)]"
        />

        <div className="mx-auto max-w-7xl px-5 w-full flex-grow flex flex-col justify-center">
          <div className="anim-fade-up max-w-3xl mx-auto text-center mb-10">
            <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-gradient">
              {title}
            </h1>
            {subtitle && (
              <p className="mt-3 text-base sm:text-lg text-[color:var(--muted)] leading-relaxed">
                {subtitle}
              </p>
            )}
          </div>

          <div className="anim-fade-up delay-1 max-w-4xl mx-auto w-full">{children}</div>
        </div>
      </main>
      <Footer />
    </>
  );
}
