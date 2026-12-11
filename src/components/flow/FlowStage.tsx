"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import FlowStep, { type FlowForm } from "./FlowSteps";
import { Liquid, type VesselShape } from "./liquid";
import BackTrail from "@/lab/BackTrail";

// The flowing UI sketch, explaining itself: every container holds one thing water does, so
// opening one is the demonstration of what it says. Content is water; components are only vessels. There is one body
// of water and every interaction pours it into a different vessel:
//   surface  the four projects' water lies merged as one sea under the claim
//   work     the sea splits into four channels; hovering one swells it and takes the water
//            from its neighbours (the total stays the same: attention is conserved)
//   project  the chosen channel widens into a pool and the others drain into it
// Each vessel is a spring (position, size, corner), so the water lags, overshoots and settles;
// while it moves, neighbours melt together and pull necks between them. The words ride on the
// vessels and only move; they never deform. Under it all is plain HTML: links to the real
// project pages, headings, a list. Back, Escape, the keyboard and the browser's history work.

/** One part of a step: what water does, what that became on screen. */
export type FlowPart = { label: string; text?: string; list?: string[] };

/** One container's content: on the sketch, one thing water does and what it taught. */
export type FlowProject = {
  id: string;
  title: string;
  /** the small line on the right of a channel, and in the pool's header */
  meta: string;
  /** the rule in one line: under the channel's name on hover, and the pool's lead */
  description: string;
  /** the vessel this step pours into, shaped like what it explains (FlowSteps) */
  form: FlowForm;
  parts: FlowPart[];
  /** how to see it happen, right here */
  try?: string;
  /** the same, for a touch screen (no pointer, no Escape key), when it differs */
  tryTouch?: string;
  links?: { href: string; label: string }[];
};

export type FlowLabels = {
  surface: string;
  work: string;
  /** the way back to the portfolio, top left, as in every lab room */
  home: { href: string; label: string };
  exit: { href: string; label: string };
  pour: string;
  back: string;
  try: string;
  list: string;
};

type View = { name: "surface" } | { name: "work" } | { name: "project"; id: string };

const BASE = "/lab/flow";
const HEAD = 72;
const gutter = (vw: number) => Math.max(16, Math.min(80, vw * 0.05));

function layout(view: View, hover: string | null, ids: string[], vw: number, vh: number): VesselShape[] {
  const G = gutter(vw);
  if (view.name === "surface") {
    // on a phone the question is short, so the sea comes up closer under it (flow.css matches)
    const sea = vw < 700 ? 0.44 : 0.56;
    const pool = { x: -60, y: Math.round(vh * sea), w: vw + 120, h: vh * (1 - sea) + 80, r: 48 };
    return ids.map(() => ({ ...pool }));
  }
  if (view.name === "project") {
    // normally measured from the step's own vessels (measure); this is the fallback
    const pool = { x: G * 0.5, y: HEAD + 8, w: vw - G, h: vh - HEAD - 8 - G * 0.5, r: 36 };
    return ids.map(() => ({ ...pool }));
  }
  const narrow = vw < 700;
  const top = HEAD + (narrow ? 76 : 116);
  const gap = narrow ? 10 : 14;
  const avail = vh - top - Math.max(16, G * 0.6);
  const base = Math.max(narrow ? 60 : 76, (avail - gap * (ids.length - 1)) / ids.length);
  const swell = base * 0.55;
  let y = top;
  return ids.map((id) => {
    const h = hover ? (id === hover ? base + swell : base - swell / (ids.length - 1)) : base;
    const s = { x: G, y, w: vw - 2 * G, h, r: Math.min(26, h / 2) };
    y += h + gap;
    return s;
  });
}

/** The open step's vessels, measured off the page: one target (and pour delay) per body of water. */
function measure(root: HTMLElement | null, n: number, vw: number, vh: number): { shapes: VesselShape[]; delays: (number | null)[] } | null {
  const els = root ? Array.from(root.querySelectorAll<HTMLElement>("[data-vessel]")) : [];
  if (!els.length) return null;
  const found = els.map((el) => {
    const b = el.getBoundingClientRect();
    let { left: x, width: w, height: h } = b;
    const y = b.top;
    const bleed = el.dataset.bleed ?? "";
    if (bleed.includes("x")) {
      x = -80;
      w = vw + 160;
    }
    if (bleed.includes("down")) h = Math.max(h, vh - y) + vh * 0.5;
    // on a phone the big round ends would cut into the words
    const r = Math.min(Number(el.dataset.r ?? 28), w / 2, h / 2, vw < 700 ? 36 : Infinity);
    return {
      shape: { x, y, w, h, r },
      slot: el.dataset.slot != null ? Number(el.dataset.slot) : null,
      delay: el.dataset.delay != null ? Number(el.dataset.delay) : null,
    };
  });
  const slotted = found.every((f) => f.slot != null);
  const shapes: VesselShape[] = [];
  const delays: (number | null)[] = [];
  for (let i = 0; i < n; i++) {
    // more bodies of water than vessels: they share, and melt into one
    const f = slotted ? (found.find((v) => v.slot === i) ?? found[0]) : found[Math.floor((i * found.length) / n)];
    shapes.push({ ...f.shape });
    delays.push(f.delay);
  }
  return { shapes, delays };
}

function parse(search: string, ids: string[]): View {
  const v = new URLSearchParams(search).get("view");
  if (v === "work") return { name: "work" };
  if (v && ids.includes(v)) return { name: "project", id: v };
  return { name: "surface" };
}
const href = (v: View) => (v.name === "surface" ? BASE : v.name === "work" ? `${BASE}?view=work` : `${BASE}?view=${v.id}`);

type Spring = { cur: VesselShape; vel: VesselShape; target: VesselShape; next: VesselShape | null; at: number };
const KEYS = ["x", "y", "w", "h", "r"] as const;

export default function FlowStage({
  name,
  claim,
  intro,
  projects,
  initial,
  labels: L,
}: {
  name: string;
  claim: string;
  intro: string;
  projects: FlowProject[];
  initial: string;
  labels: FlowLabels;
}) {
  const ids = projects.map((p) => p.id);
  const [view, setView] = useState<View>(() => parse(initial, ids));
  const [hover, setHover] = useState<string | null>(null);
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const boxes = useRef<(HTMLLIElement | null)[]>([]);
  const lastOpen = useRef<string | null>(null);
  const springs = useRef<Spring[] | null>(null);
  const prev = useRef<View>(view);
  const detailHead = useRef<HTMLHeadingElement>(null);
  const detail = useRef<HTMLElement>(null);
  const scrolled = useRef(0);
  // how much the water's edge trembles: the shore step turns it up
  const wobble = useRef(1);
  const pointer = useRef<{ x: number; y: number } | null>(null);

  const go = useCallback((v: View, push = true) => {
    setHover(null);
    setView(v);
    if (push) window.history.pushState(null, "", href(v));
  }, []);

  // retarget the springs whenever the view or the hovered channel changes, staggered by view
  useLayoutEffect(() => {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    let measured: ReturnType<typeof measure> = null;
    if (view.name === "project") {
      if (detail.current) detail.current.scrollTop = 0;
      scrolled.current = 0;
      measured = measure(detail.current, ids.length, vw, vh);
    }
    const step = view.name === "project" ? projects.find((p) => p.id === view.id) : null;
    wobble.current = step?.form === "shore" ? 2.6 : 1;
    const targets = measured?.shapes ?? layout(view, hover, ids, vw, vh);
    const now = performance.now();
    if (!springs.current) {
      springs.current = targets.map((t) => ({ cur: { ...t }, vel: { x: 0, y: 0, w: 0, h: 0, r: 0 }, target: { ...t }, next: null, at: 0 }));
      return;
    }
    const from = prev.current;
    const ci = view.name === "project" ? ids.indexOf(view.id) : from.name === "project" ? ids.indexOf(from.id) : -1;
    springs.current.forEach((s, i) => {
      let delay = 0;
      if (from.name !== view.name) {
        if (from.name === "surface" && view.name === "work") delay = i * 90;
        else if (view.name === "surface") delay = (ids.length - 1 - i) * 60;
        else if (ci >= 0) delay = i === ci ? 0 : 60 + Math.abs(i - ci) * 75;
        // a step can choose the order its vessels fill in (the cascade pours down its stairs)
        if (measured?.delays[i] != null) delay = measured.delays[i]!;
      }
      s.next = targets[i];
      s.at = now + delay;
    });
    prev.current = view;
  }, [view, hover]); // eslint-disable-line react-hooks/exhaustive-deps

  // the history: back and forward pour the water back
  useEffect(() => {
    const pop = () => go(parse(window.location.search, ids), false);
    window.addEventListener("popstate", pop);
    return () => window.removeEventListener("popstate", pop);
  }, [go]); // eslint-disable-line react-hooks/exhaustive-deps

  // Escape climbs back up; the wheel pours between surface and work
  useEffect(() => {
    let quiet = 0;
    const key = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (view.name === "project") go({ name: "work" });
      else if (view.name === "work") go({ name: "surface" });
    };
    const wheel = (e: WheelEvent) => {
      const now = performance.now();
      if (now < quiet || Math.abs(e.deltaY) < 24) return;
      if (view.name === "surface" && e.deltaY > 0) go({ name: "work" });
      else if (view.name === "work" && e.deltaY < 0) go({ name: "surface" });
      else return;
      quiet = now + 1100;
    };
    window.addEventListener("keydown", key);
    window.addEventListener("wheel", wheel, { passive: true });
    return () => {
      window.removeEventListener("keydown", key);
      window.removeEventListener("wheel", wheel);
    };
  }, [view, go]);

  // the open step scrolls: its water goes with its words, exactly; when the words reflow (fonts,
  // a resize), the water pours into the new shapes
  useEffect(() => {
    const d = detail.current;
    if (view.name !== "project" || !d) return;
    const onScroll = () => {
      const dy = d.scrollTop - scrolled.current;
      scrolled.current = d.scrollTop;
      springs.current?.forEach((s) => {
        s.cur.y -= dy;
        s.target.y -= dy;
        if (s.next) s.next.y -= dy;
      });
    };
    const ro = new ResizeObserver(() => {
      const m = measure(d, ids.length, window.innerWidth, window.innerHeight);
      if (!m) return;
      springs.current?.forEach((s, i) => {
        if (s.next) s.next = m.shapes[i];
        else s.target = m.shapes[i];
      });
    });
    const inner = d.firstElementChild;
    if (inner) ro.observe(inner);
    d.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      ro.disconnect();
      d.removeEventListener("scroll", onScroll);
    };
  }, [view]); // eslint-disable-line react-hooks/exhaustive-deps

  // focus follows the water: into the pool when it opens, back to the channel when it closes
  useEffect(() => {
    if (view.name === "project") {
      lastOpen.current = view.id;
      const t = window.setTimeout(() => detailHead.current?.focus({ preventScroll: true }), 500);
      return () => window.clearTimeout(t);
    }
    if (view.name === "work" && lastOpen.current) {
      document.querySelector<HTMLElement>(`[data-flow-row="${lastOpen.current}"]`)?.focus({ preventScroll: true });
      lastOpen.current = null;
    }
  }, [view]);

  // the loop: integrate the springs, place the vessels' words, draw the water
  useEffect(() => {
    const el = stage.current;
    const cv = canvas.current;
    if (!el || !cv) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let liquid: Liquid | null = null;
    try {
      liquid = Liquid.create(cv);
    } catch {
      liquid = null;
    }
    if (liquid) el.dataset.liquid = "";
    document.documentElement.classList.add("flow-route");
    let resizeRaf = 0;
    const onResize = () => {
      if (resizeRaf) return;
      resizeRaf = requestAnimationFrame(() => {
        resizeRaf = 0;
        liquid?.resize();
        const vw = window.innerWidth;
        const vh = window.innerHeight;
        const targets = (prev.current.name === "project" ? measure(detail.current, ids.length, vw, vh)?.shapes : null) ?? layout(prev.current, null, ids, vw, vh);
        springs.current?.forEach((s, i) => {
          s.next = targets[i];
          s.at = 0;
        });
      });
    };
    let lastPointerAt = 0;
    const onMove = (e: PointerEvent) => {
      pointer.current = e.pointerType === "mouse" ? { x: e.clientX, y: e.clientY } : null;
      lastPointerAt = performance.now();
    };
    window.addEventListener("resize", onResize);
    window.addEventListener("pointermove", onMove, { passive: true });

    let raf = 0;
    let last = performance.now();
    let lastRenderAt = 0;
    let styledSettled = false;
    const K = 120; // stiffness
    const D = 15; // damping: a little under critical, so the water overshoots and settles
    const frame = (now: number) => {
      raf = 0;
      if (document.hidden) return;
      raf = requestAnimationFrame(frame);
      const dt = Math.min(1 / 30, Math.max(0, (now - last) / 1000));
      last = now;
      const all = springs.current;
      if (!all) return;
      let energy = 0;
      let moving = false;
      for (let i = 0; i < all.length; i++) {
        const s = all[i];
        if (s.next) {
          moving = true;
          if (now >= s.at) {
            s.target = s.next;
            s.next = null;
          }
        }
        for (const k of KEYS) {
          if (calm) {
            if (s.cur[k] !== s.target[k]) moving = true;
            s.cur[k] = s.target[k];
            s.vel[k] = 0;
            continue;
          }
          const diff = s.target[k] - s.cur[k];
          if (Math.abs(diff) > 0.08 || Math.abs(s.vel[k]) > 0.25) {
            moving = true;
            const a = diff * K - s.vel[k] * D;
            s.vel[k] += a * dt;
            s.cur[k] += s.vel[k] * dt;
            energy += Math.abs(s.vel[k]);
          } else if (s.cur[k] !== s.target[k] || s.vel[k] !== 0) {
            moving = true;
            s.cur[k] = s.target[k];
            s.vel[k] = 0;
          }
        }
      }

      // Only write layout-affecting styles when springs actually moved (avoids per-frame reflow at rest).
      if (moving || !styledSettled) {
        for (let i = 0; i < all.length; i++) {
          const box = boxes.current[i];
          if (!box) continue;
          const c = all[i].cur;
          box.style.transform = `translate3d(${c.x}px, ${c.y}px, 0)`;
          box.style.width = `${Math.max(0, c.w)}px`;
          box.style.height = `${Math.max(0, c.h)}px`;
          box.style.borderRadius = `${c.r}px`;
        }
        styledSettled = !moving;
      }

      const pointerActive = now - lastPointerAt < 300;
      if (!moving && !pointerActive && now - lastRenderAt < 33) return; // 30fps ambient idle
      lastRenderAt = now;

      const e = Math.min(1, energy / 9000);
      liquid?.render(
        all.map((s) => s.cur),
        calm ? 0 : now / 1000,
        8 + e * 70,
        e,
        calm ? null : pointer.current,
        { mix: 0, amp: 1 },
        { wobble: wobble.current }
      );
    };
    const onVisibility = () => {
      if (document.hidden) {
        cancelAnimationFrame(raf);
        raf = 0;
      } else if (!raf) {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      }
    };
    document.addEventListener("visibilitychange", onVisibility);
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      cancelAnimationFrame(resizeRaf);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onMove);
      liquid?.destroy();
      delete el.dataset.liquid;
      document.documentElement.classList.remove("flow-route");
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const open = view.name === "project" ? projects.find((p) => p.id === view.id) : null;
  const openIdx = open ? ids.indexOf(open.id) : -1;

  return (
    <div ref={stage} className="flow-stage" data-view={view.name}>
      <canvas ref={canvas} className="flow-canvas" aria-hidden />

      <header className="flow-head">
        <div className="flow-head-start">
          <BackTrail className="flow-trail" backClass="flow-home" homeClass="flow-home flow-trail-home" longClass="flow-home-t" />
          <button type="button" className="flow-name" onClick={() => go({ name: "surface" })}>
            {name}
          </button>
        </div>
        <nav aria-label="Flow">
          <button type="button" aria-current={view.name === "surface" || undefined} onClick={() => go({ name: "surface" })}>
            {L.surface}
          </button>
          <button type="button" aria-current={view.name !== "surface" || undefined} onClick={() => go({ name: "work" })}>
            {L.work}
          </button>
          <a href={L.exit.href} className="flow-exit">
            {L.exit.label}
          </a>
        </nav>
      </header>

      <main id="main" tabIndex={-1} className="flow-main">
        {/* surface: the claim on dry ground, the intro on the sea */}
        <section className="flow-surface" aria-hidden={view.name !== "surface"} inert={view.name !== "surface"}>
          <h1 className="flow-claim">{claim}</h1>
          <div className="flow-sea-text">
            <p>{intro}</p>
            <button type="button" className="flow-pour" onClick={() => go({ name: "work" })}>
              {L.pour} <span aria-hidden>↓</span>
            </button>
          </div>
        </section>

        {/* work: the heading on dry ground; each channel carries its project */}
        <h2 className="flow-work-title" aria-hidden={view.name !== "work"}>
          {L.work}
        </h2>
        <ol className="flow-vessels" aria-label={L.list} inert={view.name !== "work"}>
          {projects.map((p, i) => (
            <li key={p.id} ref={(n) => void (boxes.current[i] = n)} className="flow-vessel" data-hover={hover === p.id || undefined}>
              <a
                href={`${BASE}?view=${p.id}`}
                className="flow-row"
                data-flow-row={p.id}
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey) return;
                  e.preventDefault();
                  go({ name: "project", id: p.id });
                }}
                onPointerEnter={(e) => e.pointerType === "mouse" && setHover(p.id)}
                onPointerLeave={(e) => e.pointerType === "mouse" && setHover(null)}
                onFocus={() => setHover(p.id)}
                onBlur={() => setHover(null)}
              >
                <span className="flow-no">{String(i + 1).padStart(2, "0")}</span>
                <span className="flow-row-text">
                  <span className="flow-row-title">{p.title}</span>
                  <span className="flow-row-desc">{p.description}</span>
                </span>
                <span className="flow-row-meta">{p.meta}</span>
              </a>
            </li>
          ))}
        </ol>

        {/* project: the pool's contents, laid out where the pool settles */}
        <section
          ref={detail}
          className="flow-detail"
          data-open={open ? "" : undefined}
          data-form={open?.form}
          aria-hidden={!open}
          inert={!open}
          aria-labelledby="flow-detail-title"
        >
          {open ? (
            <div className="flow-detail-inner">
              <FlowStep step={open} index={openIdx} count={projects.length} labels={L} onBack={() => go({ name: "work" })} headRef={detailHead} />
            </div>
          ) : null}
        </section>
      </main>
    </div>
  );
}
