import { impact, marquee } from "@/data/content";

export default function Impact() {
  const loop = [...marquee, ...marquee];
  return (
    <section className="on-dark relative overflow-clip bg-ink-deep text-white" aria-label="Impact in numbers">
      <div className="border-y border-white/10 py-7" aria-hidden="true">
        <div className="marquee">
          {loop.map((m, i) => (
            <span key={i} className={`display px-7 text-4xl uppercase md:text-6xl ${i % 2 ? "outline-text" : "text-white/90"}`}>
              {m}
              <span className="pl-14 text-gold">/</span>
            </span>
          ))}
        </div>
      </div>

      <div className="wrap grid gap-px py-20 sm:grid-cols-2 lg:grid-cols-4">
        {impact.map((s, i) => (
          <div key={s.label} className="reveal border-l border-white/10 py-4 pl-7" style={{ "--d": `${i * 100}ms` } as React.CSSProperties}>
            <p className="display text-6xl text-gold-hot md:text-7xl">
              <span data-count={s.value}>0</span>
              {s.suffix}
              {s.unit && <span className="ml-2 text-2xl text-white">{s.unit}</span>}
            </p>
            <p className="mt-4 max-w-[15rem] leading-relaxed text-mist">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
