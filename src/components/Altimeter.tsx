"use client";

import { useEffect, useRef } from "react";

/** Right-edge scroll progress styled as an altimeter: ALT 0 → 400 KM → GEO. */
export default function Altimeter() {
  const fill = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(window.scrollY / max, 1) : 0;
      if (fill.current) fill.current.style.transform = `scaleY(${p})`;
      if (label.current) {
        label.current.textContent =
          p >= 0.98 ? "ALT GEO" : `ALT ${Math.round(p * 400)} KM`;
      }
      raf = 0;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    update();
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      className="fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center gap-3 lg:flex"
      aria-hidden="true"
    >
      <span ref={label} className="mono-label text-signal/80 [writing-mode:vertical-rl]">
        ALT 0 KM
      </span>
      <div className="relative h-40 w-px overflow-hidden bg-[var(--hairline)]">
        <div
          ref={fill}
          className="absolute inset-0 origin-top bg-[var(--kapton)]"
          style={{ transform: "scaleY(0)" }}
        />
      </div>
    </div>
  );
}
