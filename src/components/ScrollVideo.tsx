"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Scroll-scrubbed video: the section pins and scrolling drives
 * video.currentTime, so the footage plays exactly as fast as you scroll.
 * currentTime is eased toward the scroll target each frame to smooth seeks.
 * Fallback (no JS): the video simply autoplays once.
 */
export default function ScrollVideo({
  src,
  poster,
  length = "+=250%",
  children,
}: {
  src: string;
  poster: string;
  length?: string;
  children?: ReactNode;
}) {
  const section = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = section.current;
    const v = video.current;
    if (!el || !v) return;

    // Scrubbing owns playback
    v.pause();
    v.currentTime = 0;
    v.preload = "auto";
    try {
      v.load();
    } catch {}

    let target = 0;
    let raf = 0;
    const tick = () => {
      // Never queue a new seek while one is in flight — stacked seeks are
      // what makes scrubbing stutter, especially on slower decoders.
      if (v.readyState >= 2 && !v.seeking) {
        const dt = target - v.currentTime;
        if (Math.abs(dt) > 0.02) v.currentTime += dt * 0.35;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const st = ScrollTrigger.create({
      trigger: el,
      start: "top top",
      end: length,
      pin: true,
      anticipatePin: 1,
      onUpdate: (self) => {
        const d = v.duration;
        if (d && isFinite(d)) target = self.progress * Math.max(d - 0.08, 0);
      },
    });

    return () => {
      cancelAnimationFrame(raf);
      st.kill();
    };
  }, [length]);

  return (
    <section ref={section} className="relative h-svh overflow-clip">
      <video
        ref={video}
        src={src}
        poster={poster}
        muted
        playsInline
        autoPlay
        loop={false}
        preload="auto"
        aria-hidden="true"
        tabIndex={-1}
        className="absolute inset-0 h-full w-full object-cover"
      />
      {children}
    </section>
  );
}
