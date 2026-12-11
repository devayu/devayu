"use client";

import { aiLinks, aiPage } from "@/content/ai";
import { sessions } from "@/content/ai-sessions";
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import LiquidSwap from "./LiquidSwap";
import Terminal from "./Terminal";

// The workflow as one piece: the drawing is how you move through it. Every box in the flow is a
// step (a tab: click it, or Tab to it and use the arrow keys), and the selected step's details sit
// right under the drawing.
//
// The selected box holds water: a level with a moving surface. Choosing another step makes the
// water flow there on springs: the leading edge pulls ahead, the trailing edge catches up, it
// overshoots a little and settles with a slosh, as water does when it's poured from one vessel
// into the next.
//
// The tour runs on its own (a step every few seconds, a progress track under the details), starts
// when it comes into view, pauses while the pointer or focus is inside it, and has a pause button.
// Reduced motion: no tour, and the water simply stands in the chosen box.

const W = aiPage.workflow;
const R = 4;
const STEP_MS = 9000;

type Station = {
  n: string;
  x: number;
  y: number;
  w: number;
  label: string;
  sub: string;
  subAbove?: boolean;
};

// where each step sits in the flow (viewBox -4 0 1004 250); y is the box's middle, boxes are 36 tall
const WIDE: Station[] = [
  { n: "01", x: 8, y: 132, w: 92, label: "Brief", sub: "grill-me" },
  { n: "02", x: 126, y: 132, w: 116, label: "Architecture", sub: "just me" },
  {
    n: "03",
    x: 134,
    y: 50,
    w: 100,
    label: "AI argues",
    sub: "Claude Code",
    subAbove: true,
  },
  { n: "04", x: 268, y: 132, w: 100, label: "Break down", sub: "Orchestrator" },
  {
    n: "05",
    x: 404,
    y: 70,
    w: 196,
    label: "Design",
    sub: "research + impeccable",
  },
  {
    n: "06",
    x: 404,
    y: 194,
    w: 196,
    label: "Core logic ×n",
    sub: "agents in parallel",
  },
  { n: "07", x: 640, y: 132, w: 96, label: "Verify", sub: "pstack" },
  { n: "08", x: 764, y: 132, w: 96, label: "Audit", sub: "impeccable" },
  { n: "09", x: 888, y: 132, w: 104, label: "Ship", sub: "next task" },
];
const H = 36;

// phones and tablets (the single-column layout starts at 900px, ai.css) get the steps as an
// accordion instead of the map: nothing of the map, the water or the tour is mounted there
const NARROW = "(max-width: 900px)";
const onNarrow = (cb: () => void) => {
  const q = matchMedia(NARROW);
  q.addEventListener("change", cb);
  return () => q.removeEventListener("change", cb);
};
const narrowNow = () => matchMedia(NARROW).matches;

/** the water between the steps, worked out from where the boxes are */
function channels(N: Station[]) {
  const mid = (k: number) => N[k].x + N[k].w / 2;
  const right = (k: number) => N[k].x + N[k].w;
  const top = (k: number) => N[k].y - H / 2;
  const bot = (k: number) => N[k].y + H / 2;
  const o = 16; // the two channels between 2 and 3 sit this far from the middle
  const loop = 30; // how high the verify and audit loops rise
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
    `M${mid(k) - lo} ${top(k)} C${mid(k) - lo} ${top(k) - loop} ${mid(k) + lo} ${top(k) - loop} ${mid(k) + lo} ${top(k)}`;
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

function Use({ u }: { u: string }) {
  if (u === "me") return <span className="ai-use ai-use-me">just me</span>;
  const href = aiLinks[u];
  if (!href) return <span className="ai-use ai-use-plain">{u}</span>;
  return (
    <a className="ai-use" href={href} target="_blank" rel="noreferrer">
      {u}
      <svg viewBox="0 0 12 12" width="10" height="10" aria-hidden>
        <path
          d="M3.5 8.5 8.5 3.5M4.5 3.5h4v4"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.3"
        />
      </svg>
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

/** The water's shape. m = 0: it fills the box from a wavy surface down (about two-thirds full);
 *  m = 1: it has gathered into a rounded pill, smaller and centred, its surface flat, ready to
 *  travel. Everything between is the morph. Returns the fill and the surface line. */
function waterShape(
  l: number,
  r: number,
  cy: number,
  amp: number,
  phase: number,
  m: number,
) {
  const lerp = (a: number, b: number) => a + (b - a) * m;
  const inset = (r - l) * 0.14 * m;
  const L = l + 1 + inset;
  const Rr = r - 1 - inset;
  const pillH = H * 0.46;
  const top = lerp(cy - H / 2 + 1 + H * 0.3, cy - pillH / 2);
  const bottom = lerp(cy + H / 2 - 1, cy + pillH / 2);
  const rad = Math.min(
    (bottom - top) / 2,
    (Rr - L) / 2,
    2 + (pillH / 2 - 2) * m,
  );
  const a = amp * (1 - m);
  const n = Math.max(6, Math.round((Rr - L) / 10));
  const pts: string[] = [];
  for (let i = 0; i <= n; i++) {
    const x = L + rad + ((Rr - L - 2 * rad) * i) / n;
    pts.push(
      `${x.toFixed(1)} ${(top + Math.sin(i * 0.9 + phase) * a).toFixed(1)}`,
    );
  }
  const f = (v: number) => v.toFixed(1);
  const fill =
    `M${f(L)} ${f(bottom - rad)}L${f(L)} ${f(top + rad)}A${f(rad)} ${f(rad)} 0 0 1 ${f(L + rad)} ${f(top)}` +
    `L${pts.join("L")}` +
    `A${f(rad)} ${f(rad)} 0 0 1 ${f(Rr)} ${f(top + rad)}L${f(Rr)} ${f(bottom - rad)}A${f(rad)} ${f(rad)} 0 0 1 ${f(Rr - rad)} ${f(bottom)}` +
    `L${f(L + rad)} ${f(bottom)}A${f(rad)} ${f(rad)} 0 0 1 ${f(L)} ${f(bottom - rad)}Z`;
  return { fill, surface: `M${pts.join("L")}` };
}

// The section: its lead, then the map (wide) or the accordion (phones and tablets). Before the
// client knows its width (no JS, or before hydration) it is the map; on a phone ai.css shows that
// map as a sideways strip until the accordion takes over.
export default function WorkflowExplorer() {
  const small = useSyncExternalStore(onNarrow, narrowNow, () => false);
  return (
    <>
      <p className="ai-lead">{small ? W.leadSmall : W.lead}</p>
      {small ? <WorkflowSteps /> : <WorkflowMap />}
    </>
  );
}

// ——— phones and tablets: the nine steps as an accordion ———
// All shut to begin with; one row open at a time. A row's header opens and closes it; an open step
// shows its words, why and the tools it uses. The sessions stay on wide screens.
function WorkflowSteps() {
  const [open, setOpen] = useState<number | null>(null);
  const heads = useRef<(HTMLButtonElement | null)[]>([]);

  const toggle = (i: number) => {
    const opening = open !== i;
    setOpen(opening ? i : null);
    if (!opening) return;
    // the row above may have folded away: keep the opened row's header in view
    requestAnimationFrame(() => {
      const b = heads.current[i];
      if (b && b.getBoundingClientRect().top < 0)
        b.scrollIntoView({ block: "start" });
    });
  };

  return (
    <div className="ai-wf ai-acc">
      <ol className="ai-acc-list">
        {W.steps.map((st, i) => {
          const on = open === i;
          const sub = WIDE[i].sub;
          return (
            <li key={st.n} className="ai-acc-item" data-on={on || undefined}>
              <h3 className="ai-acc-h">
                <button
                  type="button"
                  ref={(el) => {
                    heads.current[i] = el;
                  }}
                  id={`ai-acc-b-${st.n}`}
                  className="ai-acc-btn"
                  aria-expanded={on}
                  aria-controls={`ai-acc-p-${st.n}`}
                  onClick={() => toggle(i)}
                >
                  <span className="ai-acc-n label">{st.n}</span>
                  <span className="ai-acc-label">
                    <span className="ai-acc-name">{st.name}</span>
                    {sub ? <span className="ai-acc-sub">{sub}</span> : null}
                  </span>
                  <svg
                    className="ai-acc-mark"
                    viewBox="0 0 12 12"
                    aria-hidden
                    data-open={on || undefined}
                  >
                    <path d="M0 6.5h12" />
                    <path className="ai-acc-mark-v" d="M6.5 0v12" />
                  </svg>
                </button>
              </h3>
              <div
                id={`ai-acc-p-${st.n}`}
                className="ai-acc-panel"
                role="region"
                aria-labelledby={`ai-acc-b-${st.n}`}
                hidden={!on}
              >
                <p className="ai-wf-body">{st.body}</p>
                <p className="ai-acc-why">
                  <span className="label">{W.whyLabel}</span>
                  {st.why}
                </p>
                <p className="ai-step-uses">
                  {st.uses.map((u) => (
                    <Use key={u} u={u} />
                  ))}
                </p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

// ——— wide screens: the map, the water and the tour ———
function WorkflowMap() {
  const [at, setAt] = useState(0);
  const NODES = WIDE;
  const [held, setHeld] = useState(false); // pointer or focus inside: the tour waits
  const [progress, setProgress] = useState(0);
  const tabs = useRef<(SVGGElement | null)[]>([]);
  const root = useRef<HTMLDivElement>(null);
  const water = useRef<SVGPathElement>(null);
  const surface = useRef<SVGPathElement>(null);
  const still = useRef(false);
  // a session opened under the tour; it closes when the chosen step has none
  // the session over the words: "closed", the water "pouring" in, "open", the water "draining" out
  const [phase, setPhase] = useState<
    "closed" | "pouring" | "open" | "draining"
  >("closed");
  const [surfaced, setSurfaced] = useState(true); // the site's water carries it (if it can't draw, the CSS rise does)
  const run = phase === "pouring" || phase === "open";
  // a close asked for, and the timer that lets the CSS drain play when no water draws it
  const draining = useRef(false);
  const drainT = useRef(0);
  useEffect(() => () => clearTimeout(drainT.current), []);
  const openRun = useCallback(() => {
    draining.current = false;
    setPhase("pouring");
  }, []);
  const closeRun = useCallback(() => {
    draining.current = true;
    setPhase("draining");
    requestAnimationFrame(() =>
      root.current
        ?.querySelector<HTMLButtonElement>(".ai-wf-panel[data-on] .ai-step-run")
        ?.focus({ preventScroll: true }),
    );
  }, []);
  const swapDone = useCallback((liquid: boolean) => {
    setSurfaced(liquid);
    // no water drew the drain: keep the session up while its clip shrinks back into the button
    // (ai.css, 520ms), then let it go. Reduced motion has no transition, so it goes at once
    if (!liquid && draining.current && !still.current) {
      draining.current = false;
      clearTimeout(drainT.current);
      drainT.current = window.setTimeout(
        () => setPhase((p) => (p === "draining" ? "closed" : p)),
        540,
      );
      return;
    }
    draining.current = false;
    setPhase((p) =>
      p === "pouring" ? "open" : p === "draining" ? "closed" : p,
    );
  }, []);
  const rightBox = useRef<HTMLDivElement | null>(null);
  const runButton = useCallback(
    () =>
      root.current?.querySelector<HTMLElement>(
        ".ai-wf-panel[data-on] .ai-step-run",
      ) ?? null,
    [],
  );

  // where the session shuts to: the open step's "See it run" box, as clip insets on its right column
  // (ai.css --ai-run-*), so Close drains it back into the button it rose from. Kept true through
  // resizes and step changes; without a button the CSS falls back to its own pill
  useLayoutEffect(() => {
    const box = rightBox.current;
    if (!box || narrowNow()) return;
    const props = ["--ai-run-t", "--ai-run-r", "--ai-run-b", "--ai-run-l", "--ai-run-rad"];
    const btn = box.querySelector<HTMLElement>(".ai-step-run");
    const set = () => {
      const r = box.getBoundingClientRect();
      const b = btn?.getBoundingClientRect();
      if (!btn || !b || !r.width || !b.width) {
        props.forEach((p) => box.style.removeProperty(p));
        return;
      }
      const px = (v: number) => `${Math.max(0, Math.round(v * 10) / 10)}px`;
      box.style.setProperty("--ai-run-t", px(b.top - r.top));
      box.style.setProperty("--ai-run-r", px(r.right - b.right));
      box.style.setProperty("--ai-run-b", px(r.bottom - b.bottom));
      box.style.setProperty("--ai-run-l", px(b.left - r.left));
      box.style.setProperty(
        "--ai-run-rad",
        getComputedStyle(btn).borderTopLeftRadius || "0px",
      );
    };
    set();
    let live = true;
    document.fonts?.ready.then(() => live && set());
    const ro = new ResizeObserver(set);
    ro.observe(box);
    if (btn) ro.observe(btn);
    return () => {
      live = false;
      ro.disconnect();
    };
  }, [at, run]);

  const go = useCallback((i: number, focus = false) => {
    const k = (i + W.steps.length) % W.steps.length;
    setAt(k);
    const st = W.steps[k];
    if (!("session" in st && st.session)) setPhase("closed");
    setProgress(0);
    if (focus) tabs.current[k]?.focus();
  }, []);

  // the tour starts when it comes into view; under reduced motion it waits for the play button
  const [inView, setInView] = useState(false);
  const [paused, setPaused] = useState(false); // the visitor pressed pause (or motion is unwelcome)
  useEffect(() => {
    still.current = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (still.current) setPaused(true);
    const el = root.current;
    // hydrating on a narrow screen: this map is about to give way to the accordion, so no tour
    if (!el || narrowNow()) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), {
      threshold: 0.35,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const running = inView && !held && !paused && !run;

  // the clock: fill the current segment, then move on
  const done = useRef(0);
  useEffect(() => {
    done.current = 0;
  }, [at]);
  useEffect(() => {
    if (!running) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      done.current += (now - last) / STEP_MS;
      last = now;
      if (done.current >= 1) {
        done.current = 0;
        setAt((a) => (a + 1) % W.steps.length);
        setProgress(0);
      } else setProgress(done.current);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [running]);

  // the water: it gathers into a pill, flows to the chosen box on springs, then settles into its shape
  const sim = useRef({
    l: NODES[0].x,
    r: NODES[0].x + NODES[0].w,
    y: NODES[0].y,
    vl: 0,
    vr: 0,
    vy: 0,
    m: 0,
    vm: 0,
    amp: 0,
    phase: 0,
    raf: 0,
  });
  useEffect(() => {
    // hydrating on a narrow screen: the accordion replaces this map next render, so no water loop
    if (narrowNow()) return;
    const s = sim.current;
    const t = NODES[at];
    const tl = t.x;
    const tr = t.x + t.w;
    const ty = t.y;
    const draw = () => {
      const w = waterShape(
        s.l,
        s.r,
        s.y,
        s.amp,
        s.phase,
        Math.max(0, Math.min(1, s.m)),
      );
      water.current?.setAttribute("d", w.fill);
      surface.current?.setAttribute("d", w.surface);
      surface.current?.setAttribute(
        "opacity",
        String(Math.max(0, 1 - s.m * 2)),
      );
    };
    // reduced motion: snap and stop
    if (still.current) {
      cancelAnimationFrame(s.raf);
      Object.assign(s, {
        l: tl,
        r: tr,
        y: ty,
        vl: 0,
        vr: 0,
        vy: 0,
        m: 0,
        vm: 0,
        amp: 0,
      });
      draw();
      return;
    }
    const moving = Math.abs(tl - s.l) + Math.abs(ty - s.y) > 2;
    // moving right, the right edge leads; moving left, the left edge leads
    const right = tl > s.l;
    const lead = { k: 230, d: 18 };
    const trail = { k: 120, d: 14 };
    const kl = right ? trail : lead;
    const kr = right ? lead : trail;
    let stage: "gather" | "travel" | "settle" = moving ? "gather" : "settle";
    let last = performance.now();
    cancelAnimationFrame(s.raf);
    const spring = (
      x: number,
      v: number,
      to: number,
      k: number,
      d: number,
      dt: number,
    ) => v + ((to - x) * k - v * d) * dt;
    const step = (now: number) => {
      const dt = Math.min(1 / 30, (now - last) / 1000);
      last = now;
      // the shape: 1 while gathered and travelling, back to 0 to settle (a little overshoot: the slosh)
      const mTo = stage === "settle" ? 0 : 1;
      s.vm = spring(
        s.m,
        s.vm,
        mTo,
        stage === "settle" ? 150 : 260,
        stage === "settle" ? 11 : 20,
        dt,
      );
      s.m += s.vm * dt;
      if (stage === "gather" && s.m > 0.75) stage = "travel";
      if (stage !== "gather") {
        s.vl = spring(s.l, s.vl, tl, kl.k, kl.d, dt);
        s.vr = spring(s.r, s.vr, tr, kr.k, kr.d, dt);
        s.vy = spring(s.y, s.vy, ty, 170, 16, dt);
        s.l += s.vl * dt;
        s.r += s.vr * dt;
        s.y += s.vy * dt;
      }
      if (
        stage === "travel" &&
        Math.abs(tl - s.l) + Math.abs(tr - s.r) + Math.abs(ty - s.y) < 14
      ) {
        stage = "settle";
        s.amp = 5; // landing makes a wave
      }
      // the surface keeps a gentle swell, and a landing wave that dies down
      s.amp = Math.max(0.9, s.amp * (1 - dt * 1.4));
      s.phase += dt * 4;
      draw();
      s.raf = requestAnimationFrame(step);
    };
    s.raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(s.raf);
  }, [at, NODES]);

  const onKey = (e: React.KeyboardEvent, i: number) => {
    const keys: Record<string, number> = {
      ArrowRight: i + 1,
      ArrowDown: i + 1,
      ArrowLeft: i - 1,
      ArrowUp: i - 1,
      Home: 0,
      End: W.steps.length - 1,
    };
    if (e.key in keys) {
      e.preventDefault();
      go(keys[e.key], true);
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      go(i);
    }
  };

  return (
    <div
      ref={root}
      className="ai-wf"
      onPointerEnter={(e) => e.pointerType === "mouse" && setHeld(true)}
      onPointerLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null))
          setHeld(false);
      }}
    >
      {/* before the client knows it is narrow (no JS, or before hydration) a phone gets this map
          as a sideways strip (ai.css), not squeezed; then the accordion replaces it */}
      <div className="ai-flowmap">
        <svg
          className="ai-dg ai-dg-flow"
          viewBox="-4 0 1004 250"
          role="tablist"
          aria-label="The nine steps"
        >
          {/* the water between the steps */}
          <g aria-hidden>
            {channels(NODES).map((d, i) => (
              <path key={i} className="ai-water ai-flow" d={d} />
            ))}
          </g>
          {/* the boxes' paper, then the water, then the boxes' outlines and words over it */}
          <g aria-hidden>
            {NODES.map((nd) => (
              <rect
                key={nd.n}
                className="ai-node-paper"
                x={nd.x}
                y={nd.y - H / 2}
                width={nd.w}
                height={H}
                rx={R}
              />
            ))}
          </g>
          <g aria-hidden className="ai-pool">
            <path
              ref={water}
              className="ai-pool-water"
              d={
                waterShape(
                  NODES[0].x,
                  NODES[0].x + NODES[0].w,
                  NODES[0].y,
                  0,
                  0,
                  0,
                ).fill
              }
            />
            <path ref={surface} className="ai-pool-surface" />
          </g>
          {NODES.map((nd, i) => {
            const on = i === at;
            return (
              <g
                key={nd.n}
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                className="ai-node-tab"
                role="tab"
                tabIndex={on ? 0 : -1}
                aria-selected={on}
                aria-controls={`ai-wf-${nd.n}`}
                aria-label={`Step ${nd.n}: ${W.steps[i].name}`}
                data-on={on || undefined}
                onClick={() => go(i)}
                onKeyDown={(e) => onKey(e, i)}
              >
                <rect
                  className="ai-node-box"
                  x={nd.x}
                  y={nd.y - H / 2}
                  width={nd.w}
                  height={H}
                  rx={R}
                />
                <circle
                  className="ai-node-n"
                  cx={nd.x}
                  cy={nd.y - H / 2}
                  r="10"
                />
                <text
                  className="ai-node-n-t"
                  x={nd.x}
                  y={nd.y - H / 2 + 3.5}
                  textAnchor="middle"
                >
                  {Number(nd.n)}
                </text>
                <text
                  className="ai-dg-name"
                  x={nd.x + nd.w / 2}
                  y={nd.y + 4.5}
                  textAnchor="middle"
                >
                  {nd.label}
                </text>
                <text
                  className="ai-dg-tool"
                  x={nd.x + nd.w / 2 + (nd.subAbove ? 12 : 0)}
                  y={nd.subAbove ? nd.y - 26 : nd.y + 34}
                  textAnchor="middle"
                >
                  {nd.sub}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* every step's details, stacked in one place: only the chosen one shows, so the height never
          jumps; the tour sits in the left column at the foot, under the step's name, and never moves */}
      <div className="ai-wf-panels">
        {W.steps.map((st, i) => {
          const s = "session" in st && st.session ? sessions[st.session] : null;
          const on = i === at;
          return (
            <div
              key={st.n}
              id={`ai-wf-${st.n}`}
              className="ai-wf-panel"
              role="tabpanel"
              aria-label={`Step ${st.n}: ${st.name}`}
              data-on={on || undefined}
              aria-hidden={!on}
              inert={!on}
            >
              <div className="ai-wf-head">
                <p className="ai-wf-n">
                  {st.n} <span>/ 09</span>
                </p>
                <h3 className="ai-wf-name">{st.name}</h3>
                <p className="ai-step-uses">
                  {st.uses.map((u) => (
                    <Use key={u} u={u} />
                  ))}
                </p>
              </div>
              {/* the right column: the step's words, and over them (after "See it run") its real session,
                  rising out of the button like water to fill the same box, and draining back on Close */}
              <div
                className="ai-wf-right"
                ref={(el) => {
                  if (on) rightBox.current = el;
                }}
              >
                <div className="ai-wf-text">
                  <p className="ai-wf-body">{st.body}</p>
                  <p className="ai-wf-why">
                    <b>{W.why}:</b> {st.why}
                  </p>
                  {s ? (
                    <button
                      type="button"
                      className="ai-step-run"
                      aria-expanded={on && run}
                      aria-controls="ai-wf-run"
                      onClick={() => (run ? closeRun() : openRun())}
                    >
                      <svg
                        className="ai-toggle"
                        viewBox="0 0 16 16"
                        aria-hidden
                        data-open={(on && run) || undefined}
                      >
                        <path d="M2 8h12" />
                        <path className="ai-toggle-v" d="M8 2v12" />
                      </svg>
                      {W.see}
                      <span className="ai-step-more-t">
                        : {s.title.replace(/^claude · /, "")}
                      </span>
                    </button>
                  ) : null}
                </div>
                {on ? (
                  <LiquidSwap
                    mode={
                      phase === "pouring" || phase === "open"
                        ? "pour"
                        : phase === "draining"
                          ? "drain"
                          : null
                    }
                    box={rightBox}
                    from={runButton}
                    onDone={swapDone}
                  />
                ) : null}
                {s && on && phase !== "closed" ? (
                  <div
                    className="ai-wf-term"
                    id="ai-wf-run"
                    data-open={phase === "open" || undefined}
                    data-surface={surfaced || undefined}
                  >
                    <Terminal
                      key={s.id}
                      session={s}
                      focusClose
                      onClose={closeRun}
                    />
                  </div>
                ) : null}
              </div>
            </div>
          );
        })}
        {/* the tour: where it is, how far through this step, and its controls */}
        <div className="ai-wf-tour">
          <div className="ai-wf-track" aria-hidden>
            {NODES.map((nd, i) => (
              <span
                key={nd.n}
                className="ai-wf-seg"
                data-done={i < at || undefined}
              >
                <span
                  style={{
                    transform: `scaleX(${i < at ? 1 : i === at ? progress : 0})`,
                  }}
                />
              </span>
            ))}
          </div>
          <div className="ai-wf-nav">
            <button
              type="button"
              onClick={() => go(at - 1)}
              aria-label={W.prev}
            >
              <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden>
                <path
                  d="M10 3 5 8l5 5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                />
              </svg>
            </button>
            <button
              type="button"
              className="ai-wf-play"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? W.play : W.pause}
              aria-pressed={paused}
            >
              {paused ? (
                <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden>
                  <path d="M5 3.5v9l7-4.5z" fill="currentColor" />
                </svg>
              ) : (
                <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden>
                  <path
                    d="M5 3.5v9M11 3.5v9"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                </svg>
              )}
            </button>
            <button
              type="button"
              onClick={() => go(at + 1)}
              aria-label={W.next}
            >
              <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden>
                <path
                  d="m6 3 5 5-5 5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
