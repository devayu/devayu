"use client";

import { createContext, useContext, useEffect, useRef, useState } from "react";
import { loadGlass } from "../glass/glass";
import { WaterEngine, type MeasuredSurface, type Surface, type SurfaceKind } from "./engine";

// One persistent canvas behind every page. Surfaces register their DOM element;
// the hub draws them where they are, displaced by the water.
// - Velocity fluid simulation only runs after pointer splats (never on touch, scroll, tap, or drip).
// - Ambient caustics & tide swell throttle to 30fps when nothing is interacting; the loop pauses
//   completely when the tab is hidden or no water surface is in view.
// - Surface rects are read once per frame before any style writes, eliminating layout thrash.

const hex = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);

const COLORS = {
  sea: hex("#d5e2e8"),
  seaDeep: hex("#b3c9d5"),
  line: hex("#1f5f8b"),
  ground: hex("#f3f6f6"),
};

const IDLE_MS = 1500; // the flow settles this long after the last mouse splat
const WAVES_MS = 3500; // rings fade out over this long
const ACTIVE_MS = 250; // full-rate render window after scroll/resize/surface changes
const AMBIENT_INTERVAL_MS = 33; // ~30fps for slow ambient caustics & tide swell
const DROP_EVERY_PX = 26; // a small ring every this far the cursor travels
const PANEL = { radius: 28, refraction: 24, bezel: 0.35, curvature: 4, ior: 1.5, specular: 0.55, specularWidth: 2, lightAngle: -120 };
const LENS = { width: 200, height: 132, radius: 66, refraction: 28, bezel: 0.6, curvature: 4, ior: 1.5, specular: 0.55, specularWidth: 2, lightAngle: -120 };

const KIND_ORDER: Record<SurfaceKind, number> = { sea: 0, image: 1, rule: 2 };

type TrackedSurface = Surface & {
  src?: string;
  maxWidth?: number;
  loading?: boolean;
  tween?: { from: number; to: number; start: number; dur: number } | null;
};

class WaterHub {
  engine: WaterEngine | null = null;
  surfaces: TrackedSurface[] = [];
  private nextId = 1;
  private raf = 0;
  private lastFlow = -1e9;
  private lastDrop = -1e9;
  private lastRenderNeed = -1e9;
  private lastRenderAt = 0;
  private lastFrameAt = 0;
  private travel = 0;
  private drops: { x: number; y: number; amount: number; radius: number }[] = [];
  private pending: { x: number; y: number; dx: number; dy: number } | null = null;
  private lastPointer: { x: number; y: number } | null = null;
  private measured: MeasuredSurface[] = [];

  private lens = { x: 0, y: 0, alpha: 0, on: false };
  private glass: Awaited<ReturnType<typeof loadGlass>> = null;
  private panelKey = "";
  private panelEl: HTMLElement | null = null;
  private panelRo: ResizeObserver | null = null;
  private imageIo: IntersectionObserver | null = null;
  private ioMap = new WeakMap<Element, TrackedSurface>();

  private ensureImageObserver() {
    if (this.imageIo || typeof IntersectionObserver === "undefined") return;
    this.imageIo = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const s = this.ioMap.get(e.target);
          this.imageIo?.unobserve(e.target);
          if (s && !s.texture && !s.loading) this.loadImage(s);
        }
      },
      { rootMargin: "350px 0px" }
    );
  }

  /** Keep the panel's glass map sized to the panel via ResizeObserver (no per-frame layout reads). */
  private syncPanelObserver() {
    const host = this.surfaces.find((s) => s.kind === "sea" && s.panel)?.panel ?? null;
    if (host === this.panelEl) {
      if (host && this.glass && this.engine) this.updatePanelMap(host, host.offsetWidth, host.offsetHeight);
      return;
    }
    this.panelRo?.disconnect();
    this.panelEl = host;
    this.panelKey = "";
    if (!host || typeof ResizeObserver === "undefined") return;
    this.panelRo = new ResizeObserver((entries) => {
      const box = entries[0]?.borderBoxSize?.[0];
      const w = box ? box.inlineSize : host.offsetWidth;
      const h = box ? box.blockSize : host.offsetHeight;
      this.updatePanelMap(host, w, h);
    });
    this.panelRo.observe(host, { box: "border-box" });
    if (this.glass && this.engine) this.updatePanelMap(host, host.offsetWidth, host.offsetHeight);
  }

  private updatePanelMap(_host: HTMLElement, rawW: number, rawH: number) {
    const lib = this.glass;
    const engine = this.engine;
    if (!lib || !engine) return;
    const w = Math.round(rawW / 8) * 8;
    const h = Math.round(rawH / 8) * 8;
    const key = `${w}x${h}`;
    if (!w || !h || key === this.panelKey) return;
    this.panelKey = key;
    const map = lib.renderLensMap({ ...PANEL, width: w, height: h }, 0.5);
    engine.setPanelMap(map.canvas, PANEL.refraction);
    this.wake();
  }

  attach(engine: WaterEngine) {
    this.engine = engine;
    for (const s of this.surfaces) this.prepare(s);
    this.syncPanelObserver();
    this.wake();
    // the glass lens that rides over surfaced screenshots
    loadGlass().then((lib) => {
      if (!lib || this.engine !== engine) return;
      this.glass = lib;
      const map = lib.renderLensMap(LENS, 1);
      engine.setLensMap(map.canvas, LENS.refraction);
      this.syncPanelObserver();
      this.wake();
    });
  }

  detach() {
    cancelAnimationFrame(this.raf);
    this.raf = 0;
    this.panelRo?.disconnect();
    this.panelRo = null;
    this.panelEl = null;
    this.panelKey = "";
    this.imageIo?.disconnect();
    this.imageIo = null;
    for (const s of this.surfaces) {
      if (s.texture) {
        this.engine?.deleteTexture(s.texture);
        s.texture = null;
      }
      s.loading = false;
      delete s.el.dataset.waterReady;
    }
    this.engine?.destroy();
    this.engine = null;
  }

  pause() {
    if (this.raf) {
      cancelAnimationFrame(this.raf);
      this.raf = 0;
    }
    this.pending = null;
    this.drops = [];
    this.lastFrameAt = 0;
    this.engine?.resetClock();
  }

  register(
    el: HTMLElement,
    kind: SurfaceKind,
    src?: string,
    panel?: HTMLElement | null,
    maxWidth?: number
  ): TrackedSurface {
    const s: TrackedSurface = {
      id: this.nextId++,
      kind,
      el,
      progress: kind === "image" ? 0 : 1,
      texture: null,
      texSize: [1, 1],
      src,
      panel,
      maxWidth,
      tween: null,
    };
    this.surfaces.push(s);
    this.surfaces.sort((a, b) => KIND_ORDER[a.kind] - KIND_ORDER[b.kind] || a.id - b.id);
    if (this.engine) {
      this.prepare(s);
      if (panel) this.syncPanelObserver();
    }
    return s;
  }

  unregister(s: TrackedSurface) {
    this.imageIo?.unobserve(s.el);
    this.surfaces = this.surfaces.filter((x) => x !== s);
    if (s.texture) {
      this.engine?.deleteTexture(s.texture);
      s.texture = null;
    }
    s.tween = null;
    if (s.panel && s.panel === this.panelEl) this.syncPanelObserver();
    this.wake();
  }

  /** Ease a surface's progress (0 -> 1) with cubic-out directly inside the water loop (no GSAP). */
  reveal(s: TrackedSurface, durationSec: number) {
    if (durationSec <= 0) {
      s.progress = 1;
      s.tween = null;
    } else {
      s.tween = { from: s.progress, to: 1, start: performance.now(), dur: durationSec * 1000 };
    }
    this.wake();
  }

  private prepare(s: TrackedSurface) {
    if (!this.engine) return;
    if (s.kind !== "image") {
      s.el.dataset.waterReady = "";
      this.wake();
      return;
    }
    if (!s.src || s.texture || s.loading) return;
    // Defer offscreen thumbnail texture uploads until near the viewport.
    this.ensureImageObserver();
    if (this.imageIo) {
      this.ioMap.set(s.el, s);
      this.imageIo.observe(s.el);
    } else {
      this.loadImage(s);
    }
  }

  private async loadImage(s: TrackedSurface) {
    const engine = this.engine;
    if (!engine || !s.src || s.loading || s.texture) return;
    s.loading = true;
    try {
      const domImg = s.el.querySelector("img");
      const { tex, size } = await engine.texture(s.src, domImg, s.maxWidth ?? 0);
      if (this.engine !== engine || !this.surfaces.includes(s)) {
        engine.deleteTexture(tex);
        return;
      }
      s.texture = tex;
      s.texSize = size;
      s.el.dataset.waterReady = "";
      this.wake();
    } catch {
      // the DOM image stays visible
    } finally {
      s.loading = false;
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
        this.lastFlow = performance.now();
      }
    }
    this.lastPointer = { x, y };
    this.wake();
  }

  /** A soft drop, for water falling into the sea (the footer's stream). Only wakes waves, not fluid. */
  drip(x: number, y: number) {
    this.drops.push({ x, y, amount: 0.55, radius: 0.00009 });
    this.wake();
  }

  /** A click/tap lands harder: one wide ring. Only wakes waves, not fluid. */
  tap(x: number, y: number) {
    this.drops.push({ x, y, amount: 1.6, radius: 0.00022 });
    this.wake();
  }

  /** While a page change pours into a sea or a divider line, that one element's water is held back. */
  private held: HTMLElement | null = null;
  fieldOver() {
    return this.engine?.over ?? 0;
  }
  private liftFrom = -1e9;
  hold(el: HTMLElement | null) {
    if (this.held && !el) this.liftFrom = performance.now();
    this.held = el;
    this.wake();
  }

  /** Schedule a render pass (without triggering the 24-pass velocity fluid simulation). */
  wake() {
    this.lastRenderNeed = performance.now();
    if (!this.raf && this.engine && !document.hidden) {
      this.raf = requestAnimationFrame(this.frame);
    }
  }

  private frame = (now: number) => {
    this.raf = 0;
    const engine = this.engine;
    if (!engine || document.hidden) return;

    const dt = this.lastFrameAt ? Math.min(0.05, Math.max(0, (now - this.lastFrameAt) / 1000)) : 1 / 60;
    this.lastFrameAt = now;

    // Advance any surfacing progress tweens (power3.out).
    let tweening = false;
    for (let i = 0; i < this.surfaces.length; i++) {
      const s = this.surfaces[i];
      const tw = s.tween;
      if (!tw) continue;
      const t = Math.min(1, (now - tw.start) / tw.dur);
      const ease = 1 - (1 - t) * (1 - t) * (1 - t);
      s.progress = tw.from + (tw.to - tw.from) * ease;
      if (t >= 1) s.tween = null;
      else tweening = true;
    }

    const w = window.innerWidth;
    const h = engine.fieldH;
    const over = engine.over;

    if (this.pending) {
      const { x, y, dx, dy } = this.pending;
      engine.splat(x / w, 1 - (y + over) / h, dx / w, -dy / h);
      this.pending = null;
    }
    if (this.drops.length) {
      for (let i = 0; i < this.drops.length; i++) {
        const d = this.drops[i];
        engine.drop(d.x / w, 1 - (d.y + over) / h, d.amount, d.radius);
      }
      this.lastDrop = now;
      this.drops.length = 0;
    }

    const flowing = now - this.lastFlow < IDLE_MS;
    const rippling = now - this.lastDrop < WAVES_MS;
    const lifting = !this.held && now - this.liftFrom < 1200;
    const recentlyWoken = now - this.lastRenderNeed < ACTIVE_MS;
    const interactive = flowing || rippling || lifting || tweening || recentlyWoken || this.lens.on || this.lens.alpha > 0.01;

    // Throttle slow ambient-only rendering (caustics + gentle tide swell) to ~30fps.
    if (!interactive && now - this.lastRenderAt < AMBIENT_INTERVAL_MS) {
      this.raf = requestAnimationFrame(this.frame);
      return;
    }
    this.lastRenderAt = now;

    if (flowing) engine.step(now);
    if (rippling) engine.stepWaves(dt);

    // Single DOM read pass: measure every surface at most once and reuse for lens, cull, and inView.
    const vh = window.innerHeight;
    const scrollY = window.scrollY;
    const p = this.lastPointer;
    const checkLens = engine.hasLens && !!p;
    const checkPanel = engine.hasPanel;
    let lensHit = false;
    let anyInView = false;
    const measured = this.measured;
    measured.length = 0;

    for (let i = 0; i < this.surfaces.length; i++) {
      const s = this.surfaces[i];
      if (s.kind === "image" && (!s.texture || s.progress <= 0.001)) continue;
      const r = s.el.getBoundingClientRect();
      if (r.width === 0) continue;
      const inView = r.bottom > 0 && r.top < vh;
      if (inView) anyInView = true;

      if (checkLens && p && s.kind === "image" && s.progress >= 0.6 && s.el.dataset.lens !== undefined) {
        if (p.x >= r.left && p.x <= r.right && p.y >= r.top && p.y <= r.bottom) lensHit = true;
      }

      if (s.el === this.held) continue;
      if (r.bottom < -over || r.top > h - over) continue;
      const panelRect = checkPanel && s.kind === "sea" && s.panel ? s.panel.getBoundingClientRect() : null;
      measured.push({ surface: s, rect: r, panelRect });
    }

    // Step lens smoothly without additional layout reads.
    const l = this.lens;
    if (lensHit && p) {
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
    const lensVisible = engine.hasLens && l.alpha > 0.01;

    // DOM write after all reads, only when scroll position actually changed.
    engine.syncScrollTransform(scrollY);

    engine.lift = this.held ? 0 : Math.min(1, Math.max(0, (now - this.liftFrom) / 1200));
    engine.render(
      measured,
      w,
      lensVisible ? { x: l.x - LENS.width / 2, y: l.y - LENS.height / 2, w: LENS.width, h: LENS.height, alpha: l.alpha } : undefined,
      now / 1000,
      now
    );

    if (flowing || rippling || tweening || lifting || lensVisible || anyInView) {
      this.raf = requestAnimationFrame(this.frame);
    }
  };
}

const Ctx = createContext<WaterHub | null>(null);

export function WaterProvider({ children }: { children: React.ReactNode }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [hub] = useState(() => new WaterHub());

  useEffect(() => {
    const el = canvas.current;
    if (!el) return;
    let engine: WaterEngine | null = null;
    try {
      engine = WaterEngine.create(el, COLORS);
    } catch (e) {
      if (process.env.NODE_ENV !== "production") console.warn("water: static fallback", e);
      return;
    }
    if (!engine) return;
    const activeEngine = engine;
    const root = document.documentElement;
    root.dataset.water = "on";
    hub.attach(activeEngine);
    // the canvas fades in once it has drawn, while the CSS stand-ins fade out beneath it
    const ready = requestAnimationFrame(() => requestAnimationFrame(() => (el.dataset.ready = "")));

    // Pre-compile simulation shaders during browser idle time so first interaction never stalls.
    let idleId = 0;
    const ric = window.requestIdleCallback as ((cb: () => void, o?: { timeout?: number }) => number) | undefined;
    const cic = window.cancelIdleCallback as ((id: number) => void) | undefined;
    if (ric) {
      idleId = ric(() => activeEngine.warmUp(), { timeout: 1500 });
    } else {
      idleId = globalThis.setTimeout(() => activeEngine.warmUp(), 300) as unknown as number;
    }

    const move = (e: PointerEvent) => {
      if (e.pointerType === "mouse") hub.pointer(e.clientX, e.clientY);
    };
    const wake = () => hub.wake();
    let resizeRaf = 0;
    const resize = () => {
      if (resizeRaf) return;
      resizeRaf = requestAnimationFrame(() => {
        resizeRaf = 0;
        activeEngine.resize();
        hub.wake();
      });
    };
    const visibility = () => {
      if (document.hidden) hub.pause();
      else hub.wake();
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
    document.addEventListener("visibilitychange", visibility);
    el.addEventListener("webglcontextlost", lost);
    return () => {
      cancelAnimationFrame(ready);
      cancelAnimationFrame(resizeRaf);
      if (cic) cic(idleId);
      else globalThis.clearTimeout(idleId);
      delete el.dataset.ready;
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", cancel);
      window.removeEventListener("scroll", wake);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", visibility);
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

/** The water hub, for the page-change pour (null without the provider). */
export function useWaterHub() {
  return useContext(Ctx);
}

export function useWaterSurface(
  ref: React.RefObject<HTMLElement | null>,
  kind: SurfaceKind,
  src?: string,
  panel?: React.RefObject<HTMLElement | null>,
  maxWidth?: number
) {
  const hub = useContext(Ctx);
  const handle = useRef<{
    surface: Surface | null;
    wake: () => void;
    drip: (x: number, y: number) => void;
    reveal: (durationSec: number) => void;
  }>({
    surface: null,
    wake: () => {},
    drip: () => {},
    reveal: () => {},
  });

  useEffect(() => {
    const el = ref.current;
    if (!hub || !el) return;
    const h = handle.current;
    const s = hub.register(el, kind, src, panel?.current ?? null, maxWidth);
    h.surface = s;
    h.wake = () => hub.wake();
    h.drip = (x, y) => hub.drip(x, y);
    h.reveal = (durationSec) => hub.reveal(s, durationSec);
    return () => {
      hub.unregister(s);
      h.surface = null;
      h.drip = () => {};
      h.reveal = () => {};
    };
  }, [hub, ref, kind, src, panel, maxWidth]);

  return handle;
}
