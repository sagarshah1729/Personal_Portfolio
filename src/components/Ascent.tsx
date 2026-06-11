"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Starfield from "./Starfield";
import ScrollVideo from "./ScrollVideo";
import { waypoints } from "@/data/content";

gsap.registerPlugin(ScrollTrigger);

/**
 * The signature scene, in two acts:
 *  1. Ignition — the launch video scrubbed directly by scroll (ScrollVideo).
 *  2. Climb — pinned viewport; scroll scrubs through waypoints while the
 *     gold trajectory draws and the sky deepens.
 * The pinned scene mounts only after GSAP successfully initializes
 * (desktop + JS), so the server-rendered fallback is always the clean
 * vertical timeline — never stacked cards.
 */
export default function Ascent() {
  const scene = useRef<HTMLDivElement>(null);
  const [enhanced, setEnhanced] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(min-width: 1024px)").matches) setEnhanced(true);
  }, []);

  useEffect(() => {
    const el = scene.current;
    if (!enhanced || !el) return;

    const cards = gsap.utils.toArray<HTMLElement>("[data-waypoint]", el);
    const path = el.querySelector<SVGPathElement>("[data-trajectory]");
    const alt = el.querySelector<HTMLElement>("[data-alt-readout]");
    if (path) {
      path.style.strokeDasharray = "1";
      path.style.strokeDashoffset = "1";
    }

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: el,
        start: "top top",
        end: `+=${cards.length * 90}%`,
        scrub: 0.6,
        pin: true,
        anticipatePin: 1,
        onUpdate: (st) => {
          if (!alt) return;
          const i = Math.min(Math.floor(st.progress * cards.length), cards.length - 1);
          alt.textContent = `${waypoints[i].year} — ${waypoints[i].phase}`;
        },
      },
    });

    tl.fromTo(
      el,
      { backgroundColor: "#0c1730" },
      { backgroundColor: "#070b14", duration: cards.length, ease: "none" },
      0
    );
    if (path) tl.to(path, { strokeDashoffset: 0, duration: cards.length, ease: "none" }, 0);

    cards.forEach((card, i) => {
      gsap.set(card, {
        autoAlpha: i === 0 ? 1 : 0,
        y: i === 0 ? 0 : 80,
        rotationX: i === 0 ? 0 : -14,
        transformPerspective: 900,
        transformOrigin: "center bottom",
      });
      if (i > 0) tl.to(card, { autoAlpha: 1, y: 0, rotationX: 0, duration: 0.3 }, i);
      if (i < cards.length - 1)
        tl.to(card, { autoAlpha: 0, y: -80, rotationX: 10, duration: 0.3 }, i + 0.72);
    });

    ScrollTrigger.refresh();
    return () => {
      tl.scrollTrigger?.kill();
      tl.kill();
    };
  }, [enhanced]);

  return (
    <section id="journey" className="relative">
      {/* Act 1 — Ignition: scroll scrubs the launch itself */}
      <ScrollVideo
        src="/media/v1b-ignition-ascent.mp4"
        poster="/media/poster-launchpad.webp"
        length="+=280%"
      >
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,11,20,0.55),transparent_30%,transparent_65%,#0c1730_98%)]" />
        <div className="absolute inset-x-0 top-28 z-10 text-center">
          <p className="eyebrow">MY JOURNEY // SCROLL TO LAUNCH</p>
        </div>
      </ScrollVideo>

      {/* Act 2 — Climb (mounted only when enhancement is confirmed) */}
      {enhanced && (
        <div ref={scene} className="relative h-svh overflow-clip" style={{ backgroundColor: "#0c1730" }}>
          <Starfield density={0.5} drift={12} className="absolute inset-0 h-full w-full opacity-80" />
          <svg
            className="pointer-events-none absolute inset-0 h-full w-full"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              data-trajectory
              d="M 8 98 C 30 80, 42 55, 50 38 S 70 8, 92 4"
              pathLength={1}
              fill="none"
              stroke="url(#gold)"
              strokeWidth="0.4"
              strokeLinecap="round"
              style={{ filter: "drop-shadow(0 0 6px rgba(224,164,60,0.7))" }}
            />
            <defs>
              <linearGradient id="gold" x1="0" y1="1" x2="1" y2="0">
                <stop offset="0%" stopColor="#b8821f" />
                <stop offset="55%" stopColor="#e0a43c" />
                <stop offset="100%" stopColor="#f5c56b" />
              </linearGradient>
            </defs>
          </svg>

          <div className="mono-label absolute left-8 top-24 text-[var(--signal)]" data-alt-readout>
            2016 — IGNITION
          </div>

          <div className="relative grid h-svh place-items-center px-5">
            {waypoints.map((w) => (
              <article
                key={w.year}
                data-waypoint
                className="module col-start-1 row-start-1 grid w-full max-w-3xl gap-6 p-9 opacity-0 md:grid-cols-[1fr_auto]"
              >
                <div>
                  <p className="mono-label text-[var(--kapton)]">
                    {w.year}
                    {w.location && <span className="text-[var(--lunar)]/70"> · {w.location}</span>}
                  </p>
                  <div className="mt-3 flex items-center gap-4">
                    {w.logos?.map((l) => (
                      <img
                        key={l.src}
                        src={l.src}
                        alt={l.alt}
                        className="h-12 w-12 shrink-0 rounded-sm bg-white/95 object-contain p-1"
                        loading="lazy"
                      />
                    ))}
                    <h3 className="display text-3xl">{w.title}</h3>
                  </div>
                  <p className="mt-4 max-w-lg leading-relaxed text-[var(--lunar)]">{w.body}</p>
                </div>
                {w.image && (
                  <img
                    src={w.image.src}
                    alt={w.image.alt}
                    className="hidden h-44 w-64 rounded-sm object-cover md:block"
                    loading="lazy"
                  />
                )}
              </article>
            ))}
          </div>
        </div>
      )}

      {/* Fallback — vertical timeline (mobile, no-JS, or pre-enhancement) */}
      {!enhanced && (
        <div className="relative space-y-10 px-5 py-20">
          <div className="absolute bottom-20 left-8 top-20 w-px bg-gradient-to-b from-[#f5c56b] via-[#e0a43c] to-[#b8821f] opacity-60" />
          {waypoints.map((w) => (
            <article key={w.year} className="module reveal ml-12 max-w-2xl p-6">
              <p className="mono-label text-[var(--kapton)]">
                {w.year}
                {w.location && <span className="text-[var(--lunar)]/70"> · {w.location}</span>}
              </p>
              <div className="mt-2 flex items-center gap-3">
                {w.logos?.map((l) => (
                  <img
                    key={l.src}
                    src={l.src}
                    alt={l.alt}
                    className="h-9 w-9 shrink-0 rounded-sm bg-white/95 object-contain p-0.5"
                    loading="lazy"
                  />
                ))}
                <h3 className="display text-xl">{w.title}</h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[var(--lunar)]">{w.body}</p>
              {w.image && (
                <img src={w.image.src} alt={w.image.alt} className="mt-4 w-full rounded-sm object-cover" loading="lazy" />
              )}
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
