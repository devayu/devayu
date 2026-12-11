"use client";

import { useEffect } from "react";

// Hovering a link or button makes it ripple gently, as if seen through moving water: an SVG
// displacement filter on the element itself, long slow waves and at most 2.5px of movement,
// so text stays readable. It eases in on hover and out on leave; the element keeps its own
// colours. Not in the header or the work rows (they have their own hover), not on touch,
// never with reduced motion.

const CLICKABLE = 'a[href], button:not([disabled]), [role="button"], summary';
const ASIDE = ".site-head, .work-table, .flow-stage";

export default function HoverRipple() {
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const disp = document.getElementById("hover-water-map");
    if (!disp) return;

    let wet: HTMLElement | null = null;
    let wetness = 0;
    let drying: HTMLElement | null = null;
    let dryness = 0;
    let raf = 0;
    let last = 0;

    // Keep feTurbulence baseFrequency static so the browser caches the noise bitmap instead of
    // re-rasterizing fractal noise on the CPU every frame; only ease displacement scale on enter/leave.
    const frame = (now: number) => {
      raf = 0;
      const dt = Math.min(1 / 30, Math.max(0, (now - last) / 1000));
      last = now;
      if (wet) wetness += (1 - wetness) * Math.min(1, dt * 8);
      if (drying) {
        dryness += (0 - dryness) * Math.min(1, dt * 7);
        if (dryness < 0.02) {
          drying.style.filter = "";
          drying = null;
          dryness = 0;
        }
      }
      const amt = Math.max(wet ? wetness : 0, drying ? dryness : 0);
      disp.setAttribute("scale", (amt * 2.5).toFixed(2));
      const settled = (!wet || wetness > 0.992) && !drying;
      if (!settled) raf = requestAnimationFrame(frame);
    };
    const run = () => {
      if (raf) return;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };

    const set = (el: HTMLElement | null) => {
      if (el === wet) return;
      if (wet) {
        if (drying && drying !== wet) drying.style.filter = "";
        drying = wet;
        dryness = wetness;
      }
      wet = el;
      wetness = 0;
      if (wet) wet.style.filter = "url(#hover-water)";
      run();
    };
    const over = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const el = (e.target as Element).closest?.(CLICKABLE) as HTMLElement | null;
      set(el && !el.closest(ASIDE) ? el : null);
    };
    const out = (e: PointerEvent) => {
      if (!e.relatedTarget) set(null);
    };
    document.addEventListener("pointerover", over);
    document.addEventListener("pointerout", out);
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("pointerover", over);
      document.removeEventListener("pointerout", out);
      if (wet) wet.style.filter = "";
      if (drying) drying.style.filter = "";
    };
  }, []);

  return (
    <svg className="hover-water-defs" aria-hidden width="0" height="0">
      <filter id="hover-water" x="-4%" y="-20%" width="108%" height="140%" colorInterpolationFilters="sRGB">
        <feTurbulence id="hover-water-noise" type="fractalNoise" baseFrequency="0.006 0.016" numOctaves={1} seed={7} />
        <feDisplacementMap id="hover-water-map" in="SourceGraphic" scale={0} xChannelSelector="R" yChannelSelector="G" />
      </filter>
    </svg>
  );
}
