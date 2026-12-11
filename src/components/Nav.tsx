"use client";

import { useEffect, useRef, useState } from "react";
import { nav, site } from "@/data/content";
import { Download } from "./Icons";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      setHidden(y > 500 && y > last);
      last = y;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`on-dark fixed inset-x-0 top-0 z-50 transition-transform duration-500 ${hidden && !open ? "-translate-y-full" : ""}`}
    >
      <div
        className={`transition-colors duration-300 ${
          scrolled || open ? "border-b border-white/10 bg-ink-deep/85 backdrop-blur-md" : "border-b border-transparent"
        }`}
      >
        <div className="wrap flex h-[72px] items-center justify-between">
          <a href="#top" className="display text-xl text-white" onClick={() => setOpen(false)}>
            Sagar Shah<span className="text-gold">.</span>
          </a>

          <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
            {nav.map((n) => (
              <a key={n.href} href={n.href} className="link-underline text-sm font-medium text-mist transition-colors hover:text-white">
                {n.label}
              </a>
            ))}
            <a href={site.resumeUrl} download className="btn btn-gold !px-5 !py-2.5 !text-sm">
              Resume <Download />
            </a>
          </nav>

          <button
            type="button"
            className="relative h-10 w-10 md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span className={`absolute left-2 right-2 h-0.5 bg-white transition-all duration-300 ${open ? "top-[19px] rotate-45" : "top-[14px]"}`} />
            <span className={`absolute left-2 right-2 h-0.5 bg-white transition-all duration-300 ${open ? "top-[19px] -rotate-45" : "top-[24px]"}`} />
          </button>
        </div>
      </div>

      {/* Scroll progress */}
      <div ref={bar} className="h-[3px] origin-left scale-x-0 bg-gradient-to-r from-gold to-gold-hot" />

      {/* Mobile menu */}
      <div
        className={`fixed inset-x-0 top-[72px] bottom-0 bg-ink-deep transition-opacity duration-300 md:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <nav className="wrap flex h-full flex-col justify-center gap-6 pb-24" aria-label="Mobile">
          {nav.map((n, i) => (
            <a
              key={n.href}
              href={n.href}
              onClick={() => setOpen(false)}
              className={`display text-4xl text-white transition-all duration-500 ${open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}`}
              style={{ transitionDelay: open ? `${80 + i * 60}ms` : "0ms" }}
            >
              {n.label}
            </a>
          ))}
          <a href={site.resumeUrl} download className="btn btn-gold mt-4 self-start">
            Download resume <Download />
          </a>
        </nav>
      </div>
    </header>
  );
}
