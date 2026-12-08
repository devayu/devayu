"use client";

import { useState } from "react";
import { FLOORS, TWIST } from "./content";
import { AREA, FAQ, HOMES, LIVING, PLACE, PROGRESS, SALES, STATS, eur, ft2, type HomeStatus } from "./content";
import Drawing from "./Drawing";
import { useWords } from "./words";

// The parts of a new building's sales site, drawn on the same paper: the front page (what it is,
// when it's ready, the "from" price, where, and the buttons), the numbers, the homes and what's
// left, living here, around it, how far the building has got, and questions. Every label has a
// small-words and a building-words version; the facts (sizes, prices, floors) are the same in
// both.

export function Hero() {
  const { w, big } = useWords();
  return (
    <section id="top" className="st-front" aria-labelledby="st-h1">
      <div className="st-front-copy">
        <p className="st-sheetno">{w("homes and rooms for working · ready summer 2028", "residences & offices · completion Q3 2028")}</p>
        <h1 id="st-h1" className="st-h1">
          the Slow Turn
        </h1>
        <p className="st-front-lead">
          {w(
            "A very tall house for living and working in, that turns a little on every floor: 45° from bottom to top, so every home looks out a different way.",
            "A 45-storey residential and office tower with a 45° twist from base to crown, so every residence has its own aspect."
          )}
        </p>
        <dl className="st-facts">
          <div>
            <dt>{w("homes from", "prices from")}</dt>
            <dd>
              {eur(HOMES[0].from)} · {w("one to three sleeping rooms, and whole top floors", "1–3 beds and full-floor penthouses")}
            </dd>
          </div>
          <div>
            <dt>{w("ready", "completion")}</dt>
            <dd>
              {w("summer 2028", "Q3 2028")} · {w("building now: floor 31 of 45", "frame at level 31 of 45")}
            </dd>
          </div>
          <div>
            <dt>{w("where", "address")}</dt>
            <dd>
              {PLACE.street}, {PLACE.city} · {w("tram 4 stops outside", "tram 4 at the door")}
            </dd>
          </div>
          <div>
            <dt>{w("see it", "viewings")}</dt>
            <dd>{w("visit the show home on floor 20, thursday to sunday", "show apartment on level 20, Thu–Sun by appointment")}</dd>
          </div>
        </dl>
        <p className="st-front-ctas">
          <a href="#homes" className="st-btn st-btn-red">
            {w("see the homes", "view residences")}
          </a>
          <a href="#visit" className="st-btn">
            {w("book a visit", "book a viewing")}
          </a>
        </p>
      </div>
      <figure className="st-front-art">
        <div className="st-board">
          <Drawing floors={FLOORS} twist={TWIST} yaw={-35} pitch={16} big={big} title="The Slow Turn, drawn whole, with every part named and measured" />
        </div>
        <figcaption className="st-front-tb">
          <span>
            <small>drawing</small>the Slow Turn, whole
          </span>
          <span>
            <small>scale</small>1 : 1000
          </span>
          <span>
            <small>sheet</small>A-00
          </span>
          <span>
            <small>status</small>
            {w("drawing, not a photo", "indicative, not to scale")}
          </span>
        </figcaption>
      </figure>
    </section>
  );
}

export function Stats() {
  const { w } = useWords();
  return (
    <ul className="st-stats" aria-label="The numbers">
      {STATS.map((x) => (
        <li key={x.n}>
          <b>{x.n}</b>
          <span>{w(x.l.s, x.l.b)}</span>
        </li>
      ))}
    </ul>
  );
}

const STATUS: Record<HomeStatus, { s: string; b: string }> = {
  available: { s: "homes left", b: "available" },
  few: { s: "only a few left", b: "limited availability" },
  one: { s: "one left", b: "final release" },
  sold: { s: "all gone", b: "sold out" },
};

export function Homes() {
  const { w } = useWords();
  const [rooms, setRooms] = useState<string>("all");
  const shown = HOMES.filter((h) => rooms === "all" || h.id === rooms);
  return (
    <section id="homes" className="st-homes" data-reveal aria-labelledby="st-homes-h">
      <div className="st-head">
        <p className="st-sheetno">{w("the homes", "residences")}</p>
        <h2 id="st-homes-h" className="st-h2">
          {w("homes to live in", "residences for sale")}
        </h2>
        <p className="st-intro">
          {w(
            "Four kinds of home, four on every floor from 16 up. Each floor is turned a little, so the same home looks a little further round the higher it is.",
            "Four residence types, four per floor from level 16. Each level rotates ~1.07°, so aspect shifts with height."
          )}
        </p>
      </div>
      <div className="st-filter" role="group" aria-label={w("show", "filter")}>
        {[{ id: "all", s: "all", b: "all" }, ...HOMES.map((h) => ({ id: h.id, s: h.name.s.replace("a home with ", "").replace("a whole ", ""), b: h.name.b }))].map((f) => (
          <button key={f.id} type="button" className="st-btn" aria-pressed={rooms === f.id} onClick={() => setRooms(f.id)}>
            {w(f.s, f.b)}
          </button>
        ))}
      </div>
      <table className="st-avail">
        <caption className="sr-only">{w("The homes, their sizes, floors, prices and how many are left", "Availability")}</caption>
        <thead>
          <tr>
            <th scope="col">{w("home", "type")}</th>
            <th scope="col">{w("size", "area")}</th>
            <th scope="col">{w("floors", "levels")}</th>
            <th scope="col">{w("from", "price from")}</th>
            <th scope="col">{w("left", "status")}</th>
          </tr>
        </thead>
        <tbody>
          {shown.map((h) => (
            <tr key={h.id} data-status={h.status}>
              <th scope="row">
                {w(h.name.s, h.name.b)}
                <small>{h.note}</small>
              </th>
              <td>
                {h.m2} m² <small>{ft2(h.m2).toLocaleString("en-GB")} ft²</small>
              </td>
              <td>{h.floors}</td>
              <td className="st-price">{eur(h.from)}</td>
              <td>
                <span className={`st-status st-status-${h.status}`}>{w(STATUS[h.status].s, STATUS[h.status].b)}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="st-fine">
        {w(
          "Prices when this was written. Sizes may be up to 5% off. Rooms for working on floors 3 to 14: ask about them at the show home.",
          "Prices correct at time of publication. Areas approximate (±5%). Office floors 3–14 available to let: enquire with the sales team."
        )}
      </p>
    </section>
  );
}

export function Living() {
  const { w } = useWords();
  return (
    <section id="living" className="st-living" data-reveal aria-labelledby="st-living-h">
      <div className="st-head">
        <p className="st-sheetno">{w("living here", "amenities")}</p>
        <h2 id="st-living-h" className="st-h2">
          {w("what comes with it", "what's included")}
        </h2>
      </div>
      <ul className="st-cells">
        {LIVING.map((x) => (
          <li key={x.t.s}>
            <span className="st-cell-n">{x.n}</span>
            <b>{w(x.t.s, x.t.b)}</b>
            <span>{x.d}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Area() {
  const { w } = useWords();
  return (
    <section id="area" className="st-area" data-reveal aria-labelledby="st-area-h">
      <div className="st-head">
        <p className="st-sheetno">{w("around it", "location")}</p>
        <h2 id="st-area-h" className="st-h2">
          {w("on the river, close to everything", "riverside, well connected")}
        </h2>
        <p className="st-intro">
          {PLACE.street}, {PLACE.city}.
        </p>
      </div>
      <ul className="st-times">
        {AREA.map((a) => (
          <li key={a.d}>
            <b>{a.t}</b>
            <span>{a.d}</span>
          </li>
        ))}
      </ul>
      <p className="st-fine">{w("All times are about right, not exact.", "Journey times are approximate.")}</p>
    </section>
  );
}

export function Progress() {
  const { w } = useWords();
  return (
    <section className="st-progress" aria-label={w("how far the building has got", "construction progress")}>
      <p>
        <b>{w("building now", "construction update")}:</b> {w(PROGRESS.line, `frame complete to level ${PROGRESS.at} of ${PROGRESS.of}; completion ${"Q3 2028"}`)}
      </p>
      <span className="st-progress-bar" aria-hidden>
        <span style={{ width: `${(PROGRESS.at / PROGRESS.of) * 100}%` }} />
      </span>
      <p className="st-fine">
        {SALES.place} · {SALES.hours} · {SALES.phone}
      </p>
    </section>
  );
}

export function Faq() {
  const { w } = useWords();
  return (
    <section id="faq" className="st-faq" data-reveal aria-labelledby="st-faq-h">
      <div className="st-head">
        <p className="st-sheetno">{w("questions", "FAQ")}</p>
        <h2 id="st-faq-h" className="st-h2">
          {w("questions people ask", "frequently asked questions")}
        </h2>
      </div>
      <div className="st-faq-list">
        {FAQ.map((f) => (
          <details key={f.q.s} className="st-q">
            <summary>{w(f.q.s, f.q.b)}</summary>
            <p>{w(f.a.s, f.a.b)}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
