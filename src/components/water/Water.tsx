"use client";

import { createContext, useContext, useEffect, useRef, useState } from "react";
import { loadGlass } from "../glass/glass";
import { WaterEngine, type Surface, type SurfaceKind } from "./engine";

// One persistent canvas behind every page. Surfaces register their DOM element;
// the hub draws them where they are, displaced by the water. The loop sleeps
// when the water is still and nothing is surfacing, and wakes on pointer,
// scroll, resize or a surface tween.

const hex = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);

const COLORS = {
  sea: hex("#d5e2e8"),
  seaDeep: hex("#b3c9d5"),
  line: hex("#1f5f8b"),
  ground: hex("#f3f6f6"),
};

const IDLE_MS = 1500; // the flow settles this long after the last input
const WAVES_MS = 3500; // rings fade out over this long
const DROP_EVERY_PX = 26; // a small ring every this far the cursor travels
const PANEL = { radius: 28, refraction: 24, bezel: 0.35, curvature: 4, ior: 1.5, specular: 0.55, specularWidth: 2, lightAngle: -120 };
const LENS = { width: 200, height: 132, radius: 66, refraction: 28, bezel: 0.6, curvature: 4, ior: 1.5, specular: 0.55, specularWidth: 2, lightAngle: -120 };

class WaterHub {
  engine: WaterEngine | null = null;
  surfaces: Surface[] = [];
  private nextId = 1;
  private raf = 0;
  private lastActive = 0;
  private lastDrop = -1e9;
  private travel = 0;
  private drops: { x: number; y: number; amount: number; radius: number }[] = [];
  private pending: { x: number; y: number; dx: number; dy: number } | null = null;
  private lastPointer: { x: number; y: number } | null = null;

  private lens = { x: 0, y: 0, alpha: 0, on: false };
  private glass: Awaited<ReturnType<typeof loadGlass>> = null;
  private panelKey = "";

  /** Keep the panel's glass map the panel's size (redrawn only when it changes shape). */
  private syncPanel(engine: WaterEngine) {
    const lib = this.glass;
    const host = this.surfaces.find((s) => s.kind === "sea" && s.panel)?.panel;
    if (!lib || !host) return;
    const w = Math.round(host.offsetWidth / 8) * 8;
    const h = Math.round(host.offsetHeight / 8) * 8;
    const key = `${w}x${h}`;
    if (!w || !h || key === this.panelKey) return;
    this.panelKey = key;
    const map = lib.renderLensMap({ ...PANEL, width: w, height: h }, 0.5);
    engine.setPanelMap(map.canvas, PANEL.refraction);
  }

  attach(engine: WaterEngine) {
    this.engine = engine;
    for (const s of this.surfaces) this.load(s);
    this.wake();
    // the glass lens that rides over surfaced screenshots
    loadGlass().then((lib) => {
      if (!lib || this.engine !== engine) return;
      this.glass = lib;
      const map = lib.renderLensMap(LENS, 1);
      engine.setLensMap(map.canvas, LENS.refraction);
      this.syncPanel(engine);
      this.wake();
    });
  }

  /** The lens sits under the pointer while it is over a surfaced screenshot, and fades out off it. */
  private stepLens() {
    const p = this.lastPointer;
    let target: Surface | null = null;
    if (p) {
      for (const s of this.surfaces) {
        if (s.kind !== "image" || s.progress < 0.6 || !s.texture || s.el.dataset.lens === undefined) continue;
        const r = s.el.getBoundingClientRect();
        if (p.x >= r.left && p.x <= r.right && p.y >= r.top && p.y <= r.bottom) target = s;
      }
    }
    const l = this.lens;
    if (target && p) {
      if (!l.on) {
        l.x = p.x;
        l.y = p.y;
      }
      l.x += (p.x - l.x) * 0.22;
      l.y += (p.y - l.y) * 0.22;
      l.on = true;
    } else {
      l.on = false;
    }
    l.alpha += ((l.on ? 1 : 0) - l.alpha) * 0.18;
    return l.alpha > 0.01;
  }

  detach() {
    cancelAnimationFrame(this.raf);
    this.raf = 0;
    this.engine?.destroy();
    this.engine = null;
    for (const s of this.surfaces) {
      s.texture = null;
      delete s.el.dataset.waterReady;
    }
  }

  register(el: HTMLElement, kind: SurfaceKind, src?: string, panel?: HTMLElement | null): Surface & { src?: string } {
    const s = { id: this.nextId++, kind, el, progress: kind === "image" ? 0 : 1, texture: null, texSize: [1, 1] as [number, number], src, panel };
    this.surfaces.push(s);
    if (this.engine) this.load(s);
    return s;
  }

  unregister(s: Surface) {
    this.surfaces = this.surfaces.filter((x) => x !== s);
    this.wake();
  }

  private async load(s: Surface & { src?: string }) {
    const engine = this.engine;
    if (!engine) return;
    if (s.kind !== "image") {
      s.el.dataset.waterReady = "";
      this.wake();
      return;
    }
    if (!s.src) return;
    try {
      const { tex, size } = await engine.texture(s.src);
      if (this.engine !== engine) return;
      s.texture = tex;
      s.texSize = size;
      s.el.dataset.waterReady = "";
      this.wake();
    } catch {
      // the DOM image stays visible
    }
  }

  pointer(x: number, y: number) {
    if (this.lastPointer) {
      const dx = x - this.lastPointer.x;
      const dy = y - this.lastPointer.y;
      if (dx || dy) {
        const p = this.pending;
        this.pending = { x, y, dx: (p?.dx ?? 0) + dx, dy: (p?.dy ?? 0) + dy };
        this.travel += Math.hypot(dx, dy);
        if (this.travel > DROP_EVERY_PX) {
          this.travel = 0;
          this.drops.push({ x, y, amount: 0.45, radius: 0.00006 });
        }
      }
    }
    this.lastPointer = { x, y };
    this.wake();
  }

  /** A soft drop, for water falling into the sea (the footer's stream). */
  drip(x: number, y: number) {
    this.drops.push({ x, y, amount: 0.55, radius: 0.00009 });
    this.wake();
  }

  /** A click lands harder: one wide ring. */
  tap(x: number, y: number) {
    this.drops.push({ x, y, amount: 1.6, radius: 0.00022 });
    this.wake();
  }

  /** Is any water on screen? The ambient motion (caustics, the tide line) runs only then. */
  private waterInView() {
    const vh = window.innerHeight;
    return this.surfaces.some((s) => {
      if (s.kind === "image" && (!s.texture || s.progress < 0.01)) return false;
      const r = s.el.getBoundingClientRect();
      return r.bottom > 0 && r.top < vh && r.width > 0;
    });
  }

  /** While a page change pours into a sea or a divider line, that one element's water is held
   *  back (the pour draws it), so only one tide line is ever on screen; released at the hand-off.
   *  Every other water element keeps drawing. */
  private held: HTMLElement | null = null;
  /** The engine's field margin above the screen (0 without the engine), for the pour's match. */
  fieldOver() {
    return this.engine?.over ?? 0;
  }
  private liftFrom = -1e9;
  hold(el: HTMLElement | null) {
    // released: the lines start as the pure swell the pour landed on; ripples and flow ease back
    if (this.held && !el) this.liftFrom = performance.now();
    this.held = el;
    this.wake();
  }

  wake() {
    this.lastActive = performance.now();
    if (!this.raf && this.engine) this.raf = requestAnimationFrame(this.frame);
  }

  private frame = (now: number) => {
    this.raf = 0;
    const engine = this.engine;
    if (!engine) return;
    // pointer and taps are in screen px; the field adds its top margin
    const w = window.innerWidth;
    const h = engine.fieldH;
    const over = engine.over;
    if (this.pending) {
      const { x, y, dx, dy } = this.pending;
      engine.splat(x / w, 1 - (y + over) / h, dx / w, -dy / h);
      this.pending = null;
    }
    for (const d of this.drops) engine.drop(d.x / w, 1 - (d.y + over) / h, d.amount, d.radius);
    if (this.drops.length) {
      this.lastDrop = now;
      this.drops = [];
    }
    // the simulations only step while something is moving; the light and the tide line
    // keep going (cheaply) while any water is on screen
    const flowing = now - this.lastActive < IDLE_MS;
    const rippling = now - this.lastDrop < WAVES_MS;
    if (flowing) engine.step(now);
    if (rippling) engine.stepWaves();
    this.syncPanel(engine);
    const lensVisible = engine.hasLens && this.stepLens();
    const l = this.lens;
    engine.lift = this.held ? 0 : Math.min(1, Math.max(0, (now - this.liftFrom) / 1200));
    engine.render(
      this.held ? this.surfaces.filter((s) => s.el !== this.held) : this.surfaces,
      lensVisible ? { x: l.x - LENS.width / 2, y: l.y - LENS.height / 2, w: LENS.width, h: LENS.height, alpha: l.alpha } : undefined,
      now / 1000
    );
    if (flowing || rippling || (lensVisible && l.on) || this.waterInView()) this.raf = requestAnimationFrame(this.frame);
  };
}

const Ctx = createContext<WaterHub | null>(null);

export function WaterProvider({ children }: { children: React.ReactNode }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [hub] = useState(() => new WaterHub());

  useEffect(() => {
    const el = canvas.current;
    if (!el || !WaterEngine.capable()) return;
    let engine: WaterEngine;
    try {
      engine = new WaterEngine(el, COLORS);
    } catch (e) {
      if (process.env.NODE_ENV !== "production") console.warn("water: static fallback", e);
      return;
    }
    const root = document.documentElement;
    root.dataset.water = "on";
    hub.attach(engine);
    // the canvas fades in once it has drawn, while the CSS stand-ins fade out beneath it
    const ready = requestAnimationFrame(() => requestAnimationFrame(() => (el.dataset.ready = "")));

    const move = (e: PointerEvent) => {
      if (e.pointerType === "mouse") hub.pointer(e.clientX, e.clientY);
    };
    const wake = () => hub.wake();
    const resize = () => {
      engine.resize();
      hub.wake();
    };
    const lost = (e: Event) => {
      e.preventDefault();
      delete root.dataset.water;
      hub.detach();
    };
    // a click drops a ring; on touch, only a real tap does (a quick touch that didn't move),
    // so starting a scroll never splashes. Touch never stirs the flow: a swipe isn't a glide.
    let touchAt: { x: number; y: number; t: number } | null = null;
    const down = (e: PointerEvent) => {
      if (e.pointerType === "mouse") {
        if (e.button === 0) hub.tap(e.clientX, e.clientY);
      } else touchAt = { x: e.clientX, y: e.clientY, t: performance.now() };
    };
    const up = (e: PointerEvent) => {
      if (e.pointerType === "mouse" || !touchAt) return;
      const still = Math.hypot(e.clientX - touchAt.x, e.clientY - touchAt.y) < 10;
      if (still && performance.now() - touchAt.t < 400) hub.tap(e.clientX, e.clientY);
      touchAt = null;
    };
    const cancel = () => (touchAt = null);
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", down, { passive: true });
    window.addEventListener("pointerup", up, { passive: true });
    window.addEventListener("pointercancel", cancel, { passive: true });
    window.addEventListener("scroll", wake, { passive: true });
    window.addEventListener("resize", resize);
    el.addEventListener("webglcontextlost", lost);
    return () => {
      cancelAnimationFrame(ready);
      delete el.dataset.ready;
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", cancel);
      window.removeEventListener("scroll", wake);
      window.removeEventListener("resize", resize);
      el.removeEventListener("webglcontextlost", lost);
      delete root.dataset.water;
      hub.detach();
    };
  }, [hub]);

  return (
    <Ctx.Provider value={hub}>
      <div className="water-layer" aria-hidden>
        <canvas ref={canvas} className="water-canvas" />
      </div>
      {children}
    </Ctx.Provider>
  );
}

/**
 * Register an element as a water surface. Returns a handle whose `progress`
 * (0 under the water, 1 surfaced) can be tweened; call `wake()` from the
 * tween's onUpdate. Without the engine the handle is inert and the DOM shows.
 */
/** The water hub, for the page-change pour (null without the provider). */
export function useWaterHub() {
  return useContext(Ctx);
}

export function useWaterSurface(
  ref: React.RefObject<HTMLElement | null>,
  kind: SurfaceKind,
  src?: string,
  panel?: React.RefObject<HTMLElement | null>
) {
  const hub = useContext(Ctx);
  const handle = useRef<{ surface: Surface | null; wake: () => void; drip: (x: number, y: number) => void }>({
    surface: null,
    wake: () => {},
    drip: () => {},
  });

  useEffect(() => {
    const el = ref.current;
    if (!hub || !el) return;
    const h = handle.current;
    const s = hub.register(el, kind, src, panel?.current ?? null);
    h.surface = s;
    h.wake = () => hub.wake();
    h.drip = (x, y) => hub.drip(x, y);
    return () => {
      hub.unregister(s);
      h.surface = null;
      h.drip = () => {};
    };
  }, [hub, ref, kind, src, panel]);

  return handle;
}
