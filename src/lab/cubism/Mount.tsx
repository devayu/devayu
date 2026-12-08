"use client";

import { audio } from "@/lab/audio/manager";
import { useEffect } from "react";

// Runs the room: marks the document, plays the café music theme when sound is on, and arms the
// sections below the fold so their planes settle when you reach them. Reduced motion and sections
// already on screen never arm.
export default function Mount() {
  useEffect(() => {
    const root = document.documentElement;
    root.dataset.world = "cubism";
    audio.init();
    audio.setWorld("cubism");
    const unlock = () => {
      if (audio.isEnabled()) audio.unlock();
    };
    window.addEventListener("pointerdown", unlock, { once: true });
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
      for (const el of document.querySelectorAll<HTMLElement>(".tc-room [data-reveal]")) {
        if (el.getBoundingClientRect().top < window.innerHeight * 0.8) continue;
        el.dataset.reveal = "armed";
        io.observe(el);
      }
    }
    return () => {
      delete root.dataset.world;
      window.removeEventListener("pointerdown", unlock);
      audio.setWorld(null);
      io?.disconnect();
    };
  }, []);
  return null;
}
