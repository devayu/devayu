"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { Liquid, type VesselShape } from "./liquid";

// The flowing UI prototype, explaining itself: every container holds a step of the idea, so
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

/** One container's content: on the prototype, a step of the idea it explains. */
export type FlowProject = {
  id: string;
  title: string;
  /** the small line on the right of a channel, and in the pool's header */
  meta: string;
  description: string;
  record: string[];
  /** "Made with" in the pool */
  made?: string;
  links?: { href: string; label: string }[];
  image?: { src: string; alt: string };
};

export type FlowLabels = {
  surface: string;
  work: string;
  exit: { href: string; label: string };
  pour: string;
  back: string;
  made: string;
  list: string;
};

type View = { name: "surface" } | { name: "work" } | { name: "project"; id: string };

const HEAD = 72;
const gutter = (vw: number) => Math.max(16, Math.min(80, vw * 0.05));

function layout(view: View, hover: string | null, ids: string[], vw: number, vh: number): VesselShape[] {
  const G = gutter(vw);
  if (view.name === "surface") {
    const pool = { x: -60, y: Math.round(vh * 0.56), w: vw + 120, h: vh * 0.44 + 80, r: 48 };
    return ids.map(() => ({ ...pool }));
  }
  if (view.name === "project") {
    const pool = { x: G * 0.5, y: HEAD + 8, w: vw - G, h: vh - HEAD - 8 - G * 0.5, r: 36 };
    return ids.map(() => ({ ...pool }));
  }
  const narrow = vw < 700;
  const top = HEAD + (narrow ? 76 : 116);
  const gap = narrow ? 10 : 14;
  const avail = vh - top - Math.max(16, G * 0.6);
  const base = Math.max(76, (avail - gap * (ids.length - 1)) / ids.length);
  const swell = base * 0.55;
  let y = top;
  return ids.map((id) => {
    const h = hover ? (id === hover ? base + swell : base - swell / (ids.length - 1)) : base;
    const s = { x: G, y, w: vw - 2 * G, h, r: Math.min(26, h / 2) };
    y += h + gap;
    return s;
  });
}

function parse(search: string, ids: string[]): View {
  const v = new URLSearchParams(search).get("view");
  if (v === "work") return { name: "work" };
  if (v && ids.includes(v)) return { name: "project", id: v };
  return { name: "surface" };
}
const href = (v: View) => (v.name === "surface" ? "/flow" : v.name === "work" ? "/flow?view=work" : `/flow?view=${v.id}`);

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
    const targets = layout(view, hover, ids, vw, vh);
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
    const onResize = () => {
      liquid?.resize();
      const targets = layout(prev.current, null, ids, window.innerWidth, window.innerHeight);
      springs.current?.forEach((s, i) => {
        s.next = targets[i];
        s.at = 0;
      });
    };
    const onMove = (e: PointerEvent) => {
      pointer.current = e.pointerType === "mouse" ? { x: e.clientX, y: e.clientY } : null;
    };
    window.addEventListener("resize", onResize);
    window.addEventListener("pointermove", onMove, { passive: true });

    let raf = 0;
    let last = performance.now();
    const K = 120; // stiffness
    const D = 15; // damping: a little under critical, so the water overshoots and settles
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(1 / 30, (now - last) / 1000);
      last = now;
      const all = springs.current;
      if (!all) return;
      let energy = 0;
      all.forEach((s, i) => {
        if (s.next && now >= s.at) {
          s.target = s.next;
          s.next = null;
        }
        for (const k of KEYS) {
          if (calm) {
            s.cur[k] = s.target[k];
            s.vel[k] = 0;
            continue;
          }
          const a = (s.target[k] - s.cur[k]) * K - s.vel[k] * D;
          s.vel[k] += a * dt;
          s.cur[k] += s.vel[k] * dt;
          energy += Math.abs(s.vel[k]);
        }
        const box = boxes.current[i];
        if (box) {
          const c = s.cur;
          box.style.transform = `translate(${c.x}px, ${c.y}px)`;
          box.style.width = `${Math.max(0, c.w)}px`;
          box.style.height = `${Math.max(0, c.h)}px`;
          box.style.borderRadius = `${c.r}px`;
        }
      });
      const e = Math.min(1, energy / 9000);
      liquid?.render(
        all.map((s) => s.cur),
        calm ? 0 : now / 1000,
        8 + e * 70,
        e,
        calm ? null : pointer.current
      );
    };
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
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
        <button type="button" className="flow-name" onClick={() => go({ name: "surface" })}>
          {name}
        </button>
        <nav aria-label="Flow">
          <button type="button" aria-current={view.name === "surface" || undefined} onClick={() => go({ name: "surface" })}>
            {L.surface}
          </button>
          <button type="button" aria-current={view.name !== "surface" || undefined} onClick={() => go({ name: "work" })}>
            {L.work}
          </button>
          <a href={L.exit.href}>{L.exit.label}</a>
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
                href={`/flow?view=${p.id}`}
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
        <section className="flow-detail" data-open={open ? "" : undefined} aria-hidden={!open} inert={!open} aria-labelledby="flow-detail-title">
          {open ? (
            <div className="flow-detail-inner">
              <div className="flow-detail-top">
                <button type="button" className="flow-back" onClick={() => go({ name: "work" })}>
                  <span aria-hidden>←</span> {L.back}
                </button>
                <p className="flow-detail-meta">
                  {String(openIdx + 1).padStart(2, "0")} · {open.meta}
                </p>
              </div>
              <h2 id="flow-detail-title" ref={detailHead} tabIndex={-1} className="flow-detail-title">
                {open.title}
              </h2>
              <p className="flow-detail-lead">{open.description}</p>
              <div className="flow-detail-grid">
                <ul className="flow-detail-record">
                  {open.record.map((r) => (
                    <li key={r}>{r}</li>
                  ))}
                </ul>
                <div>
                  {open.made ? (
                    <>
                      <p className="label">{L.made}</p>
                      <p className="flow-detail-stack">{open.made}</p>
                    </>
                  ) : null}
                  {open.links?.length ? (
                    <p className="flow-detail-links">
                      {open.links.map((l) => (
                        <a key={l.href} href={l.href}>
                          {l.label}
                        </a>
                      ))}
                    </p>
                  ) : null}
                </div>
              </div>
              {open.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img className="flow-detail-shot" src={open.image.src} alt={open.image.alt} width={1440} height={900} />
              ) : null}
            </div>
          ) : null}
        </section>
      </main>
    </div>
  );
}
