import { nav, site } from "@/data/content";
import { ArrowUpRight, BrandIcon, Download } from "./Icons";

const SOCIALS = [
  { icon: "linkedin", label: "LinkedIn", href: site.linkedin },
  { icon: "github", label: "GitHub", href: site.github },
  { icon: "instagram", label: "Instagram", href: site.instagram },
  { icon: "telegram", label: "Telegram", href: site.telegram },
];

export default function Contact() {
  return (
    <section id="contact" className="on-dark relative overflow-clip bg-ink-deep text-white">
      <div
        className="absolute inset-0"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(56rem 34rem at 50% 115%, rgba(224,164,60,0.22), transparent 62%), linear-gradient(180deg, #070b14, #0b1424)",
        }}
      />
      <div className="wrap relative pt-28 md:pt-36">
        <p className="eyebrow reveal">Contact</p>
        <h2 className="display reveal mt-6 text-[clamp(2.6rem,8vw,6.5rem)]">
          Let&apos;s build something
          <br />
          <span className="gold-text">that ships.</span>
        </h2>
        <p className="reveal mt-7 max-w-xl text-lg leading-relaxed text-mist" style={{ "--d": "100ms" } as React.CSSProperties}>
          Talk to me about build and release engineering, DevOps and AI tooling, or a speaking invitation.
        </p>

        <div className="reveal mt-10 flex flex-wrap gap-4" style={{ "--d": "180ms" } as React.CSSProperties}>
          <a href={`mailto:${site.email}`} className="btn btn-gold magnetic !px-8 !py-4 !text-base">
            {site.email} <ArrowUpRight />
          </a>
          <a href={site.resumeUrl} download className="btn btn-ghost magnetic !px-8 !py-4 !text-base">
            Download resume <Download />
          </a>
        </div>

        <ul className="reveal mt-12 flex flex-wrap gap-3" style={{ "--d": "260ms" } as React.CSSProperties}>
          {SOCIALS.map((s) => (
            <li key={s.icon}>
              <a
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-full border border-white/15 px-5 py-3 text-sm font-medium text-mist transition-colors hover:border-gold hover:text-gold-hot"
              >
                <BrandIcon name={s.icon} className="h-4 w-4" />
                {s.label}
              </a>
            </li>
          ))}
        </ul>

        <footer className="mt-24 flex flex-col gap-5 border-t border-white/10 py-8 md:flex-row md:items-center md:justify-between">
          <p className="display text-lg">
            Sagar Shah<span className="text-gold">.</span>
            <span className="ml-3 font-[family-name:var(--font-body)] text-sm font-normal text-mist/70">
              {site.role}, {site.location}
            </span>
          </p>
          <nav className="flex flex-wrap gap-x-6 gap-y-2" aria-label="Footer">
            {nav.map((n) => (
              <a key={n.href} href={n.href} className="link-underline text-sm text-mist/80 hover:text-white">
                {n.label}
              </a>
            ))}
          </nav>
          <p className="text-sm text-mist/60">© {new Date().getFullYear()} Sagar Shah</p>
        </footer>
      </div>
    </section>
  );
}
