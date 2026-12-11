import Image from "next/image";
import { cosmic, projects } from "@/data/content";
import { ArrowUpRight } from "./Icons";
import VideoEmbed from "./VideoEmbed";
import LoopVideo from "./LoopVideo";

export default function Projects() {
  return (
    <section id="projects" className="section bg-white">
      <div className="wrap">
        <p className="eyebrow reveal">Side projects</p>
        <div className="mt-5 grid items-end gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <h2 className="display reveal text-4xl text-ink md:text-6xl">
            Built to learn.
            <br />
            Shipped for real.
          </h2>
          <p className="reveal max-w-lg text-lg leading-relaxed text-muted" style={{ "--d": "120ms" } as React.CSSProperties}>
            Outside my day job I take ideas from zero to one. These are side projects, built for learning, and every
            one of them is live.
          </p>
        </div>

        {/* Cosmic-OS: where it started */}
        <article className="on-dark spot reveal relative mt-14 overflow-hidden rounded-[1.5rem] bg-ink text-white">
          <div className="absolute -top-40 right-0 h-[32rem] w-[32rem] rounded-full bg-[#7c5cff]/20 blur-3xl" aria-hidden="true" />
          <div className="absolute -bottom-40 -left-24 h-80 w-80 rounded-full bg-[#ff3d8b]/12 blur-3xl" aria-hidden="true" />

          <div className="relative grid gap-12 p-7 md:p-12 lg:grid-cols-[1fr_1fr] lg:items-center">
            <div>
              <div className="flex items-center gap-4">
                <span className="flex h-14 w-14 items-center justify-center overflow-hidden rounded-2xl bg-white">
                  <Image src={cosmic.logo} alt="Cosmic-OS logo" width={56} height={56} className="h-10 w-10 object-contain" />
                </span>
                <p className="text-sm font-medium text-mist">
                  {cosmic.kind} <span className="mx-1.5 text-gold">/</span> {cosmic.dates}
                </p>
              </div>
              <h3 className="display mt-6 text-4xl md:text-6xl">{cosmic.name}</h3>
              <p className="mt-4 max-w-md leading-relaxed text-mist">{cosmic.body}</p>

              <dl className="mt-8 grid max-w-md grid-cols-3 gap-4">
                {cosmic.stats.map((s) => (
                  <div key={s.label} className="border-l border-white/15 pl-3 sm:pl-4">
                    <dd className="display text-2xl text-gold-hot sm:text-3xl">{s.value}</dd>
                    <dt className="mt-1 text-sm text-mist">{s.label}</dt>
                  </div>
                ))}
              </dl>

              <ul className="mt-7 flex flex-wrap gap-2">
                {cosmic.releases.map((r) => (
                  <li key={r} className="chip">
                    {r}
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-sm text-mist">{cosmic.note}</p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a href={cosmic.url} target="_blank" rel="noopener noreferrer" className="btn btn-gold magnetic !py-3">
                  Project site <ArrowUpRight />
                </a>
                <a href={cosmic.github} target="_blank" rel="noopener noreferrer" className="btn btn-ghost magnetic !py-3">
                  GitHub <ArrowUpRight />
                </a>
              </div>
            </div>

            {/* Three phones: real screenshots either side of a live screen recording */}
            <div className="phones group">
              <div className="phones-row">
                <div className="phone phone-side phone-left">
                  <Image src={cosmic.phones.left.src} alt={cosmic.phones.left.alt} width={590} height={1280} sizes="200px" />
                </div>
                <div className="phone phone-main">
                  <LoopVideo src={cosmic.clip.src} poster={cosmic.clip.poster} label={cosmic.clip.label} />
                </div>
                <div className="phone phone-side phone-right">
                  <Image src={cosmic.phones.right.src} alt={cosmic.phones.right.alt} width={590} height={1280} sizes="200px" />
                </div>
              </div>
              <p className="mt-6 flex items-center justify-center gap-2 text-sm text-mist">
                <span className="pulse-dot" aria-hidden="true" />
                {cosmic.clip.caption}
              </p>
            </div>
          </div>

          <div className="relative border-t border-white/10 p-7 md:p-12">
            <p className="eyebrow">From the releases</p>
            <div className="mt-6 grid grid-cols-2 gap-4 lg:flex">
              <div className="col-span-2 lg:min-w-0" style={{ flex: `${16 / 9} 1 0` }}>
                <VideoEmbed {...cosmic.video} />
              </div>
              {cosmic.gallery.map((g, i) => (
                <figure
                  key={g.src}
                  className={`zoom relative overflow-hidden rounded-[1rem] border border-white/15 bg-black lg:min-w-0 ${i === 0 ? "col-span-2" : ""}`}
                  style={{ flex: `${g.ratio} 1 0`, aspectRatio: g.ratio }}
                >
                  <Image src={g.src} alt={g.alt} fill sizes="(min-width: 1024px) 22vw, 90vw" className="object-cover" />
                  <figcaption className="absolute bottom-3 left-3 rounded-full bg-ink-deep/80 px-3 py-1 text-xs font-medium text-white backdrop-blur">
                    {g.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </article>

        <div className="mt-5 grid gap-5 md:grid-cols-2">
          {projects.map((p, i) => (
            <a
              key={p.name}
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              className="card spot reveal group block overflow-hidden p-5 md:p-6"
              style={{ "--d": `${(i % 2) * 110}ms` } as React.CSSProperties}
            >
              {p.store ? (
                <div className="browser zoom">
                  <div className="browser-bar !gap-2.5 !py-2">
                    <Image src={p.store.icon} alt="" width={28} height={28} className="h-7 w-7 rounded-md" />
                    <span className="!ml-0 font-bold text-ink">{p.name}</span>
                    <span className="!ml-auto">{p.store.meta}</span>
                  </div>
                  <div className="grid aspect-[16/10] grid-cols-3 overflow-hidden bg-[#6b0f24]">
                    {p.store.screens.map((src) => (
                      <div key={src} className="relative">
                        <Image src={src} alt={`${p.name} app screenshot from Google Play`} fill sizes="(min-width: 768px) 12vw, 30vw" className="object-cover object-top" />
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="browser zoom">
                  <div className="browser-bar">
                    <i />
                    <i />
                    <i />
                    <span>{p.domain}</span>
                  </div>
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image src={p.image} alt={`${p.name} website`} fill sizes="(min-width: 768px) 36vw, 90vw" className="object-cover object-top" />
                  </div>
                </div>
              )}
              <div className="mt-6 flex items-start justify-between gap-4 px-1">
                <div>
                  <p className="text-sm font-bold tracking-[0.14em] text-gold-deep uppercase">{p.kind}</p>
                  <h3 className="display mt-2 text-3xl text-ink">{p.name}</h3>
                </div>
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line text-ink transition-all duration-300 group-hover:rotate-45 group-hover:border-gold group-hover:bg-gold">
                  <ArrowUpRight />
                </span>
              </div>
              <p className="mt-3 px-1 leading-relaxed text-muted">{p.body}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
