"use client";

import { useEffect } from "react";

// Hovering any interactive or highlighted item makes it ripple gently, as if seen through moving
// water: an SVG displacement filter on the element itself, long slow waves and at most 2.5px of
// movement so text stays readable. It eases in on hover and out on leave; the element keeps its
// own colours. Not in the header or the work rows (they have their own hover), not on touch,
// never with reduced motion.

const CLICKABLE = 'a[href], button:not([disabled]), [role="button"], [role="tab"], summary, li.tide-row, div.tide-row';
const ASIDE = ".site-head, .work-table, .flow-stage";

type RippleTarget = HTMLElement | SVGElement;

export default function HoverRipple() {
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const turb = document.getElementById("hover-water-noise");
    const disp = document.getElementById("hover-water-map");
    if (!turb || !disp) return;

    let wet: RippleTarget | null = null;
    let wetness = 0;
    let drying: RippleTarget | null = null;
    let dryness = 0;
    let raf = 0;
    let last = 0;
    let lastDraw = 0;

    const frame = (now: number) => {
      raf = 0;
      if (document.hidden) return;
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
      if (!wet && !drying) {
        disp.setAttribute("scale", "0");
        return;
      }

      const easing = (wet && wetness <= 0.992) || Boolean(drying);
      if (easing || now - lastDraw >= 33) {
        lastDraw = now;
        const t = now / 1000;
        const amt = Math.max(wet ? wetness : 0, drying ? dryness : 0);
        turb.setAttribute(
          "baseFrequency",
          `${(0.006 + Math.sin(t * 0.6) * 0.001).toFixed(4)} ${(0.016 + Math.cos(t * 0.45) * 0.003).toFixed(4)}`
        );
        disp.setAttribute("scale", (amt * 2.5).toFixed(2));
      }
      raf = requestAnimationFrame(frame);
    };

    const run = () => {
      if (raf || document.hidden) return;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };

    const set = (el: RippleTarget | null) => {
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
      const el = (e.target as Element).closest?.(CLICKABLE) as RippleTarget | null;
      set(el && !el.closest(ASIDE) ? el : null);
    };
    const out = (e: PointerEvent) => {
      if (!e.relatedTarget) set(null);
    };
    const onVisibility = () => {
      if (document.hidden) {
        cancelAnimationFrame(raf);
        raf = 0;
      } else if (wet || drying) {
        run();
      }
    };

    document.addEventListener("pointerover", over);
    document.addEventListener("pointerout", out);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("pointerover", over);
      document.removeEventListener("pointerout", out);
      document.removeEventListener("visibilitychange", onVisibility);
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
