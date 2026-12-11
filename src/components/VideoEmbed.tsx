"use client";

import { useState } from "react";
import Image from "next/image";

/** Shows a poster with a play button; the YouTube player only loads after a click. */
export default function VideoEmbed({ id, title, poster }: { id: string; title: string; poster: string }) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="relative aspect-video overflow-hidden rounded-[1rem] border border-white/15 bg-black shadow-[0_40px_80px_-30px_rgba(0,0,0,0.7)]">
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          className="absolute inset-0 h-full w-full"
        />
      ) : (
        <button type="button" onClick={() => setPlaying(true)} className="group absolute inset-0 block w-full cursor-pointer" aria-label={`Play video: ${title}`}>
          <Image src={poster} alt="" fill sizes="(min-width: 1024px) 40vw, 90vw" className="object-cover transition-transform duration-[1200ms] group-hover:scale-105" />
          <span className="absolute inset-0 bg-gradient-to-t from-ink-deep/85 via-ink-deep/10 to-transparent" />
          <span className="absolute top-1/2 left-1/2 flex h-14 w-14 -translate-x-1/2 sm:h-20 sm:w-20 -translate-y-1/2 items-center justify-center rounded-full bg-gold text-ink-deep shadow-[0_0_0_10px_rgba(224,164,60,0.25)] transition-transform duration-300 group-hover:scale-110">
            <svg viewBox="0 0 24 24" className="ml-1 h-6 w-6 fill-current sm:h-8 sm:w-8" aria-hidden="true">
              <path d="M8 5v14l11-7z" />
            </svg>
          </span>
          <span className="absolute inset-x-0 bottom-0 px-5 pb-4 text-left text-sm font-medium text-white">{title}</span>
        </button>
      )}
    </div>
  );
}
