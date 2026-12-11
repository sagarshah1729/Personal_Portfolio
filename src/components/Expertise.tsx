import { fullstack, pillars } from "@/data/content";

export default function Expertise() {
  return (
    <section id="expertise" className="section bg-white">
      <div className="wrap">
        <p className="eyebrow reveal">Expertise</p>
        <div className="mt-5 grid items-end gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <h2 className="display reveal text-4xl text-ink md:text-6xl">
            One niche,
            <br />
            three layers.
          </h2>
          <p className="reveal max-w-lg text-lg leading-relaxed text-muted" style={{ "--d": "120ms" } as React.CSSProperties}>
            Most engineers pick the platform, the pipeline or the tooling. I work across all three, which is where
            release engineering actually gets faster.
          </p>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {pillars.map((p, i) => (
            <article key={p.title} className="card spot reveal overflow-hidden p-8" style={{ "--d": `${i * 110}ms` } as React.CSSProperties}>
              <p className="display text-sm tracking-[0.2em] text-gold-deep">{p.num}</p>
              <h3 className="display mt-5 text-3xl text-ink">{p.title}</h3>
              <p className="mt-3 font-medium text-ink">{p.lead}</p>
              <p className="mt-2 leading-relaxed text-muted">{p.body}</p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {p.tools.map((t) => (
                  <li key={t} className="chip">
                    {t}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <article className="on-dark spot reveal relative mt-5 overflow-hidden rounded-[1.25rem] bg-ink p-8 text-white md:p-10">
          <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-gold/20 blur-3xl" aria-hidden="true" />
          <div className="relative grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:items-center">
            <div>
              <p className="display text-sm tracking-[0.2em] text-gold-hot">04</p>
              <h3 className="display mt-5 text-3xl">{fullstack.title}</h3>
              <p className="mt-3 max-w-md leading-relaxed text-mist">{fullstack.body}</p>
            </div>
            <ul className="flex flex-wrap gap-2 lg:justify-end">
              {fullstack.tools.map((t) => (
                <li key={t} className="chip">
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </article>
      </div>
    </section>
  );
}
