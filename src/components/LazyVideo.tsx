"use client";

import { useEffect, useRef } from "react";

/**
 * Background video: autoplays natively (muted/inline), pauses while
 * off-screen to save battery, resumes on re-entry.
 * once: play a single time and hold the final frame.
 */
export default function LazyVideo({
  src,
  poster,
  className = "",
  loop = true,
  once = false,
  eager = false,
}: {
  src: string;
  poster: string;
  className?: string;
  loop?: boolean;
  once?: boolean;
  eager?: boolean;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const played = useRef(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          if (once && played.current) return;
          v.play().catch(() => {});
          played.current = true;
        } else if (!once) {
          v.pause();
        }
      },
      { rootMargin: "160px" }
    );
    io.observe(v);
    return () => io.disconnect();
  }, [once]);

  return (
    <video
      ref={ref}
      className={className}
      src={src}
      poster={poster}
      autoPlay
      muted
      playsInline
      loop={loop && !once}
      preload={eager ? "auto" : "metadata"}
      aria-hidden="true"
      tabIndex={-1}
    />
  );
}
