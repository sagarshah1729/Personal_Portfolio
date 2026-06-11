"use client";

import { useEffect, useRef } from "react";
import { site, stats } from "@/data/content";

export default function Crew() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Count-up when the stats strip enters view
    const el = ref.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        el.querySelectorAll<HTMLElement>("[data-count]").forEach((n) => {
          const target = Number(n.dataset.count);
          if (reduced) {
            n.textContent = String(target);
            return;
          }
          const t0 = performance.now();
          const tick = (t: number) => {
            const p = Math.min((t - t0) / 1200, 1);
            n.textContent = String(Math.round(target * (1 - Math.pow(1 - p, 3))));
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        });
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section id="crew" className="relative py-28">
      <div className="mx-auto max-w-6xl px-5">
        <p className="eyebrow reveal">ABOUT ME</p>

        <div className="mt-10 grid items-start gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="reveal space-y-5">
            <img
              src="/media/photo-portrait.webp"
              alt="Portrait of Sagar Shah"
              loading="lazy"
              className="w-full max-w-sm rounded-[6px] border border-[var(--hairline)] object-cover"
            />
            <img
              src="/media/photo-working.webp"
              alt="Sagar Shah at work, lit by code on a monitor"
              loading="lazy"
              className="hidden w-full max-w-sm rounded-[6px] border border-[var(--hairline)] object-cover lg:block"
            />
          </div>

          <div>
            <h2 className="display reveal text-4xl leading-tight md:text-5xl">
              Everyone said pick one — the rockets or the code.{" "}
              <span className="foil-text whitespace-nowrap">I never did.</span>
            </h2>
            <div className="reveal mt-7 max-w-xl space-y-5 leading-relaxed text-[var(--lunar)]">
              <p>
                At 16 I built Cosmic-OS, my own custom Android operating system. Then I went and got an aerospace engineering
                degree — and spent my university years programming sounding rockets, satellite systems and nozzle
                control instead of choosing between the two loves.
              </p>
              <p>
                That refusal became my career: today I run Android build &amp; release engineering at Logitech,
                after years shipping chipset releases at Qualcomm and CI/CD infrastructure at Esper. On the side, I
                architect complete products — websites, platforms, AI systems — for businesses that need someone
                who can hold the whole machine in their head.
              </p>
              <p className="text-[var(--white)]">
                Specialists go deep. I go end-to-end — and I&apos;ve found that&apos;s what shipping actually takes.
              </p>
            </div>

            <div ref={ref} className="reveal mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-[3px] border border-[var(--hairline)] bg-[var(--hairline)] sm:grid-cols-4">
              <div className="bg-[var(--ink-raised)] p-5">
                <p className="mono-label text-[var(--signal)]">LOCATION</p>
                <p className="display mt-1 text-lg">{site.location.toUpperCase()}</p>
              </div>
              {stats.map((s) => (
                <div key={s.label} className="bg-[var(--ink-raised)] p-5">
                  <p className="mono-label text-[var(--signal)]">{s.label}</p>
                  <p className="display mt-1 text-xl">
                    <span data-count={s.value}>0</span>
                    {s.suffix}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
