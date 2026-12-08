"use client";

import { aiLinks, aiPage } from "@/content/ai";
import { sessions } from "@/content/ai-sessions";
import { useCallback, useEffect, useRef, useState } from "react";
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

// where each step sits in the flow (viewBox 0 0 1000 250); y is the box's middle, boxes are 36 tall
const NODES: Station[] = [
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

export default function WorkflowExplorer() {
  const [at, setAt] = useState(0);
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
  const openRun = useCallback(() => setPhase("pouring"), []);
  const closeRun = useCallback(() => {
    setPhase("draining");
    requestAnimationFrame(() =>
      root.current
        ?.querySelector<HTMLButtonElement>(".ai-wf-panel[data-on] .ai-step-run")
        ?.focus({ preventScroll: true }),
    );
  }, []);
  const swapDone = useCallback((liquid: boolean) => {
    setSurfaced(liquid);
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

  const go = useCallback((i: number, focus = false) => {
    const k = (i + NODES.length) % NODES.length;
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
    if (!el) return;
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
        setAt((a) => (a + 1) % NODES.length);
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
    if (still.current) {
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
  }, [at]);

  const onKey = (e: React.KeyboardEvent, i: number) => {
    const keys: Record<string, number> = {
      ArrowRight: i + 1,
      ArrowDown: i + 1,
      ArrowLeft: i - 1,
      ArrowUp: i - 1,
      Home: 0,
      End: NODES.length - 1,
    };
    if (e.key in keys) {
      e.preventDefault();
      go(keys[e.key], true);
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      go(i);
    }
  };
  const box = (k: number) => NODES[k];
  const mid = (k: number) => box(k).x + box(k).w / 2;
  const right = (k: number) => box(k).x + box(k).w;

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
      <div className="ai-flowmap">
        <svg
          className="ai-dg ai-dg-flow"
          viewBox="0 0 1000 250"
          role="tablist"
          aria-label="The nine steps"
        >
          {/* the water between the steps */}
          <g aria-hidden>
            <path
              className="ai-water ai-flow"
              d={`M${right(0)} 132 H${box(1).x}`}
            />
            <path
              className="ai-water ai-flow"
              d={`M${mid(1) - 16} 114 C${mid(1) - 16} 92 ${mid(2) - 16} 86 ${mid(2) - 16} 68`}
            />
            <path
              className="ai-water ai-flow"
              d={`M${mid(2) + 16} 68 C${mid(2) + 16} 86 ${mid(1) + 16} 92 ${mid(1) + 16} 114`}
            />
            <path
              className="ai-water ai-flow"
              d={`M${right(1)} 132 H${box(3).x}`}
            />
            <path
              className="ai-water ai-flow"
              d={`M${right(3)} 126 C390 126 380 70 ${box(4).x} 70 M${right(3)} 138 C390 138 380 194 ${box(5).x} 194`}
            />
            <path
              className="ai-water ai-flow"
              d={`M${right(4)} 70 C626 70 620 126 ${box(6).x} 126 M${right(5)} 194 C626 194 620 138 ${box(6).x} 138`}
            />
            <path
              className="ai-water ai-flow"
              d={`M${mid(6) - 14} 114 C${mid(6) - 14} 84 ${mid(6) + 14} 84 ${mid(6) + 14} 114`}
            />
            <path
              className="ai-water ai-flow"
              d={`M${right(6)} 132 H${box(7).x}`}
            />
            <path
              className="ai-water ai-flow"
              d={`M${mid(7) - 14} 114 C${mid(7) - 14} 84 ${mid(7) + 14} 84 ${mid(7) + 14} 114`}
            />
            <path
              className="ai-water ai-flow"
              d={`M${right(7)} 132 H${box(8).x}`}
            />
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
