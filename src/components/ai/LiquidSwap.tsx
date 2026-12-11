"use client";

import { useEffect, useRef } from "react";
import { Liquid, type VesselShape } from "../flow/liquid";

// The site's own water, carrying one state into the next inside a box: the same engine as the page
// pour (flow/liquid: rounded vessels on springs, melting at the seams, the tide line for an edge).
// Pouring: the water starts as the button's shape and swells on springs into the box; when it has
// settled, `onDone` lets the new content surface on it, and the water stays as that content's
// ground, moving gently. Draining: the box of water springs back onto the button, settles on the
// button's own box (its left and bottom edges held) and sinks into it. Its canvas reaches a little
// past the box, so the overshoot shows.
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
    // the button's own box: where a drain ends, held at its left and bottom edges
    const runShape: VesselShape = {
      x: br.left - hr.left + M,
      y: br.top - hr.top + M,
      w: br.width,
      h: br.height,
      r: br.height / 2,
    };
    let landFrom: VesselShape = { ...btnShape };
    cv.style.opacity = "";
    cv.dataset.on = "";
    let raf = 0;
    let timer = 0;
    let shrinkFrom = 0;
    let reported = false;
    let inView = true;
    let last = performance.now();
    const t0 = last;
    const stopLoop = () => {
      cancelAnimationFrame(raf);
      clearTimeout(timer);
      raf = 0;
      timer = 0;
    };
    const frame = (now: number) => {
      raf = 0;
      if (mode === "pour" && reported && (!inView || document.hidden)) return;
      // a negative dt (a frame timestamp earlier than the start recorded before the shader
      // compiled) makes the spring explode to thousands of pixels; clamp to [0, 1/30]
      const dt = Math.min(1 / 30, Math.max(0, (now - last) / 1000));
      last = now;
      let energy = 0;
      for (const k of KEYS) {
        vel[k] += ((target[k] - cur[k]) * sp.k - vel[k] * sp.d) * dt;
        cur[k] += vel[k] * dt;
        energy += Math.abs(vel[k]);
      }
      // a drain first flows all the way back to the button (where the pour came from), then
      // settles onto the button's own box, its left and bottom edges held, and sinks into it
      const near = KEYS.every((k) => Math.abs(target[k] - cur[k]) < 6);
      if (mode === "drain" && shrinkFrom === 0 && (near || now - t0 > 900)) {
        shrinkFrom = now;
        landFrom = { ...cur };
      }
      const t = Math.min(1, (now - shrinkFrom) / 200);
      const shape =
        mode === "drain" && shrinkFrom ? land(landFrom, runShape, t) : cur;
      if (mode === "drain" && shrinkFrom) cv.style.opacity = String(1 - t);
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
          cv.style.opacity = "";
          return;
        }
      }
      // a pour holds: the water stays in the box as the ground the session is written on, moving
      // gently (~30fps) only while visible in the viewport and tab
      if (mode === "pour" && reported) {
        if (inView && !document.hidden) {
          timer = window.setTimeout(() => {
            timer = 0;
            if (inView && !document.hidden) raf = requestAnimationFrame(frame);
          }, 33);
        }
        return;
      }
      raf = requestAnimationFrame(frame);
    };
    const resumeIfNeeded = () => {
      if (mode === "pour" && reported && inView && !document.hidden && !raf && !timer) {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      } else if ((!inView || document.hidden) && mode === "pour" && reported) {
        stopLoop();
      }
    };
    const io = new IntersectionObserver(([e]) => {
      inView = e.isIntersecting;
      resumeIfNeeded();
    });
    io.observe(host);
    document.addEventListener("visibilitychange", resumeIfNeeded);
    raf = requestAnimationFrame(frame);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", resumeIfNeeded);
      stopLoop();
    };
  }, [mode, box, from]);

  useEffect(() => () => liquid.current?.destroy(), []);

  return <canvas ref={canvas} className="ai-swap-water" aria-hidden />;
}

/** a drain's last step: from where the water is (a) onto the button's own box (b), its left and
 *  bottom edges held as it goes, so it ends on the button rather than at a point */
function land(a: VesselShape, b: VesselShape, t: number): VesselShape {
  const k = Math.max(0, Math.min(1, t));
  const mix = (p: number, q: number) => p + (q - p) * k;
  const w = mix(a.w, b.w);
  const h = mix(a.h, b.h);
  const bottom = mix(a.y + a.h, b.y + b.h);
  return { x: mix(a.x, b.x), y: bottom - h, w, h, r: Math.min(mix(a.r, b.r), h / 2) };
}
