"use client";

import { roomFor } from "@/lab/rooms";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import { Liquid, type VesselShape } from "../flow/liquid";
import { useWaterHub } from "./Water";

// Moving between pages, the flowing-UI way. The link you click is the vessel: a nav pill
// becomes a droplet, a work row a channel. It swells into a pool over the page (springs, so the
// water lags, overshoots and settles), the next page loads under the water, and then the pool
// pours into that page's own water: the hero's sea ([data-flow-target]), or the tide line under
// the page title (.water-rule), or, failing both, it drains off the bottom.
// Back and forward run only the second half. Reduced motion, modified clicks, new tabs,
// downloads, other sites and same-page anchors are left to the browser.

type Phase = "idle" | "cover" | "wait" | "land";
const KEYS = ["x", "y", "w", "h", "r"] as const;
// softer than the prototype's: a pill-to-screen pour travels much further than a row moves
// quick enough not to stand between you and the page: about 0.25s to cover, 0.5s to land
const SPRING = { cover: { k: 95, d: 16 }, land: { k: 130, d: 19 } } as const;

function coverShape(): VesselShape {
  return { x: -60, y: -60, w: window.innerWidth + 120, h: window.innerHeight + 120, r: 0 };
}

/** Everything a fresh page needs to reveal cleanly: the water engine has drawn (or isn't running)
 *  and the fonts are ready. Glass buttons fade in smoothly on their own, so they don't block LCP. */
function whenReady(): Promise<void> {
  const engine = new Promise<void>((resolve) => {
    const t0 = performance.now();
    const poll = () => {
      const canvas = document.querySelector<HTMLElement>(".water-canvas");
      const on = document.documentElement.dataset.water === "on";
      if (canvas?.dataset.ready !== undefined || (!on && performance.now() - t0 > 300)) resolve();
      else requestAnimationFrame(poll);
    };
    poll();
  });
  const all = Promise.all([engine, document.fonts.ready]).then(() => undefined);
  return Promise.race([all, new Promise<void>((r) => setTimeout(r, 1500))]);
}

/** The page is in and the water has settled: marks <html data-landed> once and tells anyone
 *  waiting (the header's first-landing note), so they start after the loader, not under it. */
export function markLanded() {
  const root = document.documentElement;
  if (root.dataset.landed !== undefined) return;
  root.dataset.landed = "";
  window.dispatchEvent(new Event("water:landed"));
}

/** Where the water goes on the new page: the element it pours into, measured live each frame,
 *  because the page may still be settling (fonts, entrances) while the water lands. */
type Dest = { el: HTMLElement | null; kind: "sea" | "line" | "drain" };

function findDestination(): Dest {
  const vh = window.innerHeight;
  const sea = document.querySelector<HTMLElement>("main [data-flow-target]");
  if (sea) {
    const r = sea.getBoundingClientRect();
    if (r.top < vh && r.bottom > 0) return { el: sea, kind: "sea" };
  }
  const line = document.querySelector<HTMLElement>("main .water-rule");
  if (line) {
    const r = line.getBoundingClientRect();
    const mid = r.top + r.height / 2;
    if (mid > 0 && mid < vh) return { el: line, kind: "line" };
  }
  return { el: null, kind: "drain" };
}

function shapeOf(d: Dest): { shape: VesselShape; band: { top: number; h: number } | undefined } {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  if (d.el && d.kind === "sea") {
    const r = d.el.getBoundingClientRect();
    // the engine draws a sea's tide line 9px below the element's top (engine.ts, linePx): land on
    // it. The box runs to the band's bottom; the shader cuts the far shore where the engine does.
    const top = r.top + 9;
    return {
      shape: { x: r.left - 40, y: top, w: r.width + 80, h: Math.max(2, r.height - 9), r: 0 },
      band: { top: r.top, h: r.height },
    };
  }
  if (d.el && d.kind === "line") {
    const r = d.el.getBoundingClientRect();
    return { shape: { x: -40, y: r.top + r.height / 2 - 1, w: vw + 80, h: 2, r: 1 }, band: undefined };
  }
  return { shape: { x: -60, y: vh + 80, w: vw + 120, h: 40, r: 0 }, band: undefined };
}

export default function LiquidPour() {
  const router = useRouter();
  const hub = useWaterHub();
  const pathname = usePathname();
  const canvas = useRef<HTMLCanvasElement>(null);
  const api = useRef<{ arrived: () => void } | null>(null);
  const first = useRef(true);

  useEffect(() => {
    const cv = canvas.current;
    if (!cv) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      whenReady().then(markLanded);
      return;
    }
    let liquid: Liquid | null = null;
    try {
      liquid = Liquid.create(cv);
    } catch {
      liquid = null;
    }
    if (!liquid) {
      const first = document.querySelector<HTMLElement>(".first-water");
      whenReady().then(() => {
        if (first) first.dataset.gone = "";
        markLanded();
      });
      return;
    }
    const lq = liquid;
    // live: the lab's doorway (RoomGate) leaves room links to this pour
    cv.dataset.live = "";

    let phase: Phase = "idle";
    let cur: VesselShape = coverShape();
    let vel: VesselShape = { x: 0, y: 0, w: 0, h: 0, r: 0 };
    let target: VesselShape = cur;
    let pending: string | null = null;
    // a torn-down instance (React mounts twice in development) must never act again: a late
    // promise could otherwise hold the page's water back with nothing left to release it
    let alive = true;
    let dest: Dest = { el: null, kind: "drain" };
    // the page can still move after it arrives (glass buttons upgrading, late fonts or styles):
    // the water only leaves once its destination has held still for a moment
    let stillSince = 0;
    let fontsReady = false;
    let raf = 0;
    let last = 0;
    let since = 0;

    // the hand-off is a one-frame swap:
    // release the page's water, let the engine draw it once, then remove the pool. No cross-fade,
    // so two tide lines are never on screen together.
    const show = (on: boolean) => {
      if (on) {
        lq.resize();
        cv.dataset.on = "";
        return;
      }
      hub?.hold(null);
      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          if (phase !== "idle") return;
          delete cv.dataset.on;
          cancelAnimationFrame(raf);
          raf = 0;
          lq.shrink();
        })
      );
    };
    const settled = () => KEYS.every((k) => Math.abs(target[k] - cur[k]) < 1.5 && Math.abs(vel[k]) < 25);

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(1 / 30, Math.max(0, (now - last) / 1000 || 1 / 60));
      last = now;
      // landing follows its destination live, wherever the new page settles it (single rect read)
      let band: { top: number; h: number } | undefined;
      if (phase === "land") {
        const measured = shapeOf(dest);
        band = measured.band;
        if (Math.abs(measured.shape.y - target.y) > 0.5 || Math.abs(measured.shape.h - target.h) > 0.5) stillSince = now;
        target = measured.shape;
      }
      let energy = 0;
      const { k: K, d: D } = phase === "land" ? SPRING.land : SPRING.cover;
      for (const k of KEYS) {
        const a = (target[k] - cur[k]) * K - vel[k] * D;
        vel[k] += a * dt;
        cur[k] += vel[k] * dt;
        energy += Math.abs(vel[k]);
      }
      // a landing spring overshoots: never let the water's height pass through zero (it would blink)
      // landing on a sea or a divider, the edge eases into that water's exact tide line
      const tide =
        phase === "land" && dest.kind !== "drain"
          ? {
              mix: Math.min(1, (now - since) / 400),
              amp: dest.kind === "sea" ? 1 : 0.75,
              band,
            }
          : { mix: 0, amp: 1 };
      lq.render([{ ...cur, h: Math.max(2, cur.h), w: Math.max(2, cur.w) }], now / 1000, 8, Math.min(1, energy / 5000), null, tide, { over: hub?.fieldOver() ?? 0 });

      const vw = window.innerWidth;
      const vh = window.innerHeight;
      if (phase === "cover") {
        const covered = cur.x <= 0 && cur.y <= 0 && cur.x + cur.w >= vw && cur.y + cur.h >= vh;
        if ((covered && now - since > 200) || now - since > 700) {
          phase = "wait";
          since = now;
          // a lab room takes over from the water here (RoomGate): the room turns the pool into itself
          if (pending && roomFor(new URL(pending, window.location.href).pathname)) {
            window.dispatchEvent(new CustomEvent("lab:enter", { detail: { href: pending } }));
          } else if (pending) router.push(pending);
          pending = null;
        }
      } else if (phase === "wait" && now - since > 6000) {
        land(); // the page never changed path: don't leave the water up
        since = now;
      } else if (phase === "land") {
        const still = fontsReady && now - stillSince > 150;
        if ((settled() && still) || now - since > 4000) {
          // snap exactly onto the page's own line, then hand over: no spring error left to see
          cur = { ...target };
          vel = { x: 0, y: 0, w: 0, h: 0, r: 0 };
          lq.render(
            [{ ...cur, h: Math.max(2, cur.h), w: Math.max(2, cur.w) }],
            now / 1000,
            8,
            0,
            null,
            {
              mix: dest.kind === "drain" ? 0 : 1,
              amp: dest.kind === "sea" ? 1 : 0.75,
              band,
            },
            { over: hub?.fieldOver() ?? 0 }
          );
          phase = "idle";
          markLanded();
          cancelAnimationFrame(raf);
          raf = 0;
          show(false);
        }
      }
    };
    const run = () => {
      if (!raf) {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      }
    };

    // the new page is in: wait for it to lay out, then pour into its water
    const land = () => {
      if (!alive) return;
      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          if (!alive) return;
          dest = findDestination();
          target = shapeOf(dest).shape;
          phase = "land";
          // the pour draws its destination's water until the hand-off; everything else draws itself
          hub?.hold(dest.el);
          // the new page rises through the water: the pool drops behind the page's content and
          // the content fades in over it while the water drains away beneath
          cv.dataset.under = "";
          const main = document.querySelector<HTMLElement>("main");
          if (main) {
            main.dataset.surfacing = "";
            window.setTimeout(() => delete main.dataset.surfacing, 900);
          }
          since = performance.now();
          stillSince = since;
          fontsReady = false;
          document.fonts.ready.then(() => (fontsReady = true));
        })
      );
    };
    api.current = {
      arrived: () => {
        if (phase === "wait") land();
        else if (phase === "idle") {
          // back/forward: the water is already over the page, and pours in
          cur = coverShape();
          vel = { x: 0, y: 0, w: 0, h: 0, r: 0 };
          target = cur;
          show(true);
          run();
          land();
        }
      },
    };

    const click = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a");
      if (!a || !a.href || a.target === "_blank" || a.hasAttribute("download") || a.closest(".flow-stage")) return;
      const url = new URL(a.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      if (url.pathname === window.location.pathname) return; // same page, an anchor or a query change
      e.preventDefault();
      e.stopPropagation();
      if (phase !== "idle") return;
      const r = a.getBoundingClientRect();
      cur = { x: r.left, y: r.top, w: r.width, h: r.height, r: Math.min(r.height / 2, 28) };
      vel = { x: 0, y: 0, w: 0, h: 0, r: 0 };
      target = coverShape();
      pending = url.pathname + url.search + url.hash;
      delete cv.dataset.under;
      phase = "cover";
      since = performance.now();
      show(true);
      run();
    };
    // A fresh load opens under water: take over from the first-paint layer with live water, wait
    // until everything the page draws with is ready (the engine has drawn and faded in, the glass
    // library, the fonts), then pour into the page like any other arrival.
    const first = document.querySelector<HTMLElement>(".first-water");
    if (first && !first.dataset.gone) {
      cur = coverShape();
      vel = { x: 0, y: 0, w: 0, h: 0, r: 0 };
      target = cur;
      phase = "wait";
      since = performance.now();
      show(true);
      run();
      requestAnimationFrame(() => requestAnimationFrame(() => (first.dataset.gone = "")));
      whenReady().then(() => {
        if (alive && phase === "wait") land();
      });
    } else {
      lq.shrink();
      whenReady().then(markLanded);
    }

    let resizeRaf = 0;
    const resize = () => {
      if (phase === "idle" || resizeRaf) return;
      resizeRaf = requestAnimationFrame(() => {
        resizeRaf = 0;
        if (phase !== "idle") lq.resize();
      });
    };
    document.addEventListener("click", click, true);
    window.addEventListener("resize", resize);
    return () => {
      document.removeEventListener("click", click, true);
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(resizeRaf);
      alive = false;
      delete cv.dataset.live;
      cancelAnimationFrame(raf);
      hub?.hold(null);
      api.current = null;
      lq.destroy();
    };
  }, [router, hub]);

  // every page change: the first load is left alone
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    api.current?.arrived();
  }, [pathname]);

  return <canvas ref={canvas} className="liquid-pour" aria-hidden />;
}
