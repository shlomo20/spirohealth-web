"use client";

import { useEffect, useState } from "react";
import { Logo } from "./brand";
import { Container, LoginButton } from "./ui";
import { cta, nav } from "@/content/site";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock the page behind the mobile sheet, and let Escape close it.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        scrolled
          ? "border-b border-mist/80 bg-ivory/85 backdrop-blur-md"
          : "border-b border-transparent"
      }`}
    >
      <Container>
        <div className="flex h-20 items-center justify-between gap-6">
          <a
            href="#top"
            className="shrink-0 rounded-md transition-opacity hover:opacity-80"
            aria-label="Spiro Health — top of page"
          >
            <Logo width={132} priority className="h-11 w-auto" />
          </a>

          <nav aria-label="Sections" className="hidden items-center gap-9 lg:flex">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="group relative font-display text-[0.925rem] font-medium text-charcoal/85 transition-colors hover:text-teal"
              >
                {item.label}
                <span className="absolute -bottom-1.5 left-1/2 h-1 w-1 -translate-x-1/2 scale-0 rounded-full bg-teal transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-100" />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <LoginButton size="sm" className="hidden sm:inline-flex" />
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-mist bg-white text-charcoal transition-colors hover:border-aqua lg:hidden"
            >
              <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
                {open ? (
                  <g
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  >
                    <line x1="4" y1="4" x2="14" y2="14" />
                    <line x1="14" y1="4" x2="4" y2="14" />
                  </g>
                ) : (
                  <g fill="currentColor">
                    <rect x="2" y="4" width="14" height="1.8" rx="0.9" />
                    <rect x="2" y="8.1" width="14" height="1.8" rx="0.9" />
                    <rect x="2" y="12.2" width="14" height="1.8" rx="0.9" />
                  </g>
                )}
              </svg>
            </button>
          </div>
        </div>
      </Container>

      {/* mobile sheet */}
      <div
        id="mobile-menu"
        hidden={!open}
        className="border-t border-mist bg-ivory/98 backdrop-blur-md lg:hidden"
      >
        <Container className="py-6">
          <nav aria-label="Sections" className="flex flex-col">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex items-center gap-3 border-b border-mist/70 py-4 font-display text-lg font-medium text-charcoal last:border-0"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-aqua" />
                {item.label}
              </a>
            ))}
          </nav>
          <LoginButton size="lg" className="mt-6 w-full" />
          <p className="mt-4 text-sm leading-relaxed text-charcoal/72">
            {cta.noteShort}
          </p>
        </Container>
      </div>
    </header>
  );
}
