"use client";

import { audio } from "@/lab/audio/manager";
import { useCallback, useEffect, useRef, useState } from "react";
import { ModuleFace } from "./Module";
import {
  COLS,
  MODULE_CM,
  ROWS,
  canRemove,
  euro,
  finishById,
  finishes,
  firstFit,
  fits,
  measure,
  partById,
  parts,
  type FinishId,
  type PartId,
  type Placed,
} from "./content";

// The star: build a shelf. Parts drop onto a wall grid and rest on the floor or on each other.
// Press a part to drop it in the lowest free place, or drag it onto the wall and it snaps to the
// grid. Press a placed part to take it away (only if nothing rests on it). The size and price
// work themselves out. Every move is quantised to the grid: a drop falls hard and stops dead.

const START: Placed[] = [
  { part: "bench", x: 0, y: 3, finish: "birch" },
  { part: "drawer", x: 3, y: 3, finish: "cadmium" },
  { part: "tall", x: 4, y: 2, finish: "ultramarine" },
  { part: "double", x: 0, y: 2, finish: "vermilion" },
];

type Drag = { part: PartId; px: number; py: number; cell: { x: number; y: number } | null; ok: boolean };

export default function Builder() {
  const [placed, setPlaced] = useState<Placed[]>(START);
  const [finish, setFinish] = useState<FinishId>("vermilion");
  const [fresh, setFresh] = useState<number | null>(null);
  const [shake, setShake] = useState(false);
  const [drag, setDrag] = useState<Drag | null>(null);
  const wall = useRef<HTMLDivElement>(null);
  const m = measure(placed);

  const put = useCallback(
    (part: PartId, at: { x: number; y: number } | null) => {
      if (!at || !fits(placed, part, at.x, at.y)) {
        setShake(true);
        return;
      }
      setPlaced((p) => [...p, { part, x: at.x, y: at.y, finish }]);
      setFresh(placed.length);
      audio.sfx("click");
    },
    [placed, finish]
  );

  const cellAt = (cx: number, cy: number, part: PartId) => {
    const el = wall.current;
    if (!el) return null;
    const r = el.getBoundingClientRect();
    if (cx < r.left || cx > r.right || cy < r.top - r.height / ROWS || cy > r.bottom) return null;
    const p = partById(part);
    const col = Math.round(((cx - r.left) / r.width) * COLS - p.w / 2);
    const row = Math.round(((cy - r.top) / r.height) * ROWS - p.h / 2);
    return { x: Math.max(0, Math.min(COLS - p.w, col)), y: Math.max(0, Math.min(ROWS - p.h, row)) };
  };

  // dragging a part from the tray: it starts once the pointer has moved 6px (so a press is still
  // a press); a ghost follows the pointer and the wall shows where it would land
  const pending = useRef<{ part: PartId; x: number; y: number } | null>(null);
  const dragged = useRef(false);
  const live = useRef<Drag | null>(null);
  useEffect(() => {
    const move = (e: PointerEvent) => {
      const pd = pending.current;
      if (!pd) return;
      if (!dragged.current && Math.hypot(e.clientX - pd.x, e.clientY - pd.y) < 6) return;
      dragged.current = true;
      const cell = cellAt(e.clientX, e.clientY, pd.part);
      live.current = { part: pd.part, px: e.clientX, py: e.clientY, cell, ok: !!cell && fits(placed, pd.part, cell.x, cell.y) };
      setDrag(live.current);
    };
    const up = () => {
      if (!pending.current) return;
      pending.current = null;
      const d = live.current;
      live.current = null;
      setDrag(null);
      if (d?.cell && d.ok) put(d.part, d.cell);
      else if (d) setShake(true);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
    };
  }, [placed, put]);

  const ghost = drag?.cell ? partById(drag.part) : null;

  return (
    <section id="build" className="tb-build" data-reveal aria-labelledby="tb-build-h">
      <div className="tb-head">
        <span className="tb-num" aria-hidden>
          2
        </span>
        <h2 id="tb-build-h" className="tb-h2">
          build a shelf
        </h2>
        <p className="tb-intro">Press a part to drop it in, or drag it onto the wall. Press a part on the wall to take it off again.</p>
      </div>

      <div className="tb-build-body">
        <div className="tb-build-wall">
          <div
            ref={wall}
            className="tb-wall tb-wall-live"
            data-shake={shake || undefined}
            onAnimationEnd={() => setShake(false)}
            style={{ ["--cols" as string]: COLS, ["--rows" as string]: ROWS }}
            aria-label="Your shelf"
            role="group"
          >
            {placed.map((pl, i) => {
              const p = partById(pl.part);
              const removable = canRemove(placed, i);
              return (
                <button
                  key={`${pl.part}-${pl.x}-${pl.y}-${i}`}
                  type="button"
                  className="tb-slot"
                  data-fresh={fresh === i || undefined}
                  data-fixed={!removable || undefined}
                  style={{ gridColumn: `${pl.x + 1} / span ${p.w}`, gridRow: `${pl.y + 1} / span ${p.h}` }}
                  aria-label={removable ? `Take off the ${finishById(pl.finish).name} ${p.name}` : `${p.name}: something rests on it`}
                  onClick={() => {
                    if (!removable) {
                      setShake(true);
                      return;
                    }
                    setPlaced((all) => all.filter((_, k) => k !== i));
                    setFresh(null);
                  }}
                  onAnimationEnd={() => setFresh(null)}
                >
                  <ModuleFace part={pl.part} finish={pl.finish} />
                </button>
              );
            })}
            {ghost && drag?.cell ? (
              <span
                className="tb-ghost"
                data-ok={drag.ok || undefined}
                style={{ gridColumn: `${drag.cell.x + 1} / span ${ghost.w}`, gridRow: `${drag.cell.y + 1} / span ${ghost.h}` }}
                aria-hidden
              />
            ) : null}
          </div>
          <p className="tb-floor" aria-hidden>
            <span>{COLS * MODULE_CM} cm</span>
          </p>
        </div>

        <div className="tb-tray">
          <p className="tb-label">parts</p>
          <ul className="tb-parts">
            {parts.map((q) => (
              <li key={q.id}>
                <button
                  type="button"
                  className="tb-part"
                  onClick={() => {
                    // a drag that just ended is not a press
                    if (dragged.current) {
                      dragged.current = false;
                      return;
                    }
                    put(q.id, firstFit(placed, q.id));
                  }}
                  onPointerDown={(e) => {
                    if (e.pointerType !== "mouse" || e.button !== 0) return;
                    dragged.current = false;
                    pending.current = { part: q.id, x: e.clientX, y: e.clientY };
                  }}
                >
                  <span className="tb-part-art" style={{ ["--w" as string]: q.w, ["--h" as string]: q.h }}>
                    <ModuleFace part={q.id} finish={finish} />
                  </span>
                  <span className="tb-part-name">{q.name}</span>
                  <span className="tb-part-price">{euro(q.price)}</span>
                </button>
              </li>
            ))}
          </ul>
          <p className="tb-label">finish for the next part</p>
          <div className="tb-finishes" role="radiogroup" aria-label="Finish">
            {finishes.map((f) => (
              <button
                key={f.id}
                type="button"
                role="radio"
                aria-checked={finish === f.id}
                className="tb-finish"
                style={{ ["--c" as string]: f.color }}
                onClick={() => setFinish(f.id)}
              >
                <span className="sr-only">{f.name}</span>
              </button>
            ))}
            <span className="tb-finish-name">{finishById(finish).name}</span>
          </div>
          <dl className="tb-sum" aria-live="polite">
            <div>
              <dt>size</dt>
              <dd>{m ? `${m.width} × ${m.height} cm` : "empty wall"}</dd>
            </div>
            <div>
              <dt>parts</dt>
              <dd>{m ? m.count : 0}</dd>
            </div>
            <div className="tb-sum-price">
              <dt>price</dt>
              <dd>{m ? euro(m.price) : "€0"}</dd>
            </div>
          </dl>
          <div className="tb-row">
            <button type="button" className="tb-btn tb-btn-ghost" onClick={() => setPlaced((p) => p.slice(0, -1))} disabled={!placed.length}>
              undo
            </button>
            <button type="button" className="tb-btn tb-btn-ghost" onClick={() => setPlaced([])} disabled={!placed.length}>
              clear the wall
            </button>
            <a href="#sample" className="tb-btn">
              order a sample
            </a>
          </div>
        </div>
      </div>

      {drag ? (
        <span className="tb-drag" style={{ left: drag.px, top: drag.py, ["--w" as string]: partById(drag.part).w, ["--h" as string]: partById(drag.part).h }} aria-hidden>
          <ModuleFace part={drag.part} finish={finish} />
        </span>
      ) : null}
    </section>
  );
}
