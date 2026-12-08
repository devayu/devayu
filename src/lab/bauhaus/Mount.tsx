"use client";

import { audio } from "@/lab/audio/manager";
import { useEffect } from "react";

// Runs the room: marks the document for its page-level styles, tells the sound which room this
// is, and arms the sections below the fold so each assembles itself when you reach it. Content
// is at rest in the HTML; reduced motion and sections already on screen never arm.
export default function Mount() {
  useEffect(() => {
    const root = document.documentElement;
    root.dataset.world = "bauhaus";
    audio.init();
    audio.setWorld("bauhaus");
    const unlock = () => {
      if (audio.isEnabled()) audio.unlock();
    };
    window.addEventListener("pointerdown", unlock, { once: true });

    let io: IntersectionObserver | null = null;
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const els = Array.from(document.querySelectorAll<HTMLElement>(".pl-room [data-reveal]"));
      io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (!e.isIntersecting) continue;
            (e.target as HTMLElement).dataset.reveal = "in";
            io?.unobserve(e.target);
          }
        },
        { rootMargin: "0px 0px -20% 0px" }
      );
      for (const el of els) {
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
