"use client";

import { useState } from "react";
import { VISIT_DAYS, zones } from "./content";

// Sheet A-05: come and see it. The visit form is drawn as a revision note on the sheet: pick a day,
// how many, and which floor you want to stand on. Sending it stamps the note "approved", and says
// plainly that the building isn't real.

export default function Visit() {
  const [day, setDay] = useState(VISIT_DAYS[0]);
  const [people, setPeople] = useState(2);
  const [where, setWhere] = useState("garden");
  const [ok, setOk] = useState(false);
  return (
    <section id="visit" className="st-visit" data-reveal aria-labelledby="st-visit-h">
      <div className="st-head">
        <p className="st-sheetno">sheet A-05</p>
        <h2 id="st-visit-h" className="st-h2">
          come and see it
        </h2>
      </div>
      <form
        className="st-note-form"
        onSubmit={(e) => {
          e.preventDefault();
          setOk(true);
        }}
      >
        <p className="st-note-head">
          <span>revision note</span>
          <span>rev. F · visit</span>
        </p>
        <fieldset>
          <legend>which day</legend>
          <div className="st-views">
            {VISIT_DAYS.map((d) => (
              <button key={d} type="button" className="st-btn" aria-pressed={day === d} onClick={() => { setDay(d); setOk(false); }}>
                {d}
              </button>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend>how many people</legend>
          <div className="st-views">
            <button type="button" className="st-btn" aria-label="One fewer" onClick={() => { setPeople((n) => Math.max(1, n - 1)); setOk(false); }}>
              −
            </button>
            <output className="st-count">{people}</output>
            <button type="button" className="st-btn" aria-label="One more" onClick={() => { setPeople((n) => Math.min(12, n + 1)); setOk(false); }}>
              +
            </button>
          </div>
        </fieldset>
        <label className="st-select">
          <span>which floor to stand on</span>
          <select value={where} onChange={(e) => { setWhere(e.target.value); setOk(false); }}>
            {zones.filter((z) => z.use !== "machines").map((z) => (
              <option key={z.use + z.from} value={z.use}>
                {z.from === z.to ? `floor ${z.from}` : `floors ${z.from}–${z.to}`}: {z.use === "garden" ? "the garden in the sky" : z.use}
              </option>
            ))}
          </select>
        </label>
        <button type="submit" className="st-btn st-btn-red">
          ask for a visit
        </button>
        {ok ? (
          <span className="st-approved" aria-hidden>
            approved
          </span>
        ) : null}
        <p className="st-floor-note" aria-live="polite">
          {ok
            ? `A visit for ${people} on ${day}, approved on paper only: the Slow Turn isn't a real building, so there is nothing to visit. Nothing was sent.`
            : ""}
        </p>
      </form>
    </section>
  );
}
