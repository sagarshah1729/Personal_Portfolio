import Image from "next/image";
import { community, education, recognition } from "@/data/content";

export default function About() {
  return (
    <section id="about" className="section bg-tint">
      <div className="wrap">
        <p className="eyebrow reveal">Education and community</p>
        <h2 className="display reveal mt-5 max-w-3xl text-4xl text-ink md:text-6xl">
          Engineer by training. Builder by habit.
        </h2>

        <div className="mt-14 grid gap-5 lg:grid-cols-2">
          <div className="space-y-5">
            {education.map((e, i) => (
              <article key={e.degree} className="card spot reveal p-7 md:p-8" style={{ "--d": `${i * 110}ms` } as React.CSSProperties}>
                <div className="flex items-start justify-between gap-4">
                  <h3 className="display text-2xl text-ink md:text-3xl">{e.degree}</h3>
                  <span className="shrink-0 rounded-full bg-ink px-3 py-1 text-xs font-bold text-white">{e.dates}</span>
                </div>
                <p className="mt-3 font-medium text-body">{e.school}</p>
                <p className="mt-2 text-sm text-muted">{e.status}</p>
              </article>
            ))}

            <article className="card spot reveal p-7 md:p-8" style={{ "--d": "220ms" } as React.CSSProperties}>
              <h3 className="text-sm font-bold tracking-[0.14em] text-gold-deep uppercase">Recognition</h3>
              <ul className="mt-4 space-y-2.5">
                {recognition.map((r) => (
                  <li key={r} className="relative pl-5 font-medium text-ink before:absolute before:top-[0.6em] before:left-0 before:h-1.5 before:w-1.5 before:rounded-full before:bg-gold">
                    {r}
                  </li>
                ))}
              </ul>
            </article>
          </div>

          <article className="card reveal overflow-hidden" style={{ "--d": "140ms" } as React.CSSProperties}>
            <div className="reveal-img zoom relative aspect-[4/3] overflow-hidden">
              <Image src="/media/sgs-team.webp" alt="The Surat Global Shapers hub team" fill sizes="(min-width: 1024px) 40vw, 92vw" className="object-cover" />
            </div>
            <ul className="divide-y divide-line">
              {community.map((c) => (
                <li key={c.title} className="flex items-center gap-5 p-6 md:px-8">
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-line bg-white">
                    <Image src={c.logo} alt="" width={56} height={56} className="h-full w-full object-contain" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="display text-xl text-ink">{c.title}</h3>
                    <p className="mt-0.5 text-sm text-muted">{c.org}</p>
                    <p className="mt-1 text-sm font-bold text-gold-deep">{c.dates}</p>
                  </div>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}
