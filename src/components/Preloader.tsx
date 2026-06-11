"use client";

import { useEffect, useState } from "react";

const LINES = ["SYSTEMS CHECK ... GO", "FUEL ............ GO", "GUIDANCE ........ GO", "T-3 · 2 · 1"];

export default function Preloader() {
  const [visible, setVisible] = useState(false);
  const [line, setLine] = useState(0);
  const [flare, setFlare] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || sessionStorage.getItem("launched")) return;
    setVisible(true);
    document.documentElement.style.overflow = "hidden";

    const timers: ReturnType<typeof setTimeout>[] = [];
    LINES.forEach((_, i) => timers.push(setTimeout(() => setLine(i + 1), 350 * (i + 1))));
    timers.push(setTimeout(() => setFlare(true), 350 * LINES.length + 250));
    timers.push(setTimeout(() => dismiss(), 350 * LINES.length + 900));
    return () => timers.forEach(clearTimeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const dismiss = () => {
    sessionStorage.setItem("launched", "1");
    document.documentElement.style.overflow = "";
    setVisible(false);
  };

  if (!visible) return null;
  return (
    <div
      className="fixed inset-0 z-[90] flex cursor-pointer items-center justify-center bg-[var(--ink-deep)]"
      onClick={dismiss}
      role="presentation"
    >
      <div className="mono-label space-y-2 text-left text-[0.8rem] text-[var(--lunar)]">
        {LINES.slice(0, line).map((l, i) => (
          <p key={i} className={i === LINES.length - 1 ? "text-[var(--kapton)]" : ""}>
            {l}
          </p>
        ))}
      </div>
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 transition-opacity duration-500"
        style={{
          opacity: flare ? 1 : 0,
          background: "radial-gradient(ellipse 80% 100% at 50% 100%, rgba(224,164,60,0.35), transparent 70%)",
        }}
      />
    </div>
  );
}
