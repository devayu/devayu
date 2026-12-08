"use client";

import { useEffect, useRef, useState } from "react";
import { SIDES, things } from "./content";

// The star: the still life on the café's table, a cup, a glass, a bottle and a trumpet, each
// built of flat planes. Walk round the table (move across it, or use the slider) and every plane
// decides, at its own point, which side it shows. Nothing turns in 3D: planes slide a few pixels
// and change places, the way Cubism showed a thing from all sides at once. Pick an object and the
// part of the menu it belongs to is pointed out. The café's name is the one plane that always
// faces you.

export default function StillLife() {
  const [view, setView] = useState(1);
  const [picked, setPicked] = useState<string | null>(null);
  const table = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = table.current;
    if (!el || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    let raf = 0;
    let x = 0;
    const move = (e: PointerEvent) => {
      x = e.clientX;
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const r = el.getBoundingClientRect();
        setView(Math.max(0, Math.min(3, ((x - r.left) / r.width) * 3)));
      });
    };
    el.addEventListener("pointermove", move);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("pointermove", move);
    };
  }, []);

  const side = Math.round(view);
  const thing = things.find((t) => t.id === picked);

  return (
    <section id="top" className="tc-still" aria-labelledby="tc-h1">
      <div className="tc-still-head">
        <h1 id="tc-h1" className="tc-h1">
          tous côtés
        </h1>
        <p className="tc-still-sub">café · jazz · every side at once</p>
      </div>

      <div ref={table} className="tc-table" role="group" aria-label={`The table, ${SIDES[side]}`}>
        <span className="tc-table-wall" aria-hidden />
        <span className="tc-table-top" aria-hidden />
        {things.map((t, i) => (
          <button
            key={t.id}
            type="button"
            className="tc-thing"
            style={{ left: `${t.left}%` }}
            aria-pressed={picked === t.id}
            aria-label={`${t.name}: ${t.views[side]}`}
            onClick={() => setPicked(picked === t.id ? null : t.id)}
          >
            {t.planes.map((views, k) => {
              // each plane changes view at its own point as you walk round
              const v = Math.max(0, Math.min(3, Math.round(view + (((k + i) % 3) - 1) * 0.35)));
              const [x, y, w, h, c, hatch] = views[v];
              return (
                <span
                  key={k}
                  className="tc-pl"
                  data-hatch={hatch || undefined}
                  style={{ left: `${x}%`, top: `${y}%`, width: `${w}%`, height: `${h}%`, backgroundColor: c, zIndex: (k + v) % 4 }}
                  aria-hidden
                />
              );
            })}
          </button>
        ))}
        <span className="tc-name-plane" aria-hidden>
          TOUS CÔTÉS
        </span>
      </div>

      <div className="tc-walk">
        <label htmlFor="tc-walk">walk round the table</label>
        <input id="tc-walk" type="range" min={0} max={3} step={1} value={side} onChange={(e) => setView(+e.target.value)} aria-valuetext={SIDES[side]} />
        <span className="tc-walk-side" aria-live="polite">
          {SIDES[side]}
        </span>
      </div>

      <ul className="tc-views">
        {things.map((t, i) => (
          <li key={t.id} style={{ ["--r" as string]: `${[-1.5, 1, -0.5, 1.5][i]}deg` }} data-on={picked === t.id || undefined}>
            <b>{t.name}</b>
            <span>{t.views[side]}</span>
          </li>
        ))}
      </ul>
      <p className="tc-picked" aria-live="polite">
        {thing ? (
          <>
            {thing.name} belongs to the <a href={`#menu-${thing.menu}`}>{thing.menu === "music" ? "music, this week" : "menu"}</a>.
          </>
        ) : (
          "Press an object to find it on the menu."
        )}
      </p>
    </section>
  );
}
