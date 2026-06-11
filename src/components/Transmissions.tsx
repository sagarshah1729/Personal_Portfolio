"use client";

import LazyVideo from "./LazyVideo";
import { site, speaking } from "@/data/content";

export default function Transmissions() {
  return (
    <section id="speaking" className="relative overflow-clip py-28">
      <LazyVideo
        src="/media/v4-signal-aurora.mp4"
        poster="/media/poster-aurora.webp"
        className="absolute inset-0 h-full w-full object-cover opacity-20"
      />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,var(--ink-deep),rgba(7,11,20,0.5)_35%,rgba(7,11,20,0.5)_65%,var(--ink-deep))]" />

      <div className="relative mx-auto max-w-6xl px-5">
        <p className="eyebrow reveal">PUBLIC SPEAKING // OPEN TO INVITES</p>
        <h2 className="display reveal mt-4 max-w-2xl text-4xl md:text-5xl">
          Experienced <span className="foil-text">public speaker.</span>
        </h2>

        <div className="mt-14 grid items-start gap-10 lg:grid-cols-[1.1fr_1fr]">
          <div className="reveal relative">
            <div className="radio-ring" />
            <div className="radio-ring" style={{ animationDelay: "1.6s" }} />
            <img
              src="/media/photo-speaking.webp"
              alt="Sagar Shah speaking on stage"
              loading="lazy"
              className="w-full rounded-[6px] border border-[var(--hairline)] object-cover"
            />
          </div>

          <div>
            <p className="reveal text-lg leading-relaxed text-[var(--lunar)]">{speaking.body}</p>

            <p className="mono-label reveal mt-8 text-[var(--signal)]">TOPICS I SPEAK ON</p>
            <div className="reveal mt-4 flex flex-wrap gap-2">
              {speaking.topics.map((t) => (
                <span
                  key={t}
                  className="mono-label rounded-full border border-[var(--hairline)] px-3 py-1.5 text-[var(--lunar)]"
                >
                  {t}
                </span>
              ))}
            </div>

            <a href={`mailto:${site.email}?subject=Speaking invitation`} className="btn-ghost reveal mt-9">
              Invite me to speak
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
