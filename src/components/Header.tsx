/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { IconLogo, IconArrowRight } from "./Icons";

const links = [
  { to: "/", hash: "platform", label: "Platform" },
  { to: "/", hash: "features", label: "Features" },
  { to: "/", hash: "pricing", label: "Pricing" },
  { to: "/docs", hash: undefined, label: "Docs" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ease-out ${scrolled ? "py-3" : "py-5"}`}
    >
      <div className="mx-auto max-w-7xl px-5">
        <nav
          aria-label="Primary"
          className={`flex items-center justify-between rounded-2xl px-4 py-3 transition-all duration-200 ${scrolled ? "glass-strong" : "glass"}`}
        >
          <Link to="/" className="flex items-center gap-2.5 group" aria-label="Nyra home">
            <IconLogo className="h-8 w-8 transition-transform duration-200 group-hover:rotate-3" />
            <span className="font-mono text-lg font-semibold tracking-tight">
              nyra<span style={{ color: "var(--forsythia)" }}>.</span>
            </span>
          </Link>

          <ul className="hidden md:flex items-center gap-1">
            {links.map((l) => (
              <li key={l.label}>
                <Link
                  to={l.to as any}
                  hash={l.hash}
                  className="px-3 py-2 text-sm rounded-md text-[color:var(--muted)] hover:text-[color:var(--arctic)] hover:bg-white/5 transition-colors duration-150"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="hidden md:flex items-center gap-2">
            <Link to="/login" className="btn btn-ghost text-sm">
              Sign in
            </Link>
            <Link to="/signup" className="btn btn-primary text-sm">
              Start Building <IconArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="md:hidden p-2 rounded-md hover:bg-white/5 transition-colors"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            >
              {open ? (
                <path d="M6 6l12 12M18 6L6 18" />
              ) : (
                <>
                  <path d="M4 7h16" />
                  <path d="M4 12h16" />
                  <path d="M4 17h16" />
                </>
              )}
            </svg>
          </button>
        </nav>

        {open && (
          <div className="md:hidden mt-2 glass rounded-2xl p-4 anim-fade-in">
            <ul className="flex flex-col gap-1">
              {links.map((l) => (
                <li key={l.label}>
                  <Link
                    to={l.to as any}
                    hash={l.hash}
                    onClick={() => setOpen(false)}
                    className="block px-3 py-2.5 rounded-md text-sm text-[color:var(--muted)] hover:text-[color:var(--arctic)] hover:bg-white/5"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-3 flex flex-col gap-2">
              <Link to="/login" onClick={() => setOpen(false)} className="btn btn-ghost text-sm">
                Sign in
              </Link>
              <Link to="/signup" onClick={() => setOpen(false)} className="btn btn-primary text-sm">
                Start Building
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
