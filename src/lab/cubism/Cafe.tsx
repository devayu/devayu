"use client";

import { useState } from "react";
import { CAFE, HISTORY, HOURS, PRESS, VISIT } from "./content";

// The rest of a café's site, in the same cut planes: your visit (hours by day, how booking works,
// getting here, access, the back room, dogs, closures, allergens), our story (since 1911), what
// the papers say, and the newsletter. Facts are always set plain; the stencil letters stay in the
// pictures.

export function Visit() {
  return (
    <section id="visit" className="tc-visit" data-reveal aria-labelledby="tc-visit-h">
      <div className="tc-head">
        <p className="tc-kicker">your visit</p>
        <h2 id="tc-visit-h" className="tc-h2">
          good to know
        </h2>
      </div>
      <div className="tc-visit-grid">
        <div className="tc-hours">
          <h3>opening hours</h3>
          <dl>
            {HOURS.map((h) => (
              <div key={h.d}>
                <dt>{h.d}</dt>
                <dd>{h.h}</dd>
              </div>
            ))}
          </dl>
          <p>
            {CAFE.street}
            <br />
            {CAFE.metro}
            <br />
            {CAFE.phone}
          </p>
        </div>
        <dl className="tc-visit-list">
          {VISIT.map((v) => (
            <div key={v.h}>
              <dt>{v.h}</dt>
              <dd>{v.b}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function Story() {
  return (
    <section id="story" className="tc-story" data-reveal aria-labelledby="tc-story-h">
      <div className="tc-head">
        <p className="tc-kicker">our story</p>
        <h2 id="tc-story-h" className="tc-h2">
          since 1911
        </h2>
      </div>
      <ol className="tc-years">
        {HISTORY.map((h) => (
          <li key={h.y}>
            <b>{h.y}</b>
            <span>{h.t}</span>
          </li>
        ))}
      </ol>
      <ul className="tc-press">
        {PRESS.map((p) => (
          <li key={p.paper}>
            <q>{p.quote}</q>
            <span>{p.paper}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Letter() {
  const [done, setDone] = useState(false);
  return (
    <section className="tc-letter" aria-labelledby="tc-letter-h">
      <h2 id="tc-letter-h" className="tc-letter-h">
        the week&apos;s music, every monday
      </h2>
      <p>Who&apos;s playing, which nights are filling up, and the soup of the week. Nothing else.</p>
      {done ? (
        <p className="tc-held" role="status">
          Thank you. Well, nearly: Side by Side is made up, so nothing was sent and your address wasn&apos;t kept.
        </p>
      ) : (
        <form
          className="tc-letter-form"
          onSubmit={(e) => {
            e.preventDefault();
            setDone(true);
          }}
        >
          <label htmlFor="tc-mail" className="sr-only">
            Email address
          </label>
          <input id="tc-mail" type="email" required placeholder="you@example.com" autoComplete="off" />
          <button type="submit" className="tc-btn">
            sign me up
          </button>
        </form>
      )}
    </section>
  );
}
