"use client";

import { useLayoutEffect, useRef } from "react";

// Between pages the sea drains off the new page: a full-screen layer of the site's still water
// (the sea bands' gradient) whose top edge is the living tide line, with foam under it, falling
// away to the bottom of the screen. The edge swells with the same formula and clock as every
// other tide line on the site. It never runs on the first load (no intro gate) or with
// reduced motion.
let navigated = false;
const DURATION = 720;

export default function Template({ children }: { children: React.ReactNode }) {
  const veil = useRef<SVGSVGElement>(null);

  useLayoutEffect(() => {
    const first = !navigated;
    navigated = true;
    const svg = veil.current;
    if (first || !svg || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const body = svg.querySelector<SVGPathElement>(".veil-body")!;
    const line = svg.querySelector<SVGPathElement>(".veil-line")!;
    const foam = svg.querySelector<SVGPathElement>(".veil-foam")!;
    const w = window.innerWidth;
    const h = window.innerHeight;
    svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
    svg.dataset.run = "";

    const edge = (level: number, t: number, lift: number) => {
      let d = "";
      for (let x = 0; x <= w + 8; x += 8) {
        const swell = 3.2 * Math.sin(x * 0.011 + t * 0.85) + 1.8 * Math.sin(x * 0.027 - t * 1.25) + 1.1 * Math.sin(x * 0.053 + t * 0.6);
        d += `${x ? "L" : "M"}${x} ${(level + swell * lift).toFixed(1)}`;
      }
      return d;
    };
    // the level falls on an ease-in-out swell: slow to leave, quick through the middle, settling out
    const ease = (p: number) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);
    const start = performance.now();
    let raf = 0;
    const frame = (now: number) => {
      const p = Math.min(1, (now - start) / DURATION);
      const level = -12 + ease(p) * (h + 24);
      // the surface heaves more while it moves fast, calm at both ends
      const lift = 1.6 + Math.sin(p * Math.PI) * 2.6;
      const top = edge(level, now / 1000, lift);
      body.setAttribute("d", `${top}L${w + 8} ${h + 20}L0 ${h + 20}Z`);
      line.setAttribute("d", top);
      foam.setAttribute("d", edge(level + 7, now / 1000 + 0.6, lift * 0.8));
      if (p < 1) raf = requestAnimationFrame(frame);
      else delete svg.dataset.run;
    };
    raf = requestAnimationFrame(frame);
    frame(start);
    return () => {
      cancelAnimationFrame(raf);
      delete svg.dataset.run;
    };
  }, []);

  return (
    <>
      <svg ref={veil} className="page-veil" aria-hidden preserveAspectRatio="none">
        <defs>
          <linearGradient id="veil-sea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="var(--color-sea)" />
            <stop offset="1" stopColor="#b7cbd6" />
          </linearGradient>
        </defs>
        <path className="veil-body" fill="url(#veil-sea)" />
        <path className="veil-foam" />
        <path className="veil-line" />
      </svg>
      {children}
    </>
  );
}
