"use client";

import { useEffect, useState } from "react";
import { site } from "@/data/content";

const LINKS = [
  { href: "#journey", label: "JOURNEY" },
  { href: "#projects", label: "PROJECTS" },
  { href: "#services", label: "SERVICES" },
  { href: "#speaking", label: "SPEAKING" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
        scrolled ? "border-b border-[var(--hairline)] bg-[rgba(7,11,20,0.72)] backdrop-blur-md" : ""
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4">
        <a href="#top" className="display whitespace-nowrap text-lg tracking-tight text-[var(--white)]">
          {site.name}
          <span className="text-[var(--kapton)]">.</span>
        </a>
        <div className="mono-label hidden items-center gap-7 text-[var(--lunar)] md:flex">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} className="transition-colors hover:text-[var(--kapton-hot)]">
              {l.label}
            </a>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <a
            href={site.resumeUrl || "#"}
            target={site.resumeUrl ? "_blank" : undefined}
            rel={site.resumeUrl ? "noopener noreferrer" : undefined}
            className="btn-ghost hidden !px-4 !py-2 text-[0.68rem] sm:inline-flex"
          >
            Download Resume ↓
          </a>
          <a href="#contact" className="btn-kapton !px-4 !py-2 text-[0.68rem]">
            Work with me
          </a>
        </div>
      </nav>
    </header>
  );
}
