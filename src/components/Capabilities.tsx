"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import LazyVideo from "./LazyVideo";
import { capabilities, pipeline } from "@/data/content";

gsap.registerPlugin(ScrollTrigger);

export default function Capabilities() {
  const pipe = useRef<SVGPathElement>(null);

  useEffect(() => {
    const path = pipe.current;
    if (!path) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const len = path.getTotalLength();
    path.style.strokeDasharray = `${len}`;
    path.style.strokeDashoffset = `${len}`;
    const tween = gsap.to(path, {
      strokeDashoffset: 0,
      ease: "none",
      scrollTrigger: { trigger: path.closest("[data-pipeline]"), start: "top 85%", end: "top 35%", scrub: 0.5 },
    });
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  return (
    <section id="services" className="relative overflow-clip py-28">
      <LazyVideo
        src="/media/v2-nebula-drift.mp4"
        poster="/media/poster-nebula.webp"
        className="absolute inset-0 h-full w-full object-cover opacity-30"
      />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,var(--ink-deep),rgba(7,11,20,0.55)_30%,rgba(7,11,20,0.55)_70%,var(--ink-deep))]" />

      <div className="relative mx-auto max-w-6xl px-5">
        <p className="eyebrow reveal">WHAT I DO // FOR YOUR BUSINESS</p>
        <h2 className="display reveal mt-4 max-w-2xl text-4xl md:text-5xl">
          Your business, <span className="foil-text">engineered like a mission.</span>
        </h2>

        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {capabilities.map((c) => (
            <article key={c.num} className="module reveal p-7">
              <p className="mono-label text-[var(--signal)]">{c.num}</p>
              <h3 className="display mt-3 text-2xl">{c.title}</h3>
              <p className="mt-3 leading-relaxed text-[var(--lunar)]/90">{c.body}</p>
            </article>
          ))}
        </div>

        {/* Mission pipeline */}
        <div data-pipeline className="reveal mt-20">
          <svg viewBox="0 0 1000 60" className="w-full" aria-hidden="true">
            <path
              ref={pipe}
              d="M 10 30 H 990"
              stroke="url(#pipegold)"
              strokeWidth="2"
              fill="none"
              style={{ filter: "drop-shadow(0 0 5px rgba(224,164,60,0.6))" }}
            />
            <defs>
              <linearGradient id="pipegold" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#b8821f" />
                <stop offset="100%" stopColor="#f5c56b" />
              </linearGradient>
            </defs>
            {pipeline.map((_, i) => (
              <circle key={i} cx={10 + (980 / (pipeline.length - 1)) * i} cy="30" r="4" fill="#e0a43c" />
            ))}
          </svg>
          <div className="mono-label flex justify-between text-[var(--lunar)]">
            {pipeline.map((step) => (
              <span key={step}>{step}</span>
            ))}
          </div>
        </div>

        <div className="reveal mt-14">
          <a href="#contact" className="btn-kapton">
            Let&apos;s work together
          </a>
        </div>
      </div>
    </section>
  );
}
