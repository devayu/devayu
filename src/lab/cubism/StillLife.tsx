"use client";

import { useEffect, useRef, useState } from "react";
import { CAFE, HOURS, SIDES, things, week } from "./content";

// The front page of a café's site: on the left, in plain type, what Side by Side is, when it's
// open, what's on tonight, where it is and how booking works, with the book-a-table button. On
// the right, the picture: the still life on the café's table, a cup, a glass, a bottle and a
// cornet, each built of flat planes. Walk round the table (move across it, or use the slider) and
// every plane decides, at its own point, which side it shows. Nothing turns in 3D: planes slide a
// few pixels and change places, the way Cubism showed a thing from all sides at once. The facts
// never move.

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

  const tonight = week[1];

  return (
    <section id="top" className="tc-hero" aria-labelledby="tc-h1">
      <div className="tc-hero-copy">
        <p className="tc-kicker">café · bar · dancing · paris 14e · since 1911</p>
        <h1 id="tc-h1" className="tc-h1">
          side by side
        </h1>
        <p className="tc-hero-lead">
          A corner café in Paris: coffee from half past seven, wine from noon, onion soup until one in the morning, and music most
          nights, with dancing on fridays and saturdays.
        </p>
        <dl className="tc-facts">
          <div>
            <dt>open today</dt>
            <dd>{HOURS[0].h} · kitchen until 23.00</dd>
          </div>
          <div>
            <dt>tonight</dt>
            <dd>
              {tonight.act}, {tonight.style} · sets {tonight.sets.join(" & ")}
            </dd>
          </div>
          <div>
            <dt>where</dt>
            <dd>
              {CAFE.street} · {CAFE.metro.split(" · ")[0]}
            </dd>
          </div>
          <div>
            <dt>booking</dt>
            <dd>tables for dinner and the music · counter and terrace, just come in</dd>
          </div>
        </dl>
        <p className="tc-hero-ctas">
          <a href="#table" className="tc-btn">
            book a table
          </a>
          <a href="#menu" className="tc-btn tc-btn-line">
            see the menu
          </a>
          <a href="#week" className="tc-btn tc-btn-line">
            this week&apos;s music
          </a>
        </p>
      </div>

      <div className="tc-hero-art">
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
            BAL
          </span>
        </div>
        <div className="tc-walk">
          <label htmlFor="tc-walk">walk round the table</label>
          <input id="tc-walk" type="range" min={0} max={3} step={1} value={side} onChange={(e) => setView(+e.target.value)} aria-valuetext={SIDES[side]} />
          <span className="tc-walk-side" aria-live="polite">
            {SIDES[side]}
          </span>
        </div>
        <p className="tc-picked" aria-live="polite">
          {thing ? (
            <>
              {thing.name}, {thing.views[side]}: it&apos;s on the <a href={`#menu-${thing.menu}`}>{thing.menu === "music" ? "music, this week" : "menu"}</a>.
            </>
          ) : (
            "Press a thing on the table to find it on the menu."
          )}
        </p>
      </div>
    </section>
  );
}
