"use client";

import { projectPage } from "@/content/work";
import type { Project } from "@/types";
import gsap from "gsap";
import { useEffect, useRef } from "react";
import { useWaterSurface } from "../water/Water";

// The one image that owns the sheet: the desktop screenshot, registered as a
// water surface. It surfaces once, when it scrolls into view (0.42s, power3.out).
// Without the water (phones, reduced motion, no WebGL) the DOM image simply
// shows. The phone screenshot sits beside it, still.
export default function ProjectFigure({ project }: { project: Project & { images: NonNullable<Project["images"]> } }) {
  const slot = useRef<HTMLDivElement>(null);
  const { images, title } = project;
  const handle = useWaterSurface(slot, "image", images.desktop);

  useEffect(() => {
    const el = slot.current;
    if (!el) return;
    const h = handle.current;
    const state = { progress: 0 };
    const surface = () => {
      if (h.surface) h.surface.progress = state.progress;
      h.wake();
    };
    const mm = gsap.matchMedia();
    let io: IntersectionObserver | null = null;

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      io = new IntersectionObserver(
        (entries) => {
          if (!entries.some((e) => e.isIntersecting)) return;
          io?.disconnect();
          gsap.to(state, { progress: 1, duration: 0.42, ease: "power3.out", onUpdate: surface });
        },
        { rootMargin: "0px 0px -15% 0px" }
      );
      io.observe(el);
      return () => io?.disconnect();
    });
    mm.add("(prefers-reduced-motion: reduce)", () => {
      state.progress = 1;
      surface();
    });

    return () => {
      io?.disconnect();
      mm.revert();
    };
  }, [handle]);

  return (
    <figure className="project-figure">
      <div className="project-shots">
        <div ref={slot} className="project-shot-desktop" data-water-surface data-lens="">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={images.desktop} alt={images.alt} width={1440} height={900} decoding="async" />
        </div>
        {images.mobile ? (
          <div className="project-shot-mobile">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={images.mobile}
              alt={projectPage.mobileAlt(title)}
              width={390}
              height={844}
              loading="lazy"
              decoding="async"
            />
          </div>
        ) : null}
      </div>
      <figcaption className="project-figure-cap">{projectPage.caption(title)}</figcaption>
    </figure>
  );
}
