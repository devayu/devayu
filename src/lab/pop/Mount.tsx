"use client";

import { audio } from "@/lab/audio/manager";
import { useEffect } from "react";

// Runs the room: marks the document for the room's page-level styles, tells the sound which room
// this is, and "arms" the presses, so every [data-pull] block waits for its pull and is printed as
// it scrolls into view. Everything is printed and readable without JavaScript; reduced motion
// leaves the room unarmed, every print already dry.
export default function Mount() {
  useEffect(() => {
    const root = document.documentElement;
    root.dataset.world = "pop";
    audio.init();
    audio.setWorld("pop");
    // browsers only allow sound after a gesture: the first one in the room
    const unlock = () => {
      if (audio.isEnabled()) audio.unlock();
    };
    window.addEventListener("pointerdown", unlock, { once: true });

    const room = document.querySelector<HTMLElement>(".pp-room");
    let io: IntersectionObserver | null = null;
    if (room && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const blocks = Array.from(room.querySelectorAll<HTMLElement>("[data-pull]"));
      io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (!e.isIntersecting) continue;
            e.target.setAttribute("data-in", "");
            e.target.dispatchEvent(new CustomEvent("pp:pull"));
            io?.unobserve(e.target);
          }
        },
        { rootMargin: "0px 0px -18% 0px", threshold: 0.01 }
      );
      room.setAttribute("data-armed", "");
      blocks.forEach((b) => io!.observe(b));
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
