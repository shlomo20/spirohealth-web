"use client";

import { useEffect, useState } from "react";
import { VERTEBRAE } from "./brand";

/**
 * Releases every `.reveal` element as it enters the viewport. Mounted once,
 * in the layout. If JS never runs, the `no-js` CSS fallback leaves everything
 * visible — the page is fully readable without this.
 */
export function RevealObserver() {
  useEffect(() => {
    const nodes = document.querySelectorAll<HTMLElement>(".reveal");

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      nodes.forEach((n) => n.setAttribute("data-visible", "true"));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.setAttribute("data-visible", "true");
          io.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.08 },
    );

    nodes.forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, []);

  return null;
}

/**
 * A spine down the left edge whose vertebrae light up with scroll progress.
 * Decorative, desktop-only, and hidden entirely under reduced motion.
 */
export function SpineRail() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const max = document.body.scrollHeight - window.innerHeight;
        setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0);
      });
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  const lit = Math.round(progress * VERTEBRAE.length);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed top-1/2 left-6 z-30 hidden -translate-y-1/2 flex-col items-center gap-3 motion-reduce:hidden xl:flex"
    >
      {VERTEBRAE.map((v, i) => (
        <span
          key={i}
          className="block rounded-full transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
          style={{
            width: v.rx * 0.62,
            height: v.rx * 0.62,
            backgroundColor: i < lit ? v.fill : "#E7EAEC",
            transform: i < lit ? "scale(1)" : "scale(0.72)",
          }}
        />
      ))}
    </div>
  );
}
