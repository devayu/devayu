"use client";

import { useEffect, useRef, useState } from "react";
import { useWords } from "./words";
import { FLOORS, TWIST, parts } from "./content";
import Drawing from "./Drawing";
import { MAST, roofOf, type Part } from "./tower";

// The star: the Slow Turn as a 3D wireframe on drafting paper. Drag to walk round it, or pick a
// view; stack it taller or shorter; turn it more or less; cut it open at any floor to see inside.
// Its height, widths and level marks redraw as you go. Point at a label in the list and its part
// lights up in the drawing.

/** Ease from one view to another over 420ms (cubic ease-out); returns a cancel function. */
function tween(from: [number, number], to: [number, number], onStep: (y: number, p: number) => void) {
  let id = 0;
  const t0 = performance.now();
  const step = (t: number) => {
    const k = Math.min(1, (t - t0) / 420);
    const e = 1 - Math.pow(1 - k, 3);
    onStep(from[0] + (to[0] - from[0]) * e, from[1] + (to[1] - from[1]) * e);
    if (k < 1) id = requestAnimationFrame(step);
  };
  id = requestAnimationFrame(step);
  return () => cancelAnimationFrame(id);
}

const VIEWS = { "3D": [-35, 18], front: [0, 0], side: [-90, 0], "from above": [0, 89] } as const;
type View = keyof typeof VIEWS;

export default function Tower3D() {
  const { w, big } = useWords();
  const [floors, setFloors] = useState(FLOORS);
  const [twist, setTwist] = useState(TWIST);
  const [cut, setCut] = useState(FLOORS);
  const [yaw, setYaw] = useState(-35);
  const [pitch, setPitch] = useState(18);
  const [view, setView] = useState<View | null>("3D");
  const [hi, setHi] = useState<Part | null>(null);
  const [blue, setBlue] = useState(false);
  const drag = useRef<{ x: number; y: number; yaw: number; pitch: number } | null>(null);
  const stop = useRef<() => void>(() => {});

  const go = (v: View) => {
    setView(v);
    stop.current();
    const [ty, tp] = VIEWS[v];
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setYaw(ty);
      setPitch(tp);
      return;
    }
    stop.current = tween([yaw, pitch], [ty, tp], (y, p) => {
      setYaw(y);
      setPitch(p);
    });
  };
  useEffect(() => () => stop.current(), []);

  const roof = roofOf(floors);
  const cutAt = Math.min(cut, floors);

  return (
    <section id="building" className="st-hero" aria-labelledby="st-a01-h">
      <div className="st-head">
        <p className="st-sheetno">sheet A-01 · {w("the building", "the building")}</p>
        <h2 id="st-a01-h" className="st-h2">
          {w("walk round it, stack it, cut it open", "the tower in 3D")}
        </h2>
        <p className="st-intro">{w("Drag the drawing to walk round. Change how many floors and how far it turns, and every measurement redraws.", "Drag to orbit. Adjust storeys and twist; every dimension recalculates.")}</p>
      </div>
      <div className="st-sheet">
        <div
          className="st-board"
          data-blue={blue || undefined}
          onPointerDown={(e) => {
            if ((e.target as Element).closest("button")) return;
            drag.current = { x: e.clientX, y: e.clientY, yaw, pitch };
            (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
          }}
          onPointerMove={(e) => {
            const d = drag.current;
            if (!d) return;
            setView(null);
            setYaw(d.yaw + (e.clientX - d.x) * 0.5);
            setPitch(Math.max(0, Math.min(89, d.pitch + (e.clientY - d.y) * 0.3)));
          }}
          onPointerUp={() => (drag.current = null)}
          onPointerCancel={() => (drag.current = null)}
        >
          <Drawing floors={floors} twist={twist} cut={cutAt} yaw={yaw} pitch={pitch} hi={hi} big={big} title={`The Slow Turn, ${floors} floors, ${roof.toFixed(1)} metres to the roof, turning ${twist} degrees`} />
          <p className="st-board-note">drag to walk round · scale 1:1000</p>
          <dl className="st-titleblock">
            <div>
              <dt>drawing</dt>
              <dd>the Slow Turn, whole building</dd>
            </div>
            <div>
              <dt>scale</dt>
              <dd>1 : 1000</dd>
            </div>
            <div>
              <dt>sheet</dt>
              <dd>A-01 of 5</dd>
            </div>
            <div>
              <dt>units</dt>
              <dd>metres</dd>
            </div>
          </dl>
        </div>

        <div className="st-ctl">
          <div className="st-views" role="group" aria-label="Views">
            {(Object.keys(VIEWS) as View[]).map((v) => (
              <button key={v} type="button" className="st-btn" aria-pressed={view === v} onClick={() => go(v)}>
                {v}
              </button>
            ))}
          </div>
          <label className="st-range">
            <span>how many floors</span>
            <input type="range" min={20} max={60} value={floors} onChange={(e) => { const n = +e.target.value; setFloors(n); setCut((c) => (c >= floors ? n : Math.min(c, n))); }} />
          </label>
          <label className="st-range">
            <span>how far it turns, bottom to top</span>
            <input type="range" min={0} max={90} value={twist} onChange={(e) => setTwist(+e.target.value)} />
          </label>
          <label className="st-range">
            <span>cut it open above floor {cutAt === floors ? "(not cut)" : cutAt}</span>
            <input type="range" min={0} max={floors} value={cutAt} onChange={(e) => setCut(+e.target.value)} />
          </label>
          <dl className="st-read" aria-live="polite">
            <dt>floors</dt>
            <dd>{floors} above the 3 shop floors</dd>
            <dt>to the roof</dt>
            <dd>{roof.toFixed(1)} m</dd>
            <dt>with the pointy top</dt>
            <dd>{(roof + MAST).toFixed(1)} m</dd>
            <dt>each floor</dt>
            <dd>36 × 36 m, 4.2 m high</dd>
            <dt>turns</dt>
            <dd>
              {twist}° in all, {(twist / floors).toFixed(2)}° a floor
            </dd>
          </dl>
          <ul className="st-parts" aria-label="Parts, in small words">
            {parts.map((p) => (
              <li key={p.id}>
                <button type="button" className="st-part" aria-pressed={hi === p.id} onPointerEnter={() => setHi(p.id)} onPointerLeave={() => setHi(null)} onFocus={() => setHi(p.id)} onBlur={() => setHi(null)} onClick={() => setHi(hi === p.id ? null : p.id)}>
                  <span className="st-part-no">{p.no}</span>
                  <span>{w(p.plain, p.name)}</span>
                </button>
              </li>
            ))}
          </ul>
          <button type="button" className="st-btn" aria-pressed={blue} onClick={() => setBlue(!blue)}>
            blueprint
          </button>
        </div>
      </div>
    </section>
  );
}
