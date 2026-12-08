"use client";

import { useState } from "react";
import { ShelfWall } from "./Module";
import { euro, measure, rooms } from "./content";

// Three finished shelves, hung like Herbert Bayer's "extended field of vision": the panels are
// angled on the wall, and the one you look at (hover or focus) turns to face you in fixed steps
// while a red arrow points at it.

export default function Rooms() {
  const [on, setOn] = useState(1);
  return (
    <section id="rooms" className="tb-rooms" data-reveal aria-labelledby="tb-rooms-h">
      <div className="tb-head">
        <span className="tb-num" aria-hidden>
          3
        </span>
        <h2 id="tb-rooms-h" className="tb-h2">
          in the room
        </h2>
        <p className="tb-intro">Three shelves, each for one wall. Point at one to turn it toward you.</p>
      </div>
      <ul className="tb-panels" onPointerLeave={() => undefined}>
        {rooms.map((r, i) => {
          const m = measure(r.placed)!;
          return (
            <li key={r.id} className="tb-panel" data-on={on === i || undefined} style={{ ["--i" as string]: i }}>
              <button type="button" className="tb-panel-face" onPointerEnter={() => setOn(i)} onFocus={() => setOn(i)} onClick={() => setOn(i)} aria-pressed={on === i}>
                <ShelfWall placed={r.placed} label={`${r.name}: ${m.count} parts`} />
                <span className="tb-panel-name">{r.name}</span>
                <span className="tb-panel-line">{r.line}</span>
                <span className="tb-panel-meta">
                  {m.width} × {m.height} cm · {m.count} parts · {euro(m.price)}
                </span>
              </button>
              <span className="tb-arrow" aria-hidden />
            </li>
          );
        })}
      </ul>
    </section>
  );
}
