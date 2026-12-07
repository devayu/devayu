"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// The press, run by the scroll. Pop never glides: every scene reads the raw
// scroll position (no catch-up) and cuts it into the press's frames, so a
// print advances one hard frame at a time. Reduced motion builds nothing and
// every print stays dry; phones get the scenes that don't pin.

/** Frames per scene: the room's steps(12). */
export const FRAMES = 12;

export const POP_MOTION = {
  motion: "(prefers-reduced-motion: no-preference)",
  wide: "(min-width: 760px)",
};

/**
 * A scroll scene cut into frames: `draw(q)` runs only when the frame changes,
 * with q in 0..1 snapped to 1/frames.
 */
export function stepped(
  trigger: Element,
  start: string,
  end: string,
  frames: number,
  draw: (q: number) => void,
) {
  let last = -1;
  const run = (p: number) => {
    const q = Math.floor(p * frames + 1e-6) / frames;
    if (q === last) return;
    last = q;
    draw(q);
  };
  return ScrollTrigger.create({
    trigger,
    start,
    end,
    onUpdate: (self) => run(self.progress),
    onRefresh: (self) => run(self.progress),
  });
}

const clamp = (v: number) => Math.min(1, Math.max(0, v));

export default function Press() {
  useGSAP(() => {
    const room = document.querySelector<HTMLElement>(".pp-room");
    if (!room) return;
    const mm = gsap.matchMedia();

    mm.add(POP_MOTION, (ctx) => {
      const { motion } = ctx.conditions as { motion: boolean; wide: boolean };
      if (!motion) return;
      const undo: (() => void)[] = [];

      // Hero leaves: the key screen slides off register a whole pixel at a
      // time, and the SHIP sheet peels up from its bottom-right corner.
      const hero = room.querySelector<HTMLElement>(".pp-hero");
      const word = room.querySelector<HTMLElement>(".pp-word");
      if (hero && word) {
        stepped(hero, "top top", "bottom top", FRAMES, (q) => {
          hero.style.setProperty("--dx", `${Math.round(q * 14)}px`);
          hero.style.setProperty("--dy", `${Math.round(q * 10)}px`);
          word.style.transform = q ? `translateY(${Math.round(-q * 60)}px) rotate(${(q * 12).toFixed(1)}deg)` : "";
        });
        undo.push(() => {
          hero.style.removeProperty("--dx");
          hero.style.removeProperty("--dy");
          word.style.transform = "";
        });
      }

      // Headings: ink screen first, the black key three frames behind it.
      room.querySelectorAll<HTMLElement>(".pp-print[data-pull]").forEach((h) => {
        h.dataset.scrub = "";
        stepped(h, "top 90%", "top 55%", FRAMES, (q) => {
          const f = q * FRAMES;
          h.style.setProperty("--ink", clamp(f / 9).toFixed(3));
          h.style.setProperty("--key", clamp((f - 3) / 9).toFixed(3));
        });
        undo.push(() => {
          delete h.dataset.scrub;
          h.style.removeProperty("--ink");
          h.style.removeProperty("--key");
        });
      });

      // Shelf: one row of cans pasted at a time, its stickers slapped on as
      // the row finishes.
      const unit = room.querySelector<HTMLElement>(".pp-shelf-unit");
      if (unit) {
        const rows = Array.from(unit.querySelectorAll<HTMLElement>(".pp-shelf-row"));
        unit.dataset.scrub = "";
        stepped(unit, "top 80%", "top 20%", FRAMES, (q) => {
          const f = q * FRAMES;
          rows.forEach((r, i) => {
            r.toggleAttribute("data-pasted", f >= 1 + i * 4);
            r.toggleAttribute("data-slap", f >= 3 + i * 4);
          });
        });
        undo.push(() => {
          delete unit.dataset.scrub;
          rows.forEach((r) => {
            r.removeAttribute("data-pasted");
            r.removeAttribute("data-slap");
          });
        });
      }

      // Cartons come in off the conveyor from the right, in six jolts.
      room.querySelectorAll<HTMLElement>(".pp-carton").forEach((c) => {
        stepped(c, "top 95%", "top 50%", 6, (q) => {
          c.style.transform = q < 1 ? `translateX(${((1 - q) * 40).toFixed(2)}vw)` : "";
        });
        undo.push(() => {
          c.style.transform = "";
        });
      });

      // Checkout: the Beacon run prints one panel per step.
      const run = room.querySelector<HTMLElement>(".pp-soon-run");
      if (run) {
        const prints = Array.from(run.querySelectorAll<HTMLElement>(".pp-soon-print"));
        stepped(run, "top 80%", "top 30%", prints.length, (q) => {
          const shown = Math.round(q * prints.length);
          prints.forEach((p, i) => {
            p.style.opacity = i < shown ? "" : "0";
          });
        });
        undo.push(() => prints.forEach((p) => (p.style.opacity = "")));
      }

      return () => undo.forEach((u) => u());
    });

    // Anton and Ultra change every heading's height once they load.
    document.fonts?.ready.then(() => ScrollTrigger.refresh());

    return () => mm.revert();
  });

  return null;
}
