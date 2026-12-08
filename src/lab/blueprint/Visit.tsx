"use client";

import { useState } from "react";
import { HOMES, SALES } from "./content";
import { useWords } from "./words";

// Come and see it, the way every new building's site ends: book a visit to the show home (a day, a
// time, how many, which kind of home), or just leave your email to hear when the next floors are
// released. The form is drawn as a revision note on the sheet; sending it stamps the note
// "approved" and says plainly that the building isn't real. Nothing is sent.

const DAYS = ["thu 10 dec", "fri 11 dec", "sat 12 dec", "sun 13 dec"];
const TIMES = ["10.00", "12.00", "14.00", "16.00"];

export default function Visit() {
  const { w } = useWords();
  const [day, setDay] = useState(DAYS[2]);
  const [time, setTime] = useState(TIMES[1]);
  const [people, setPeople] = useState(2);
  const [home, setHome] = useState(HOMES[1].id);
  const [ok, setOk] = useState(false);
  const [told, setTold] = useState(false);
  const h = HOMES.find((x) => x.id === home)!;
  const reset = () => setOk(false);

  return (
    <section id="visit" className="st-visit" data-reveal aria-labelledby="st-visit-h">
      <div className="st-head">
        <p className="st-sheetno">{w("come and see it", "viewings")}</p>
        <h2 id="st-visit-h" className="st-h2">
          {w("visit the show home", "book a viewing")}
        </h2>
        <p className="st-intro">
          {w("A finished home on floor 20, to walk round and look out of.", "A fully finished show apartment on level 20.")} {SALES.hours}.
        </p>
      </div>
      <div className="st-visit-body">
        <form
          className="st-note-form"
          onSubmit={(e) => {
            e.preventDefault();
            setOk(true);
          }}
        >
          <p className="st-note-head">
            <span>{w("visit note", "viewing request")}</span>
            <span>rev. F</span>
          </p>
          <fieldset>
            <legend>{w("which day", "date")}</legend>
            <div className="st-views">
              {DAYS.map((d) => (
                <button key={d} type="button" className="st-btn" aria-pressed={day === d} onClick={() => { setDay(d); reset(); }}>
                  {d}
                </button>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend>{w("what time", "time")}</legend>
            <div className="st-views">
              {TIMES.map((t) => (
                <button key={t} type="button" className="st-btn" aria-pressed={time === t} onClick={() => { setTime(t); reset(); }}>
                  {t}
                </button>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend>{w("how many people", "party size")}</legend>
            <div className="st-views">
              <button type="button" className="st-btn" aria-label="One fewer" onClick={() => { setPeople((n) => Math.max(1, n - 1)); reset(); }}>
                −
              </button>
              <output className="st-count">{people}</output>
              <button type="button" className="st-btn" aria-label="One more" onClick={() => { setPeople((n) => Math.min(6, n + 1)); reset(); }}>
                +
              </button>
            </div>
          </fieldset>
          <label className="st-select">
            <span>{w("which kind of home", "residence type")}</span>
            <select value={home} onChange={(e) => { setHome(e.target.value); reset(); }}>
              {HOMES.map((x) => (
                <option key={x.id} value={x.id}>
                  {w(x.name.s, x.name.b)}
                </option>
              ))}
            </select>
          </label>
          <button type="submit" className="st-btn st-btn-red">
            {w("ask for a visit", "request viewing")}
          </button>
          {ok ? (
            <span className="st-approved" aria-hidden>
              approved
            </span>
          ) : null}
          <p className="st-floor-note" aria-live="polite">
            {ok
              ? `${w("A visit", "A viewing")} for ${people} on ${day} at ${time}, to see ${w(h.name.s, h.name.b)}: approved on paper only. The Slow Turn isn't a real building, so there is nothing to visit, and nothing was sent.`
              : ""}
          </p>
        </form>
        <div className="st-interest">
          <h3>{w("not ready to visit?", "register your interest")}</h3>
          <p>{w("Leave your email and we'll tell you when the next floors go on sale. Nothing else.", "Be the first to hear about the next release. No spam.")}</p>
          {told ? (
            <p className="st-floor-note" role="status">
              {w("Noted. Well, nearly: the Slow Turn is made up, so nothing was sent and your address wasn't kept.", "Registered, in theory: the Slow Turn is made up, so nothing was sent or stored.")}
            </p>
          ) : (
            <form
              className="st-interest-form"
              onSubmit={(e) => {
                e.preventDefault();
                setTold(true);
              }}
            >
              <label htmlFor="st-mail" className="sr-only">
                Email address
              </label>
              <input id="st-mail" type="email" required placeholder="you@example.com" autoComplete="off" />
              <button type="submit" className="st-btn">
                {w("tell me", "register")}
              </button>
            </form>
          )}
          <p className="st-fine">
            {SALES.place} · {SALES.phone}
          </p>
        </div>
      </div>
    </section>
  );
}
