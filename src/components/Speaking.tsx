import Image from "next/image";
import { site, speaking } from "@/data/content";
import { ArrowUpRight } from "./Icons";

// Rows of 2, 3 and 3: a wide lead photo beside a tall one, then two rows of three.
const SPANS = [
  "md:col-span-7 aspect-[3/2] md:aspect-auto md:min-h-[30rem]",
  "md:col-span-5 aspect-[4/5] md:aspect-auto md:min-h-[30rem]",
  "md:col-span-4 aspect-[4/3]",
  "md:col-span-4 aspect-[4/3]",
  "md:col-span-4 aspect-[4/3]",
  "md:col-span-4 aspect-[16/10]",
  "md:col-span-4 aspect-[16/10]",
  "md:col-span-4 aspect-[16/10]",
];

export default function Speaking() {
  return (
    <section id="speaking" className="on-dark section overflow-clip bg-ink-deep text-white">
      <div
        className="absolute inset-0"
        aria-hidden="true"
        style={{ background: "radial-gradient(50rem 30rem at 10% 0%, rgba(224,164,60,0.14), transparent 60%)" }}
      />
      <div className="wrap relative">
        <p className="eyebrow reveal">Speaking</p>
        <div className="mt-5 grid items-end gap-8 lg:grid-cols-[1fr_1fr]">
          <h2 className="display reveal text-4xl md:text-6xl">
            10+ talks, <span className="gold-text">and counting.</span>
          </h2>
          <div className="reveal" style={{ "--d": "120ms" } as React.CSSProperties}>
            <p className="max-w-lg text-lg leading-relaxed text-mist">{speaking.body}</p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {speaking.topics.map((t) => (
                <li key={t} className="chip">
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 grid gap-4 md:grid-cols-12">
          {speaking.photos.map((p, i) => (
            <figure
              key={p.src}
              className={`talk reveal-img group relative overflow-hidden rounded-2xl bg-ink-soft ${SPANS[i]}`}
              style={{ "--d": `${(i % 3) * 120}ms` } as React.CSSProperties}
            >
              <Image
                src={p.src}
                alt={p.alt}
                fill
                sizes="(min-width: 768px) 50vw, 92vw"
                className="object-cover"
                style={{ objectPosition: p.pos }}
              />
              <span className="talk-tone" aria-hidden="true" />
              <span className="talk-frame" aria-hidden="true" />
              <span className="display absolute top-4 left-5 text-sm tracking-[0.2em] text-gold-hot" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              {p.caption && (
                <figcaption className="absolute inset-x-0 bottom-0 flex items-center gap-3 px-5 pb-4 text-sm font-medium text-white">
                  <span className="h-px w-6 bg-gold transition-all duration-500 group-hover:w-10" />
                  {p.caption}
                </figcaption>
              )}
            </figure>
          ))}
        </div>

        <div className="reveal mt-12 flex flex-wrap items-center justify-between gap-6 rounded-[1.25rem] border border-white/10 bg-white/[0.04] p-7 md:p-9">
          <p className="display max-w-xl text-2xl md:text-3xl">Planning an event on AI, CI/CD or Android?</p>
          <a href={`mailto:${site.email}?subject=Speaking invitation`} className="btn btn-gold magnetic">
            Invite me to speak <ArrowUpRight />
          </a>
        </div>
      </div>
    </section>
  );
}
