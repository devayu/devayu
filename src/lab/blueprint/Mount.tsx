"use client";

import { useEffect } from "react";

// Runs the room: marks the document for its page-level styles, and arms the sheets below the fold
// so each is drawn in when you reach it. There is no music in this room: drawing offices are quiet.
export default function Mount() {
  useEffect(() => {
    const root = document.documentElement;
    root.dataset.world = "blueprint";
    let io: IntersectionObserver | null = null;
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (!e.isIntersecting) continue;
            (e.target as HTMLElement).dataset.reveal = "in";
            io?.unobserve(e.target);
          }
        },
        { rootMargin: "0px 0px -18% 0px" }
      );
      for (const el of document.querySelectorAll<HTMLElement>(".st-room [data-reveal]")) {
        if (el.getBoundingClientRect().top < window.innerHeight * 0.8) continue;
        el.dataset.reveal = "armed";
        io.observe(el);
      }
    }
    return () => {
      delete root.dataset.world;
      io?.disconnect();
    };
  }, []);
  return null;
}
