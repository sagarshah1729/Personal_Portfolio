"use client";

import { useRef, useState } from "react";
import LazyVideo from "./LazyVideo";
import ProjectModal from "./ProjectModal";
import { projects, type Project } from "@/data/content";

function TiltCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el || !window.matchMedia("(pointer: fine)").matches) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(900px) rotateY(${x * 7}deg) rotateX(${-y * 7}deg) translateZ(0)`;
  };
  const onLeave = () => {
    if (ref.current) ref.current.style.transform = "";
  };

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={`transition-transform duration-300 ease-out will-change-transform ${className}`}
      style={{ transformStyle: "preserve-3d" }}
    >
      {children}
    </div>
  );
}

export default function Payload() {
  const [active, setActive] = useState<Project | null>(null);

  return (
    <section id="projects" className="relative overflow-clip py-28">
      <LazyVideo
        src="/media/v3-orbital-earth.mp4"
        poster="/media/poster-orbital.webp"
        className="absolute inset-0 h-full w-full object-cover opacity-25"
      />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,var(--ink-deep),transparent_25%,transparent_75%,var(--ink-deep))]" />

      <div className="relative mx-auto max-w-6xl px-5">
        <p className="eyebrow reveal">MY PROJECTS // ALWAYS ADDING MORE</p>
        <h2 className="display reveal mt-4 max-w-2xl text-4xl md:text-5xl">
          Things I&apos;ve <span className="foil-text">built.</span>
        </h2>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => (
            <TiltCard key={p.slug} className={`reveal ${p.flagship ? "sm:col-span-2 sm:row-span-2" : ""}`}>
              <button
                type="button"
                onClick={() => setActive(p)}
                className="group relative block h-full w-full cursor-pointer overflow-hidden rounded-[3px] border border-[var(--hairline)] bg-[var(--ink-raised)] text-left transition-colors hover:border-[rgba(224,164,60,0.55)]"
              >
                <div className={`overflow-hidden ${p.flagship ? "aspect-[4/4.4]" : "aspect-[4/3]"}`}>
                  <img
                    src={p.image}
                    alt={`${p.name} — ${p.kind}`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                </div>
                <div className="space-y-2 p-5">
                  <p className="mono-label text-[var(--kapton)]">{p.label}</p>
                  <div className="flex items-center gap-3">
                    {p.logo && (
                      <img
                        src={p.logo}
                        alt={`${p.name} logo`}
                        loading="lazy"
                        className="h-8 w-auto min-w-8 max-w-24 shrink-0 rounded-sm bg-white/95 object-contain p-0.5"
                      />
                    )}
                    <h3 className="display text-xl">{p.name}</h3>
                  </div>
                  <p className="mono-label text-[var(--signal)]/80">{p.kind}</p>
                  <p className="pt-1 text-sm leading-relaxed text-[var(--lunar)]/90">{p.description}</p>
                  <p className="mono-label pt-2 text-[var(--signal)] transition-colors group-hover:text-[var(--kapton-hot)]">
                    Open dossier →
                  </p>
                </div>
                {p.flagship && (
                  <span className="mono-label absolute right-4 top-4 rounded-sm bg-[rgba(224,164,60,0.15)] px-2 py-1 text-[var(--kapton-hot)]">
                    EST. 2016 · FOUNDED AT 16
                  </span>
                )}
              </button>
            </TiltCard>
          ))}
        </div>
      </div>

      {active && <ProjectModal project={active} onClose={() => setActive(null)} />}
    </section>
  );
}
