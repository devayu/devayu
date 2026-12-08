"use client";

import { useEffect, useRef } from "react";
import { Liquid, type VesselShape } from "../flow/liquid";

// The site's own water, carrying one state into the next inside a box: the same engine as the page
// pour (flow/liquid: rounded vessels on springs, melting at the seams, the tide line for an edge).
// Pouring: the water starts as the button's shape and swells on springs into the box; when it has
// settled, `onDone` lets the new content surface on it, and the water stays as that content's
// ground, moving gently. Draining: the box of water springs back into the button and is gone. Its canvas reaches a little past the box, so the overshoot shows.
// No WebGL, or reduced motion: nothing is drawn and `onDone` comes at once (the caller's CSS
// fallback carries the change).

const M = 40; // how far the canvas reaches past the box on every side, in CSS px
const SPRING = { pour: { k: 150, d: 17 }, drain: { k: 170, d: 19 } } as const;
const KEYS = ["x", "y", "w", "h", "r"] as const;

export default function LiquidSwap({
  mode,
  box,
  from,
  onDone,
}: {
  /** what the water is doing: rising into the box, draining back into the button, or nothing */
  mode: "pour" | "drain" | null;
  box: React.RefObject<HTMLElement | null>;
  from: () => HTMLElement | null;
  /** called when the water has done its part; `liquid` says whether it was really drawn */
  onDone: (liquid: boolean) => void;
}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const liquid = useRef<Liquid | null | undefined>(undefined);
  const done = useRef(onDone);
  useEffect(() => {
    done.current = onDone;
  }, [onDone]);

  useEffect(() => {
    if (!mode) return;
    const cv = canvas.current;
    const host = box.current;
    const btn = from();
    if (
      !cv ||
      !host ||
      !btn ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      done.current(false);
      return;
    }
    if (liquid.current === undefined) {
      try {
        liquid.current = Liquid.create(cv);
      } catch {
        liquid.current = null;
      }
    }
    const lq = liquid.current;
    if (!lq) {
      done.current(false);
      return;
    }
    // shapes in the canvas's own coordinates (it starts M px up and left of the box)
    const hr = host.getBoundingClientRect();
    const br = btn.getBoundingClientRect();
    lq.resize(hr.width + 2 * M, hr.height + 2 * M);
    const boxShape: VesselShape = {
      x: M,
      y: M,
      w: hr.width,
      h: hr.height,
      r: 10,
    };
    const btnShape: VesselShape = {
      x: br.left - hr.left + M - 6,
      y: br.top - hr.top + M - 2,
      w: br.width + 12,
      h: br.height + 4,
      r: (br.height + 4) / 2,
    };
    const cur: VesselShape =
      mode === "pour" ? { ...btnShape } : { ...boxShape };
    const target = mode === "pour" ? boxShape : btnShape;
    const vel: VesselShape = { x: 0, y: 0, w: 0, h: 0, r: 0 };
    const sp = SPRING[mode];
    cv.dataset.on = "";
    let raf = 0;
    let shrinkFrom = 0;
    let reported = false;
    let last = performance.now();
    const t0 = last;
    const frame = (now: number) => {
      const dt = Math.min(1 / 30, (now - last) / 1000 || 1 / 60);
      last = now;
      let energy = 0;
      for (const k of KEYS) {
        vel[k] += ((target[k] - cur[k]) * sp.k - vel[k] * sp.d) * dt;
        cur[k] += vel[k] * dt;
        energy += Math.abs(vel[k]);
      }
      // a drain first flows all the way back to the button (where the pour came from), then
      // shrinks to nothing there, around the button's own centre
      const near = KEYS.every((k) => Math.abs(target[k] - cur[k]) < 6);
      if (mode === "drain" && shrinkFrom === 0 && (near || now - t0 > 900))
        shrinkFrom = now;
      const shape =
        mode === "drain" && shrinkFrom
          ? shrink(target, (now - shrinkFrom) / 200)
          : cur;
      lq.render(
        [{ ...shape, w: Math.max(2, shape.w), h: Math.max(2, shape.h) }],
        now / 1000,
        8,
        Math.min(1, energy / 4000),
        null,
        { mix: 0, amp: 1 },
        { wobble: 0.7, bulge: 0.4 },
      );
      const settled = KEYS.every(
        (k) => Math.abs(target[k] - cur[k]) < 1.5 && Math.abs(vel[k]) < 30,
      );
      const over =
        mode === "pour"
          ? settled || now - t0 > 1100
          : shrinkFrom > 0 && now - shrinkFrom > 200;
      if (over && !reported) {
        reported = true;
        done.current(true);
        // a drain is finished: the water is gone
        if (mode === "drain") {
          delete cv.dataset.on;
          return;
        }
      }
      // a pour holds: the water stays in the box as the ground the session is written on, moving
      // gently (about 30 frames a second is plenty for still water)
      if (mode === "pour" && reported) {
        raf = window.setTimeout(
          () => (raf = requestAnimationFrame(frame)),
          33,
        ) as unknown as number;
        return;
      }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(raf);
    };
  }, [mode, box, from]);

  useEffect(() => () => liquid.current?.destroy(), []);

  return <canvas ref={canvas} className="ai-swap-water" aria-hidden />;
}

function shrink(s: VesselShape, t: number): VesselShape {
  const k = Math.max(0, 1 - Math.min(1, t));
  const w = s.w * k;
  const h = s.h * k;
  return {
    x: s.x + (s.w - w) / 2,
    y: s.y + (s.h - h) / 2,
    w,
    h,
    r: Math.min(s.r, h / 2),
  };
}
