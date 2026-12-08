"use client";

import { audio } from "@/lab/audio/manager";
import { useState } from "react";
import { NIGHTS, TIMES, week } from "./content";

// A table for tonight, as a Cassandre poster: one geometric form, one stencil line, one thing to
// do. Pick a night, how many and what time; the confirmation is a cut card that says plainly
// nothing is booked.

export default function Booking() {
  const [night, setNight] = useState(NIGHTS[0]);
  const [people, setPeople] = useState(2);
  const [time, setTime] = useState(TIMES[1]);
  const [held, setHeld] = useState(false);
  const act = week.find((w) => w.night === night)!;

  return (
    <section id="table" className="tc-poster" data-reveal aria-labelledby="tc-table-h">
      <span className="tc-poster-form" aria-hidden />
      <div className="tc-poster-body">
        <h2 id="tc-table-h" className="tc-poster-h">
          a table for tonight
        </h2>
        <form
          className="tc-book"
          onSubmit={(e) => {
            e.preventDefault();
            setHeld(true);
            audio.sfx("click");
          }}
        >
          <fieldset>
            <legend>which night</legend>
            <div className="tc-chips">
              {NIGHTS.map((n) => (
                <label key={n} className="tc-chip">
                  <input type="radio" name="night" value={n} checked={night === n} onChange={() => { setNight(n); setHeld(false); }} />
                  <span>{n}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend>how many</legend>
            <div className="tc-count">
              <button type="button" onClick={() => { setPeople((p) => Math.max(1, p - 1)); setHeld(false); }} aria-label="One fewer">
                −
              </button>
              <output aria-live="polite">{people}</output>
              <button type="button" onClick={() => { setPeople((p) => Math.min(8, p + 1)); setHeld(false); }} aria-label="One more">
                +
              </button>
            </div>
          </fieldset>
          <fieldset>
            <legend>what time</legend>
            <div className="tc-chips">
              {TIMES.map((t) => (
                <label key={t} className="tc-chip">
                  <input type="radio" name="time" value={t} checked={time === t} onChange={() => { setTime(t); setHeld(false); }} />
                  <span>{t}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <button type="submit" className="tc-btn">
            hold the table
          </button>
        </form>
        <p className="tc-held" aria-live="polite">
          {held
            ? `A table for ${people} on ${night} at ${time}, with ${act.act} at ${act.time}. Held at a café that doesn't exist: nothing is booked, and no one will save it for you.`
            : ""}
        </p>
      </div>
    </section>
  );
}
