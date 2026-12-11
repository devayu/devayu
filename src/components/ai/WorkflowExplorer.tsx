"use client";

import Highlight from "@/components/Highlight";
import { aiLinks, aiPage, type WorkflowStep } from "@/content/ai";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";

// Two views of the same workflow with seamless, layout-locked transitions:
// - Overview (default): 4 phases showing topology + inline skill slots.
// - Technical: 9-step engineering map with branches, feedback loops, and inline skill slots.
//
// Animation design (web-animation-design):
// - Segmented mode switch uses a GPU-accelerated sliding thumb (ease-in-out-cubic, 240ms) paired
//   with button ink color so thumb + label move as one unit.
// - Both SVG topologies share one centered grid stage so toggling Overview <-> Technical cross-reveals
//   with opacity + scale(0.975) + subtle blur(3px) and staggered node entrance — zero vertical jump.
// - All 4 overview + 9 technical panels share one subgrid cell: tallest step locks height once so the
//   segmented progress bar and Prev / Pause-Play / Next controls NEVER shift across slides OR modes.
// - Directional slide reveal (before / active / after) stays in spatial lockstep with the SVG water
//   droplet's travel direction, with subtle 3-beat hierarchy stagger finishing under 300ms.

const W = aiPage.workflow;
type Mode = "overview" | "technical";

const STEP_MS = 8500;
const R = 5;

type Station = {
  n: string;
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  sub: string;
  subAbove?: boolean;
};

const OVERVIEW_STATIONS: Station[] = [
  { n: "01", x: 12, y: 90, w: 192, h: 42, label: W.phases[0].short, sub: W.phases[0].slotTag },
  { n: "02", x: 280, y: 84, w: 198, h: 42, label: W.phases[1].short, sub: W.phases[1].slotTag },
  { n: "03", x: 552, y: 90, w: 192, h: 42, label: W.phases[2].short, sub: W.phases[2].slotTag },
  { n: "04", x: 806, y: 84, w: 192, h: 42, label: W.phases[3].short, sub: W.phases[3].slotTag },
];

const TECH_H = 36;
const TECHNICAL_STATIONS: Station[] = [
  { n: "01", x: 11, y: 116, w: 88, h: TECH_H, label: W.technical[0].short, sub: W.technical[0].slotTag },
  { n: "02", x: 124, y: 116, w: 114, h: TECH_H, label: W.technical[1].short, sub: W.technical[1].slotTag },
  { n: "03", x: 132, y: 42, w: 98, h: TECH_H, label: W.technical[2].short, sub: W.technical[2].slotTag, subAbove: true },
  { n: "04", x: 264, y: 116, w: 102, h: TECH_H, label: W.technical[3].short, sub: W.technical[3].slotTag },
  { n: "05", x: 402, y: 58, w: 198, h: TECH_H, label: W.technical[4].short, sub: W.technical[4].slotTag },
  { n: "06", x: 402, y: 174, w: 198, h: TECH_H, label: W.technical[5].short, sub: W.technical[5].slotTag },
  { n: "07", x: 636, y: 116, w: 94, h: TECH_H, label: W.technical[6].short, sub: W.technical[6].slotTag },
  { n: "08", x: 758, y: 116, w: 94, h: TECH_H, label: W.technical[7].short, sub: "better-interface" },
  { n: "09", x: 880, y: 116, w: 116, h: TECH_H, label: W.technical[8].short, sub: W.technical[8].slotTag },
];

function overviewChannels(N: Station[]) {
  const mid = (k: number) => N[k].x + N[k].w / 2;
  const right = (k: number) => N[k].x + N[k].w;
  const top = (k: number) => N[k].y - N[k].h / 2;
  const loop = (k: number, rise = 34, spread = 28) =>
    `M${mid(k) - spread} ${top(k)} C${mid(k) - spread - 6} ${top(k) - rise} ${mid(k) + spread + 6} ${top(k) - rise} ${mid(k) + spread} ${top(k)}`;
  // Curved parallel streams that bow open like twin river channels (UI // logic) then converge
  const braid = (a: number, b: number) => {
    const x0 = right(a);
    const x1 = N[b].x;
    const xm = (x0 + x1) / 2;
    const ya = N[a].y;
    const yb = N[b].y;
    const ym = (ya + yb) / 2;
    return [
      `M${x0} ${ya - 4} C${xm - 10} ${ym - 18} ${xm + 10} ${ym - 18} ${x1} ${yb - 4}`,
      `M${x0} ${ya + 4} C${xm - 10} ${ym + 18} ${xm + 10} ${ym + 18} ${x1} ${yb + 4}`,
    ];
  };
  const wave = (a: number, b: number) => {
    const x0 = right(a);
    const x1 = N[b].x;
    const xm = (x0 + x1) / 2;
    return `M${x0} ${N[a].y} C${xm} ${N[a].y - 10} ${xm} ${N[b].y + 10} ${x1} ${N[b].y}`;
  };
  return [
    loop(0, 34, 28),
    ...braid(0, 1),
    ...braid(1, 2),
    loop(2, 34, 26),
    wave(2, 3),
    loop(3, 34, 26),
  ];
}

function technicalChannels(N: Station[]) {
  const mid = (k: number) => N[k].x + N[k].w / 2;
  const right = (k: number) => N[k].x + N[k].w;
  const top = (k: number) => N[k].y - N[k].h / 2;
  const bot = (k: number) => N[k].y + N[k].h / 2;
  const o = 16;
  const loopH = 30;
  const lo = 14;
  const fork = (a: number, b: number, dy: number) => {
    const x0 = right(a);
    const x1 = N[b].x;
    const c = (x1 - x0) * 0.55;
    return `M${x0} ${N[a].y + dy} C${x0 + c} ${N[a].y + dy} ${x1 - c} ${N[b].y} ${x1} ${N[b].y}`;
  };
  const join = (a: number, b: number, dy: number) => {
    const x0 = right(a);
    const x1 = N[b].x;
    const c = (x1 - x0) * 0.55;
    return `M${x0} ${N[a].y} C${x0 + c} ${N[a].y} ${x1 - c} ${N[b].y + dy} ${x1} ${N[b].y + dy}`;
  };
  const across = (a: number, b: number) => `M${right(a)} ${N[a].y} H${N[b].x}`;
  const ring = (k: number) =>
    `M${mid(k) - lo} ${top(k)} C${mid(k) - lo} ${top(k) - loopH} ${mid(k) + lo} ${top(k) - loopH} ${mid(k) + lo} ${top(k)}`;
  return [
    across(0, 1),
    `M${mid(1) - o} ${top(1)} C${mid(1) - o} ${top(1) - 18} ${mid(2) - o} ${bot(2) + 18} ${mid(2) - o} ${bot(2)}`,
    `M${mid(2) + o} ${bot(2)} C${mid(2) + o} ${bot(2) + 18} ${mid(1) + o} ${top(1) - 18} ${mid(1) + o} ${top(1)}`,
    across(1, 3),
    fork(3, 4, -6) + " " + fork(3, 5, 6),
    join(4, 6, -6) + " " + join(5, 6, 6),
    ring(6),
    across(6, 7),
    ring(7),
    across(7, 8),
  ];
}

const OVERVIEW_PATHS = overviewChannels(OVERVIEW_STATIONS);
const TECHNICAL_PATHS = technicalChannels(TECHNICAL_STATIONS);

const OVERVIEW_TO_TECH = [0, 4, 6, 7];
const TECH_TO_OVERVIEW = [0, 0, 0, 1, 1, 1, 2, 3, 3];

const NARROW = "(max-width: 760px)";
const subscribeNarrow = (cb: () => void) => {
  const q = matchMedia(NARROW);
  q.addEventListener("change", cb);
  return () => q.removeEventListener("change", cb);
};
const getNarrow = () => matchMedia(NARROW).matches;

/** Water shape inside the active station; m = 0 settled with living swell, m = 1 traveling droplet. */
function waterPath(l: number, r: number, cy: number, h: number, amp: number, phase: number, m: number) {
  const lerp = (a: number, b: number) => a + (b - a) * m;
  const inset = (r - l) * 0.14 * m;
  const L = l + 1.5 + inset;
  const Rr = r - 1.5 - inset;
  const pillH = h * 0.46;
  const top = lerp(cy - h / 2 + h * 0.34, cy - pillH / 2);
  const bottom = lerp(cy + h / 2 - 1.5, cy + pillH / 2);
  const rad = Math.min((bottom - top) / 2, (Rr - L) / 2, 3 + (pillH / 2 - 3) * m);
  const a = amp * (1 - m);
  const steps = Math.max(8, Math.round((Rr - L) / 10));
  const pts: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const x = L + rad + ((Rr - L - 2 * rad) * i) / steps;
    pts.push(`${x.toFixed(1)} ${(top + Math.sin(i * 0.85 + phase) * a).toFixed(1)}`);
  }
  const f = (v: number) => v.toFixed(1);
  const fill =
    `M${f(L)} ${f(bottom - rad)}L${f(L)} ${f(top + rad)}A${f(rad)} ${f(rad)} 0 0 1 ${f(L + rad)} ${f(top)}` +
    `L${pts.join("L")}` +
    `A${f(rad)} ${f(rad)} 0 0 1 ${f(Rr)} ${f(top + rad)}L${f(Rr)} ${f(bottom - rad)}A${f(rad)} ${f(rad)} 0 0 1 ${f(Rr - rad)} ${f(bottom)}` +
    `L${f(L + rad)} ${f(bottom)}A${f(rad)} ${f(rad)} 0 0 1 ${f(L)} ${f(bottom - rad)}Z`;
  return { fill, surface: `M${pts.join("L")}` };
}

function ToolLink({ name }: { name: string }) {
  const href = aiLinks[name];
  if (!href) return <span className="ai-use ai-use-plain">{name}</span>;
  return (
    <a className="ai-use" href={href} target="_blank" rel="noreferrer">
      {name}
      <svg viewBox="0 0 12 12" width="11" height="11" aria-hidden>
        <path d="M3.5 8.5 8.5 3.5M4.5 3.5h4v4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

export default function WorkflowExplorer() {
  const [mode, setMode] = useState<Mode>("overview");
  const [at, setAt] = useState(0);
  const small = useSyncExternalStore(subscribeNarrow, getNarrow, () => false);

  const switchMode = (next: Mode) => {
    if (next === mode) return;
    setAt((cur) => (next === "technical" ? (OVERVIEW_TO_TECH[cur] ?? 0) : (TECH_TO_OVERVIEW[cur] ?? 0)));
    setMode(next);
  };

  const steps = mode === "overview" ? W.phases : W.technical;

  return (
    <div className="ai-wf-wrap">
      {/* .band-head matches /work and /about: uppercase band-title left, mode control right */}
      <div className="band-head ai-wf-band-head">
        <h2 id="ai-flow-h" className="band-title">
          <span className="rise">
            <span>{W.heading}</span>
          </span>
        </h2>
        <div className="ai-mode-switch" role="group" aria-label="Workflow detail level" data-mode={mode}>
          <span className="ai-mode-thumb" aria-hidden />
          <button
            type="button"
            className="ai-mode-btn"
            aria-pressed={mode === "overview"}
            data-on={mode === "overview" || undefined}
            onClick={() => switchMode("overview")}
          >
            {W.modeOverview}
          </button>
          <button
            type="button"
            className="ai-mode-btn"
            aria-pressed={mode === "technical"}
            data-on={mode === "technical" || undefined}
            onClick={() => switchMode("technical")}
          >
            {W.modeTechnical}
          </button>
        </div>
      </div>

      {/* Stacked lead lines so switching modes cross-reveals smoothly with zero vertical jump */}
      <div className="ai-wf-lead-stack">
        <p className="ai-lead ai-wf-lead" data-on={mode === "overview" || undefined} aria-hidden={mode !== "overview"}>
          <Highlight text={W.leadOverview} />
        </p>
        <p className="ai-lead ai-wf-lead" data-on={mode === "technical" || undefined} aria-hidden={mode !== "technical"}>
          <Highlight text={W.leadTechnical} />
        </p>
      </div>

      {small ? (
        <WorkflowAccordion key={mode} steps={steps} open={at} setOpen={setAt} />
      ) : (
        <WorkflowDiagram mode={mode} at={at} setAt={setAt} />
      )}
    </div>
  );
}

function WorkflowAccordion({ steps, open, setOpen }: { steps: WorkflowStep[]; open: number; setOpen: (i: number) => void }) {
  return (
    <ol className="ai-acc-list ai-mode-reveal">
      {steps.map((st, i) => {
        const on = open === i;
        return (
          <li key={st.n} className="ai-acc-item" data-on={on || undefined}>
            <h3 className="ai-acc-h">
              <button
                type="button"
                id={`ai-acc-b-${st.n}`}
                className="ai-acc-btn"
                aria-expanded={on}
                aria-controls={`ai-acc-p-${st.n}`}
                onClick={() => setOpen(on ? -1 : i)}
              >
                <span className="ai-acc-n">{st.n}</span>
                <span className="ai-acc-label">
                  <span className="ai-acc-name">{st.name}</span>
                  <span className="ai-acc-sub">{st.slotTag}</span>
                </span>
                <svg className="ai-acc-mark" viewBox="0 0 12 12" aria-hidden data-open={on || undefined}>
                  <path d="M0 6h12" />
                  <path className="ai-acc-mark-v" d="M6 0v12" />
                </svg>
              </button>
            </h3>
            <div
              id={`ai-acc-p-${st.n}`}
              className="ai-acc-collapse"
              role="region"
              aria-labelledby={`ai-acc-b-${st.n}`}
              data-open={on || undefined}
              aria-hidden={!on}
              inert={!on}
            >
              <div className="ai-acc-panel">
                <p className="ai-wf-body">
                  <Highlight text={st.body} />
                </p>
                <dl className="ai-wf-meta">
                  <div>
                    <dt className="label">{W.whyLabel}</dt>
                    <dd>
                      <Highlight text={st.why} />
                    </dd>
                  </div>
                  <div>
                    <dt className="label">{W.outputLabel}</dt>
                    <dd>
                      <Highlight text={st.output} />
                    </dd>
                  </div>
                </dl>
                {st.tools.length ? (
                  <div className="ai-step-uses" aria-label={W.toolsLabel}>
                    {st.tools.map((t) => (
                      <ToolLink key={t} name={t} />
                    ))}
                  </div>
                ) : null}
              </div>
            </div>
          </li>
        );
      })}
    </ol>
  );
}

/** One SVG topology layer (Overview or Technical) with its own living spring-driven water pool. */
function FlowSvgLayer({
  layerMode,
  active,
  stations,
  steps,
  paths,
  viewBox,
  safeAt,
  inView,
  onSelect,
  onKey,
  tabsRef,
}: {
  layerMode: Mode;
  active: boolean;
  stations: Station[];
  steps: WorkflowStep[];
  paths: string[];
  viewBox: string;
  safeAt: number;
  inView: boolean;
  onSelect: (i: number) => void;
  onKey: (e: React.KeyboardEvent, i: number) => void;
  tabsRef: React.MutableRefObject<(SVGGElement | null)[]>;
}) {
  const water = useRef<SVGPathElement>(null);
  const surface = useRef<SVGPathElement>(null);
  const activeRef = useRef(active);
  const inViewRef = useRef(inView);
  const wasActiveRef = useRef(active);

  const clampedAt = Math.min(safeAt, stations.length - 1);

  const sim = useRef({
    l: stations[clampedAt].x,
    r: stations[clampedAt].x + stations[clampedAt].w,
    y: stations[clampedAt].y,
    vl: 0,
    vr: 0,
    vy: 0,
    m: 0,
    vm: 0,
    amp: 1.35,
    phase: 0,
    raf: 0,
  });

  useEffect(() => {
    activeRef.current = active;
    inViewRef.current = inView;
    const s = sim.current;
    const target = stations[clampedAt];
    const tl = target.x;
    const tr = target.x + target.w;
    const ty = target.y;
    const h = target.h;

    const justActivated = active && !wasActiveRef.current;
    wasActiveRef.current = active;

    const draw = () => {
      const w = waterPath(s.l, s.r, s.y, h, s.amp, s.phase, Math.max(0, Math.min(1, s.m)));
      water.current?.setAttribute("d", w.fill);
      surface.current?.setAttribute("d", w.surface);
      surface.current?.setAttribute("opacity", String(Math.max(0, 1 - s.m * 2)));
    };

    if (!active) {
      cancelAnimationFrame(s.raf);
      s.raf = 0;
      return;
    }

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      cancelAnimationFrame(s.raf);
      s.raf = 0;
      Object.assign(s, { l: tl, r: tr, y: ty, vl: 0, vr: 0, vy: 0, m: 0, vm: 0, amp: 0 });
      draw();
      return;
    }

    // When this topology just became active from a mode toggle, place the pool cleanly
    // inside its mapped station with a gentle arrival ripple instead of flying from an old spot.
    if (justActivated) {
      Object.assign(s, { l: tl, r: tr, y: ty, vl: 0, vr: 0, vy: 0, m: 0, vm: 0, amp: 3.6 });
      draw();
    }

    const moving = !justActivated && Math.abs(tl - s.l) + Math.abs(ty - s.y) > 2;
    const goingRight = tl > s.l;
    const lead = { k: 240, d: 19 };
    const trail = { k: 130, d: 15 };
    const kl = goingRight ? trail : lead;
    const kr = goingRight ? lead : trail;
    let stage: "gather" | "travel" | "settle" = moving ? "gather" : "settle";
    let last = performance.now();
    let lastDraw = 0;

    const spring = (x: number, v: number, to: number, k: number, d: number, dt: number) => v + ((to - x) * k - v * d) * dt;

    const step = (now: number) => {
      s.raf = 0;
      if (!activeRef.current || !inViewRef.current || document.hidden) return;
      s.raf = requestAnimationFrame(step);

      const dt = Math.min(1 / 30, Math.max(0, (now - last) / 1000));
      last = now;

      const settledBox =
        stage === "settle" &&
        Math.abs(tl - s.l) < 0.25 &&
        Math.abs(tr - s.r) < 0.25 &&
        Math.abs(ty - s.y) < 0.25 &&
        Math.abs(s.m) < 0.01 &&
        s.amp <= 1.4;

      if (settledBox && now - lastDraw < 33) return;
      lastDraw = now;

      if (!settledBox) {
        const mTo = stage === "settle" ? 0 : 1;
        s.vm = spring(s.m, s.vm, mTo, stage === "settle" ? 160 : 270, stage === "settle" ? 12 : 21, dt);
        s.m += s.vm * dt;
        if (stage === "gather" && s.m > 0.72) stage = "travel";
        if (stage !== "gather") {
          s.vl = spring(s.l, s.vl, tl, kl.k, kl.d, dt);
          s.vr = spring(s.r, s.vr, tr, kr.k, kr.d, dt);
          s.vy = spring(s.y, s.vy, ty, 180, 17, dt);
          s.l += s.vl * dt;
          s.r += s.vr * dt;
          s.y += s.vy * dt;
        }
        if (stage === "travel" && Math.abs(tl - s.l) + Math.abs(tr - s.r) + Math.abs(ty - s.y) < 14) {
          stage = "settle";
          s.amp = 4.5;
        }
      } else {
        s.l = tl;
        s.r = tr;
        s.y = ty;
        s.m = 0;
      }

      s.amp = Math.max(1.35, s.amp * Math.max(0, 1 - dt * 1.8));
      s.phase += dt * 3.8;
      draw();
    };

    const syncLoop = () => {
      if (activeRef.current && inViewRef.current && !document.hidden) {
        if (!s.raf) {
          last = performance.now();
          s.raf = requestAnimationFrame(step);
        }
      } else if (s.raf) {
        cancelAnimationFrame(s.raf);
        s.raf = 0;
      }
    };

    document.addEventListener("visibilitychange", syncLoop);
    cancelAnimationFrame(s.raf);
    s.raf = 0;
    syncLoop();

    return () => {
      document.removeEventListener("visibilitychange", syncLoop);
      cancelAnimationFrame(s.raf);
      s.raf = 0;
    };
  }, [active, clampedAt, stations, inView]);

  const initSt = stations[clampedAt];
  const initWater = waterPath(initSt.x, initSt.x + initSt.w, initSt.y, initSt.h, 1.35, 0, 0);

  return (
    <div className="ai-flowmap-layer" data-on={active || undefined} aria-hidden={!active} inert={!active}>
      <svg
        className="ai-dg ai-dg-flow"
        viewBox={viewBox}
        role={active ? "tablist" : undefined}
        aria-label={layerMode === "overview" ? "Four workflow phases" : "Nine technical workflow steps"}
      >
        {layerMode === "overview" ? (
          <g aria-hidden className="ai-dg-topo">
            <text x="108" y="30" textAnchor="middle">
              pushback loop
            </text>
            <text x="242" y="54" textAnchor="middle">
              UI // logic
            </text>
            <text x="648" y="30" textAnchor="middle">
              retry on fail
            </text>
            <text x="902" y="24" textAnchor="middle">
              audit loop
            </text>
          </g>
        ) : null}

        <g aria-hidden>
          {paths.map((d, i) => (
            <path key={i} className="ai-water ai-flow" d={d} style={{ animationDelay: `${-(i % 5) * 0.32}s` }} />
          ))}
        </g>
        <g aria-hidden>
          {stations.map((st) => (
            <rect key={st.n} className="ai-node-paper" x={st.x} y={st.y - st.h / 2} width={st.w} height={st.h} rx={R} />
          ))}
        </g>
        <g aria-hidden className="ai-pool">
          <path ref={water} className="ai-pool-water" d={initWater.fill} />
          <path ref={surface} className="ai-pool-surface" d={initWater.surface} />
        </g>
        {stations.map((st, i) => {
          const on = active && i === clampedAt;
          return (
            <g
              key={st.n}
              ref={(el) => {
                if (active) tabsRef.current[i] = el;
              }}
              className="ai-node-tab"
              style={{ "--node-i": i } as React.CSSProperties}
              role={active ? "tab" : undefined}
              id={`ai-wf-tab-${layerMode}-${st.n}`}
              tabIndex={on ? 0 : -1}
              aria-selected={active ? on : undefined}
              aria-controls={active ? `ai-wf-panel-${layerMode}-${st.n}` : undefined}
              aria-label={`Step ${st.n}: ${steps[i].name}`}
              data-on={on || undefined}
              onClick={() => onSelect(i)}
              onKeyDown={(e) => onKey(e, i)}
            >
              <rect className="ai-node-box" x={st.x} y={st.y - st.h / 2} width={st.w} height={st.h} rx={R} />
              <circle className="ai-node-n" cx={st.x} cy={st.y - st.h / 2} r="10.5" />
              <text className="ai-node-n-t" x={st.x} y={st.y - st.h / 2 + 3.5} textAnchor="middle">
                {Number(st.n)}
              </text>
              <text className="ai-dg-name" x={st.x + st.w / 2} y={st.y + 4.5} textAnchor="middle">
                {st.label}
              </text>
              <line
                className="ai-dg-plug"
                x1={st.x + st.w / 2}
                y1={st.subAbove ? st.y - st.h / 2 : st.y + st.h / 2}
                x2={st.x + st.w / 2}
                y2={st.subAbove ? st.y - st.h / 2 - 6 : st.y + st.h / 2 + 7}
              />
              <text
                className="ai-dg-tool"
                x={st.x + st.w / 2 + (st.subAbove ? 10 : 0)}
                y={st.subAbove ? st.y - st.h / 2 - 10 : st.y + st.h / 2 + 19}
                textAnchor="middle"
              >
                {st.sub}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

function WorkflowDiagram({
  mode,
  at,
  setAt,
}: {
  mode: Mode;
  at: number;
  setAt: React.Dispatch<React.SetStateAction<number>>;
}) {
  const steps = mode === "overview" ? W.phases : W.technical;
  const safeAt = Math.min(at, steps.length - 1);

  const rootRef = useRef<HTMLDivElement>(null);
  const tabs = useRef<(SVGGElement | null)[]>([]);
  const activeBarRef = useRef<HTMLSpanElement | null>(null);

  const [inView, setInView] = useState(false);
  const [held, setHeld] = useState(false);
  const [paused, setPaused] = useState(() =>
    typeof window !== "undefined" ? window.matchMedia("(prefers-reduced-motion: reduce)").matches : false
  );
  const elapsedRef = useRef(0);

  const go = useCallback(
    (next: number, moveFocus = false) => {
      const idx = (next + steps.length) % steps.length;
      elapsedRef.current = 0;
      if (activeBarRef.current) activeBarRef.current.style.transform = "scaleX(0)";
      setAt(idx);
      if (moveFocus) tabs.current[idx]?.focus();
    },
    [setAt, steps.length]
  );

  // Track viewport visibility for both auto-advance and the living tide wave.
  useEffect(() => {
    const el = rootRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Auto-advance tour with zero React re-renders per frame (mutates active progress bar scaleX directly).
  const running = inView && !held && !paused;
  useEffect(() => {
    elapsedRef.current = 0;
    if (activeBarRef.current) activeBarRef.current.style.transform = "scaleX(0)";
  }, [safeAt, mode]);

  useEffect(() => {
    if (!running) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      raf = 0;
      if (document.hidden) return;
      elapsedRef.current += Math.min(100, Math.max(0, now - last));
      last = now;
      const p = Math.min(1, elapsedRef.current / STEP_MS);
      if (activeBarRef.current) activeBarRef.current.style.transform = `scaleX(${p})`;
      if (p >= 1) {
        elapsedRef.current = 0;
        setAt((cur) => (cur + 1) % steps.length);
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    const onVisibility = () => {
      if (document.hidden) {
        cancelAnimationFrame(raf);
        raf = 0;
      } else if (!raf) {
        last = performance.now();
        raf = requestAnimationFrame(tick);
      }
    };
    document.addEventListener("visibilitychange", onVisibility);
    raf = requestAnimationFrame(tick);
    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      cancelAnimationFrame(raf);
    };
  }, [running, setAt, steps.length]);

  const onKey = (e: React.KeyboardEvent, i: number) => {
    const keys: Record<string, number> = {
      ArrowRight: i + 1,
      ArrowDown: i + 1,
      ArrowLeft: i - 1,
      ArrowUp: i - 1,
      Home: 0,
      End: steps.length - 1,
    };
    if (e.key in keys) {
      e.preventDefault();
      go(keys[e.key], true);
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      go(i);
    }
  };

  // Both panel sets live in the same subgrid cell so height never jumps across slides OR mode swaps.
  const allSets: { setMode: Mode; list: WorkflowStep[] }[] = [
    { setMode: "overview", list: W.phases },
    { setMode: "technical", list: W.technical },
  ];

  return (
    <div
      ref={rootRef}
      className="ai-wf"
      onPointerEnter={(e) => e.pointerType === "mouse" && setHeld(true)}
      onPointerLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setHeld(false);
      }}
    >
      {/* Both SVG topologies occupy the same compact stage; stage height glides smoothly on mode toggle */}
      <div className="ai-flowmap-stage" data-mode={mode}>
        <FlowSvgLayer
          layerMode="overview"
          active={mode === "overview"}
          stations={OVERVIEW_STATIONS}
          steps={W.phases}
          paths={OVERVIEW_PATHS}
          viewBox="0 0 1000 148"
          safeAt={mode === "overview" ? safeAt : (TECH_TO_OVERVIEW[safeAt] ?? 0)}
          inView={inView}
          onSelect={(i) => go(i)}
          onKey={onKey}
          tabsRef={tabs}
        />
        <FlowSvgLayer
          layerMode="technical"
          active={mode === "technical"}
          stations={TECHNICAL_STATIONS}
          steps={W.technical}
          paths={TECHNICAL_PATHS}
          viewBox="0 0 1000 222"
          safeAt={mode === "technical" ? safeAt : (OVERVIEW_TO_TECH[safeAt] ?? 0)}
          inView={inView}
          onSelect={(i) => go(i)}
          onKey={onKey}
          tabsRef={tabs}
        />
      </div>

      {/* All panels from both modes share cell 1/1..2/3 so tallest step locks height once:
          the progress bar and Prev / Pause-Play / Next buttons stay pinned across slides & modes. */}
      <div className="ai-wf-panels">
        {allSets.map(({ setMode, list }) =>
          list.map((st, i) => {
            const isMode = setMode === mode;
            const on = isMode && i === safeAt;
            const pos: "before" | "active" | "after" = on
              ? "active"
              : isMode
                ? i < safeAt
                  ? "before"
                  : "after"
                : setMode === "overview"
                  ? "before"
                  : "after";

            return (
              <div
                key={`${setMode}-${st.n}`}
                id={`ai-wf-panel-${setMode}-${st.n}`}
                className="ai-wf-panel"
                role={isMode ? "tabpanel" : undefined}
                aria-labelledby={isMode ? `ai-wf-tab-${setMode}-${st.n}` : undefined}
                data-pos={pos}
                data-on={on || undefined}
                aria-hidden={!on}
                inert={!on}
              >
                <div className="ai-wf-head">
                  <h3 className="ai-wf-name">
                    <span className="ai-wf-num">{st.n}</span>
                    {st.name}
                  </h3>
                  {st.tools.length ? (
                    <div className="ai-step-uses" aria-label={W.toolsLabel}>
                      {st.tools.map((t) => (
                        <ToolLink key={t} name={t} />
                      ))}
                    </div>
                  ) : null}
                </div>

                <div className="ai-wf-detail">
                  <p className="ai-wf-body">
                    <Highlight text={st.body} />
                  </p>
                  <dl className="ai-wf-meta">
                    <div>
                      <dt className="label">{W.whyLabel}</dt>
                      <dd>
                        <Highlight text={st.why} />
                      </dd>
                    </div>
                    <div>
                      <dt className="label">{W.outputLabel}</dt>
                      <dd>
                        <Highlight text={st.output} />
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>
            );
          })
        )}

        {/* Pinned in the left column's bottom slot: never shifts across slides or mode switches */}
        <div className="ai-wf-tour">
          <div className="ai-wf-tracks" aria-hidden>
            {allSets.map(({ setMode, list }) => {
              const isMode = setMode === mode;
              return (
                <div
                  key={setMode}
                  className="ai-wf-track"
                  data-on={isMode || undefined}
                  style={{ gridTemplateColumns: `repeat(${list.length}, minmax(0, 1fr))` }}
                >
                  {list.map((st, i) => {
                    const isActiveSeg = isMode && i === safeAt;
                    const isDone = isMode && i < safeAt;
                    return (
                      <span key={st.n} className="ai-wf-seg" data-active={isActiveSeg || undefined} data-done={isDone || undefined}>
                        <span
                          ref={isActiveSeg ? activeBarRef : undefined}
                          style={{ transform: isDone ? "scaleX(1)" : "scaleX(0)" }}
                        />
                      </span>
                    );
                  })}
                </div>
              );
            })}
          </div>
          <div className="ai-wf-nav">
            <button type="button" onClick={() => go(safeAt - 1)} aria-label={W.prev}>
              <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden>
                <path d="M10 3.5 5.5 8 10 12.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <button
              type="button"
              className="ai-wf-play"
              onClick={() => setPaused((p) => !p)}
              aria-pressed={paused}
              aria-label={paused ? "Resume tour" : "Pause tour"}
              data-paused={paused || undefined}
            >
              <span className="ai-wf-play-glyphs" aria-hidden>
                <svg className="ai-glyph-play" viewBox="0 0 16 16" width="14" height="14">
                  <path d="M5 3.2 12.5 8 5 12.8Z" fill="currentColor" />
                </svg>
                <svg className="ai-glyph-pause" viewBox="0 0 16 16" width="14" height="14">
                  <rect x="4" y="3.2" width="2.8" height="9.6" rx="0.8" fill="currentColor" />
                  <rect x="9.2" y="3.2" width="2.8" height="9.6" rx="0.8" fill="currentColor" />
                </svg>
              </span>
            </button>
            <button type="button" onClick={() => go(safeAt + 1)} aria-label={W.next}>
              <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden>
                <path d="M6 3.5 10.5 8 6 12.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <span key={`${mode}-${steps[safeAt].n}`} className="ai-wf-count" aria-live="polite">
              {steps[safeAt].n} / 0{steps.length}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
