"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { employers, site } from "@/data/content";
import { ArrowUpRight, Download } from "./Icons";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(id);
  }, []);

  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      // Scroll: the portrait drifts up, the copy fades back
      gsap.to("[data-hero-photo]", { yPercent: -8, ease: "none", scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: true } });
      gsap.to("[data-hero-copy]", { yPercent: 10, opacity: 0.25, ease: "none", scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: true } });
    }, el);

    // Pointer: floating chips and orbit art lean towards the cursor
    const layers = [...el.querySelectorAll<HTMLElement>("[data-depth]")].map((node) => ({
      depth: Number(node.dataset.depth),
      x: gsap.quickTo(node, "x", { duration: 0.9, ease: "power3.out" }),
      y: gsap.quickTo(node, "y", { duration: 0.9, ease: "power3.out" }),
    }));
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const dx = e.clientX / window.innerWidth - 0.5;
      const dy = e.clientY / window.innerHeight - 0.5;
      layers.forEach((l) => {
        l.x(dx * l.depth);
        l.y(dy * l.depth);
      });
    };
    el.addEventListener("pointermove", onMove);
    return () => {
      el.removeEventListener("pointermove", onMove);
      ctx.revert();
    };
  }, []);

  return (
    <section
      id="top"
      ref={root}
      className={`on-dark relative isolate flex min-h-[100svh] flex-col overflow-clip bg-ink-deep text-white ${ready ? "hero-ready" : ""}`}
    >
      {/* Backdrop: gradients, grid and slow orbit lines */}
      <div
        className="absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(60rem 36rem at 85% -10%, rgba(224,164,60,0.20), transparent 62%), radial-gradient(44rem 32rem at 0% 110%, rgba(143,211,232,0.09), transparent 60%), linear-gradient(120deg, #070b14 0%, #0b1424 50%, #111c33 100%)",
        }}
      />
      <div
        className="absolute inset-0 -z-10 opacity-[0.07]"
        style={{
          backgroundImage: "linear-gradient(#c7cedc 1px, transparent 1px), linear-gradient(90deg, #c7cedc 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          maskImage: "radial-gradient(ellipse at 60% 30%, #000 20%, transparent 72%)",
        }}
      />
      <div className="absolute inset-0 -z-10" data-depth="-26">
        <svg className="orbit h-full w-full" viewBox="0 0 1440 900" fill="none" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <g stroke="#e0a43c" strokeWidth="1.2">
            <ellipse cx="1120" cy="70" rx="420" ry="250" opacity="0.32" />
            <ellipse cx="1120" cy="70" rx="640" ry="390" opacity="0.2" />
            <ellipse cx="1120" cy="70" rx="880" ry="540" opacity="0.12" />
          </g>
          <circle cx="1540" cy="70" r="6" fill="#f5c56b" />
          <circle cx="480" cy="70" r="4" fill="#f5c56b" opacity="0.7" />
        </svg>
      </div>

      <div className="wrap grid flex-1 items-center gap-14 pt-28 pb-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-10 lg:pt-28">
        <div data-hero-copy>
          <p className="hero-fade inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/5 py-2 pr-5 pl-4 text-sm font-medium text-mist backdrop-blur" style={{ "--d": "100ms" } as React.CSSProperties}>
            <span className="pulse-dot" />
            {site.role} at {site.company}
          </p>

          <h1 className="display mt-7 text-[clamp(2.7rem,6.4vw,5.3rem)]">
            <span className="line-mask" style={{ "--d": "200ms" } as React.CSSProperties}>
              <span>{site.headline[0]}</span>
            </span>
            <span className="line-mask" style={{ "--d": "330ms" } as React.CSSProperties}>
              <span>
                that <span className="gold-text">ship Android.</span>
              </span>
            </span>
          </h1>

          <p className="hero-fade mt-7 max-w-xl text-lg leading-relaxed text-mist md:text-xl" style={{ "--d": "620ms" } as React.CSSProperties}>
            {site.intro}
          </p>

          <ul className="hero-fade mt-7 flex flex-wrap gap-2.5" style={{ "--d": "740ms" } as React.CSSProperties} aria-label="Focus areas">
            {site.niche.map((n) => (
              <li key={n} className="display rounded-full border border-gold/60 bg-gold/[0.07] px-4 py-1.5 text-sm tracking-[0.14em] text-white uppercase">
                {n}
              </li>
            ))}
          </ul>

          <div className="hero-fade mt-10 flex flex-wrap gap-4" style={{ "--d": "860ms" } as React.CSSProperties}>
            <a href="#experience" className="btn btn-gold magnetic">
              See my experience <ArrowUpRight />
            </a>
            <a href={site.resumeUrl} download className="btn btn-ghost magnetic">
              Download resume <Download />
            </a>
          </div>
        </div>

        {/* Portrait */}
        <div className="hero-fade relative mx-auto w-full max-w-[20rem] lg:max-w-[24rem]" style={{ "--d": "450ms" } as React.CSSProperties}>
          <div className="absolute -inset-3 rounded-[2.2rem] border border-gold/35" data-depth="14" />
          <div className="absolute -inset-7 rounded-[2.8rem] border border-gold/15" data-depth="26" />
          <div className="relative aspect-[4/5] overflow-hidden rounded-[1.8rem] bg-ink-soft shadow-[0_40px_90px_-30px_rgba(0,0,0,0.8)]">
            <div data-hero-photo className="absolute inset-0 scale-110">
              <Image src="/media/me-portrait.webp" alt="Portrait of Sagar Shah" fill preload sizes="(min-width: 1024px) 32vw, 22rem" className="object-cover object-[50%_20%]" />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-ink-deep/80 via-transparent to-transparent" />
            <p className="absolute bottom-5 left-6 text-sm font-medium text-mist">
              <span className="display block text-xl text-white">{site.name}</span>
              {site.location}
            </p>
          </div>

          <div className="absolute -left-6 top-10 sm:-left-12" data-depth="-34">
            <div className="float rounded-2xl border border-white/15 bg-ink/80 px-4 py-3 shadow-xl backdrop-blur-md">
              <p className="display text-2xl text-gold-hot">40%</p>
              <p className="text-xs text-mist">faster builds</p>
            </div>
          </div>
          <div className="absolute -right-4 bottom-24 sm:-right-8" data-depth="-48">
            <div className="float slow rounded-2xl border border-white/15 bg-ink/80 px-4 py-3 shadow-xl backdrop-blur-md">
              <p className="display text-2xl text-gold-hot">75%</p>
              <p className="text-xs text-mist">fewer build failures</p>
            </div>
          </div>
        </div>
      </div>

      {/* Employers */}
      <div className="hero-fade border-t border-white/10" style={{ "--d": "1000ms" } as React.CSSProperties}>
        <div className="wrap flex flex-col gap-5 py-7 md:flex-row md:items-center md:justify-between">
          <p className="text-xs font-bold tracking-[0.2em] text-mist/70 uppercase">Teams I have shipped with</p>
          <ul className="flex flex-wrap items-center gap-3">
            {employers.map((e) => (
              <li key={e.name} className="flex h-12 items-center rounded-xl bg-white px-4" title={e.name}>
                <Image src={e.logo} alt={e.name} width={120} height={48} className="h-8 w-auto object-contain" />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
