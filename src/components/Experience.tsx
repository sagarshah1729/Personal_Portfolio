"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { jobs, site } from "@/data/content";
import { Download } from "./Icons";

gsap.registerPlugin(ScrollTrigger);

export default function Experience() {
  const list = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = list.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      // The gold line draws down the timeline as you scroll through it
      gsap.to(".tl-fill", { scaleY: 1, ease: "none", scrollTrigger: { trigger: el, start: "top 65%", end: "bottom 65%", scrub: 0.4 } });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section id="experience" className="section bg-tint">
      <div className="wrap grid gap-14 lg:grid-cols-[0.75fr_1.6fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="eyebrow reveal">Experience</p>
          <h2 className="display reveal mt-5 text-4xl text-ink md:text-6xl">
            Five years of shipping.
          </h2>
          <p className="reveal mt-6 max-w-sm text-lg leading-relaxed text-muted" style={{ "--d": "100ms" } as React.CSSProperties}>
            From CI/CD for custom Android at Esper, to Qualcomm chipset releases, to leading Android release
            management at Logitech.
          </p>
          <a href={site.resumeUrl} download className="btn btn-ink magnetic reveal mt-8" style={{ "--d": "180ms" } as React.CSSProperties}>
            Download resume <Download />
          </a>
        </div>

        <div ref={list} className="relative pl-8 md:pl-12">
          <div className="tl-track" aria-hidden="true">
            <div className="tl-fill" />
          </div>
          <ol className="space-y-8">
          {jobs.map((job) => (
            <li key={job.company} className="relative">
              <span className="tl-dot -ml-8 md:-ml-12" aria-hidden="true" />
              <article className="card spot reveal p-7 md:p-9">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <h3 className="display text-3xl text-ink">{job.company}</h3>
                    <p className="mt-1 text-sm text-muted">{job.location}</p>
                  </div>
                  <div className="flex gap-2">
                    {job.logos.map((l) => (
                      <span key={l.src} className="flex h-12 items-center rounded-xl border border-line bg-white px-3">
                        <Image src={l.src} alt={l.alt} width={110} height={44} className="h-8 w-auto object-contain" />
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-5 space-y-1.5">
                  {job.roles.map((r) => (
                    <p key={r.title} className="flex flex-wrap items-baseline justify-between gap-x-4">
                      <span className="font-bold text-gold-deep">{r.title}</span>
                      <span className="text-sm font-medium text-muted">{r.dates}</span>
                    </p>
                  ))}
                  {job.note && <p className="text-sm text-muted italic">{job.note}</p>}
                </div>

                <ul className="mt-5 space-y-2.5">
                  {job.bullets.map((b) => (
                    <li key={b} className="relative pl-5 leading-relaxed text-body before:absolute before:top-[0.68em] before:left-0 before:h-1.5 before:w-1.5 before:rounded-full before:bg-gold">
                      {b}
                    </li>
                  ))}
                </ul>

                <ul className="mt-6 flex flex-wrap gap-2 border-t border-line pt-5">
                  {job.tools.map((t) => (
                    <li key={t} className="chip">
                      {t}
                    </li>
                  ))}
                </ul>
              </article>
            </li>
          ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
