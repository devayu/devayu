"use client";

import { useEffect, useRef } from "react";

// The header's bottom edge: the water engine's tide line, faint. The engine's canvas sits
// under the sticky header, so this draws the same swell (same formula, same clock, same
// screen x, so it moves in phase with the dividers below) on a small canvas of its own.
// It shows only once the page scrolls under the header. Still under reduced motion; paused
// with the tab. Until it draws, the header keeps a hairline.
const H = 14;

export default function HeaderTide() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const c = ref.current;
    const ctx = c?.getContext("2d");
    if (!c || !ctx) return;
    const header = c.parentElement;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const color = getComputedStyle(document.documentElement).getPropertyValue("--color-water").trim() || "#1f5f8b";
    let w = 0;
    let dpr = 1;
    let raf = 0;
    let last = 0;

    const size = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = c.clientWidth;
      c.width = Math.round(w * dpr);
      c.height = Math.round(H * dpr);
    };
    const draw = (t: number) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, H);
      ctx.beginPath();
      for (let x = 0; x <= w; x += 3) {
        const swell = 3.2 * Math.sin(x * 0.011 + t * 0.85) + 1.8 * Math.sin(x * 0.027 - t * 1.25) + 1.1 * Math.sin(x * 0.053 + t * 0.6);
        const y = H / 2 + swell * 0.55;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = color;
      ctx.globalAlpha = 0.4;
      ctx.lineWidth = 1.4;
      ctx.stroke();
    };
    let visible = false;
    const stop = () => {
      if (raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    };
    const frame = (now: number) => {
      raf = 0;
      if (!visible || document.hidden) return;
      raf = requestAnimationFrame(frame);
      if (now - last < 33) return; // 30fps is plenty for a slow swell
      last = now;
      draw(now / 1000);
    };
    const syncRun = () => {
      if (calm || !visible || document.hidden) {
        stop();
        return;
      }
      if (!raf) {
        last = 0;
        raf = requestAnimationFrame(frame);
      }
    };

    size();
    draw(performance.now() / 1000);
    if (header) header.dataset.tide = "";
    // at the top of the page the header needs no edge (the first section has its own line)
    const under = () => {
      if (!header) return;
      const next = window.scrollY > 8;
      if (next) header.dataset.under = "";
      else delete header.dataset.under;
      if (next !== visible) {
        visible = next;
        syncRun();
      }
    };
    under();
    window.addEventListener("scroll", under, { passive: true });
    document.addEventListener("visibilitychange", syncRun);
    const ro = new ResizeObserver(() => {
      size();
      if (visible || calm) draw(performance.now() / 1000);
    });
    ro.observe(c);
    return () => {
      stop();
      ro.disconnect();
      window.removeEventListener("scroll", under);
      document.removeEventListener("visibilitychange", syncRun);
      if (header) {
        delete header.dataset.tide;
        delete header.dataset.under;
      }
    };
  }, []);

  return <canvas ref={ref} className="site-head-tide" aria-hidden />;
}
