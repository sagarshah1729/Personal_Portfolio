"use client";

import { useEffect } from "react";
import type { Project } from "@/data/content";

/**
 * Mission-dossier overlay for a single project. Rendered above everything
 * except the cursor ring; `data-lenis-prevent` keeps Lenis from hijacking
 * scroll inside the panel while <html> overflow is locked behind it.
 */
export default function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[90] grid place-items-center p-4 md:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={project.name}
    >
      <button
        aria-label="Close"
        onClick={onClose}
        className="absolute inset-0 cursor-default bg-[rgba(7,11,20,0.82)] backdrop-blur-sm"
      />
      <div
        data-lenis-prevent
        className="modal-pop module relative max-h-[88svh] w-full max-w-3xl overflow-y-auto p-7 md:p-10"
      >
        <button
          onClick={onClose}
          aria-label="Close project details"
          className="mono-label absolute right-5 top-5 z-10 rounded-sm border border-[var(--hairline)] px-3 py-2 text-[var(--lunar)] transition-colors hover:border-[var(--kapton)] hover:text-[var(--kapton-hot)]"
        >
          ESC ✕
        </button>

        <div className="flex items-center gap-5 pr-20">
          {project.logo && (
            <img
              src={project.logo}
              alt={`${project.name} logo`}
              className="h-16 w-auto min-w-16 max-w-44 shrink-0 rounded-sm bg-white/95 object-contain p-1.5"
            />
          )}
          <div>
            <p className="mono-label text-[var(--kapton)]">{project.label}</p>
            <h3 className="display mt-1 text-2xl md:text-3xl">{project.name}</h3>
            <p className="mono-label mt-1 text-[var(--signal)]/80">{project.kind}</p>
          </div>
        </div>

        <div className="mt-6 space-y-4">
          {project.about.map((p) => (
            <p key={p} className="leading-relaxed text-[var(--lunar)]">
              {p}
            </p>
          ))}
        </div>

        {project.highlights && (
          <ul className="mt-6 space-y-2">
            {project.highlights.map((h) => (
              <li key={h} className="flex gap-3 text-sm leading-relaxed text-[var(--lunar)]/90">
                <span className="mt-[3px] text-[var(--kapton)]">◆</span>
                {h}
              </li>
            ))}
          </ul>
        )}

        {project.gallery && (
          <div className={`mt-7 grid gap-3 ${project.gallery.length > 1 ? "sm:grid-cols-3" : ""}`}>
            {project.gallery.map((g) => (
              <img
                key={g.src}
                src={g.src}
                alt={g.alt}
                loading="lazy"
                className="w-full rounded-sm border border-[var(--hairline)] object-cover"
              />
            ))}
          </div>
        )}

        {project.links && (
          <div className="mt-8 flex flex-wrap gap-3">
            {project.links.map((l, i) => (
              <a
                key={l.href}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`${i === 0 ? "btn-kapton" : "btn-ghost"} !px-5 !py-3 text-[0.7rem]`}
              >
                {l.label} ↗
              </a>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
