"use client";

import { audio } from "@/lab/audio/manager";
import { useState } from "react";
import { NIGHTS, week } from "./content";

// Book a table, as a Cassandre poster: one geometric form, one stencil line, one thing to do. Pick
// a night, how many and which set; the line under it says what's on and what a table costs. The
// counter and the terrace are never booked, as in most Paris cafés. The confirmation says plainly
// that nothing is booked.

export default function Booking() {
  const [night, setNight] = useState(NIGHTS[0]);
  const [people, setPeople] = useState(2);
  const act = week.find((w) => w.night === night)!;
  const [set, setSet] = useState(act.sets[0]);
  const [held, setHeld] = useState(false);
  const full = act.status === "full";
  const reset = () => setHeld(false);

  return (
    <section id="table" className="tc-poster" data-reveal aria-labelledby="tc-table-h">
      <span className="tc-poster-form" aria-hidden />
      <div className="tc-poster-body">
        <h2 id="tc-table-h" className="tc-poster-h">
          book a table
        </h2>
        <p className="tc-poster-lead">For dinner and the music. The counter and the terrace are never booked: just come in.</p>
        <form
          className="tc-book"
          onSubmit={(e) => {
            e.preventDefault();
            if (full) return;
            setHeld(true);
            audio.sfx("click");
          }}
        >
          <fieldset>
            <legend>which night</legend>
            <div className="tc-chips">
              {NIGHTS.map((n) => {
                const w = week.find((x) => x.night === n)!;
                return (
                  <label key={n} className="tc-chip">
                    <input
                      type="radio"
                      name="night"
                      value={n}
                      checked={night === n}
                      onChange={() => {
                        setNight(n);
                        setSet(w.sets[0]);
                        reset();
                      }}
                    />
                    <span>
                      {n}
                      {w.status === "full" ? " · complet" : ""}
                    </span>
                  </label>
                );
              })}
            </div>
          </fieldset>
          <fieldset>
            <legend>how many</legend>
            <div className="tc-count">
              <button type="button" onClick={() => { setPeople((p) => Math.max(1, p - 1)); reset(); }} aria-label="One fewer">
                −
              </button>
              <output aria-live="polite">{people}</output>
              <button type="button" onClick={() => { setPeople((p) => Math.min(8, p + 1)); reset(); }} aria-label="One more">
                +
              </button>
            </div>
          </fieldset>
          <fieldset>
            <legend>which set</legend>
            <div className="tc-chips">
              {act.sets.map((t, i) => (
                <label key={t} className="tc-chip">
                  <input type="radio" name="set" value={t} checked={set === t} onChange={() => { setSet(t); reset(); }} />
                  <span>
                    {t} · {i === 0 ? "with dinner" : "late"}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
          <p className="tc-book-line" aria-live="polite">
            {full
              ? `${act.act} on ${night} is complet. Come early: the counter is first come, first served.`
              : `${act.act}: ${act.style}. Table €8 a head (€${8 * people}), taken off your bill.`}
          </p>
          <button type="submit" className="tc-btn tc-btn-big" disabled={full}>
            {full ? "complet" : `hold a table for ${people}`}
          </button>
        </form>
        <p className="tc-held" aria-live="polite">
          {held
            ? `A table for ${people} on ${night}, ${set} set, with ${act.act}. Held at a café that doesn't exist: nothing is booked, and no one will save it for you.`
            : ""}
        </p>
      </div>
    </section>
  );
}
