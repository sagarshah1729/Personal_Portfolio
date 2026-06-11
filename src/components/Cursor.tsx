"use client";

import { useEffect, useRef } from "react";

export default function Cursor() {
  const wrap = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const w = wrap.current;
    const r = ring.current;
    if (!w || !r || !window.matchMedia("(pointer: fine)").matches) return;

    const move = (e: MouseEvent) => {
      w.style.opacity = "1";
      w.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
      const t = e.target as HTMLElement;
      r.classList.toggle("is-active", !!t.closest("a, button, [data-hover]"));
    };
    const leave = () => (w.style.opacity = "0");
    window.addEventListener("mousemove", move, { passive: true });
    document.documentElement.addEventListener("mouseleave", leave);
    return () => {
      window.removeEventListener("mousemove", move);
      document.documentElement.removeEventListener("mouseleave", leave);
    };
  }, []);

  return (
    <div
      ref={wrap}
      aria-hidden="true"
      style={{ position: "fixed", top: 0, left: 0, zIndex: 100, pointerEvents: "none", opacity: 0, transition: "opacity 0.3s ease" }}
    >
      <div ref={ring} className="cursor-ring" style={{ position: "static", margin: "-14px 0 0 -14px" }} />
    </div>
  );
}
