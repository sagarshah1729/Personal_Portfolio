"use client";

import Starfield from "./Starfield";
import LazyVideo from "./LazyVideo";
import { site } from "@/data/content";

export default function Hero() {
  return (
    <section id="top" className="relative flex min-h-svh items-end overflow-clip">
      <LazyVideo
        src="/media/v1-hero-launchpad.mp4"
        poster="/media/poster-launchpad.webp"
        className="absolute inset-0 h-full w-full object-cover"
        eager
      />
      {/* Readability vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(7,11,20,0.55) 0%, rgba(7,11,20,0.15) 40%, rgba(7,11,20,0.82) 88%), radial-gradient(ellipse 90% 60% at 30% 80%, rgba(7,11,20,0.55), transparent)",
        }}
      />
      <Starfield density={0.35} className="absolute inset-0 h-full w-full opacity-70" />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 pb-24 pt-36">
        <p className="eyebrow mb-5 reveal">SURAT, INDIA · {site.coordinates}</p>
        <h1 className="display reveal text-[clamp(3.2rem,10vw,8rem)] leading-[0.95]">
          SAGAR
          <br />
          SHAH
        </h1>
        <p className="reveal mt-6 max-w-xl text-lg leading-relaxed text-[var(--lunar)]">{site.tagline}</p>
        <p className="mono-label reveal mt-4 text-[var(--signal)]/90">{site.subline}</p>
        <div className="reveal mt-9 flex flex-wrap gap-4">
          <a href="#contact" className="btn-kapton">
            Work with me
          </a>
          <a href="#projects" className="btn-ghost">
            View my work
          </a>
        </div>
      </div>

      <a
        href="#journey"
        className="mono-label absolute bottom-7 left-1/2 z-10 -translate-x-1/2 text-[var(--kapton)] transition-colors hover:text-[var(--kapton-hot)]"
      >
        ▾ BEGIN ASCENT
      </a>
    </section>
  );
}
