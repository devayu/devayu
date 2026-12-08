"use client";

import { useState } from "react";
import { FAQ } from "./content";

// Questions, then the club: the last two things on any drinks brand's page before the footer.
// The sign-up is honest: it doesn't send or keep the address, and says so.

export default function Faq() {
  const [joined, setJoined] = useState(false);

  return (
    <>
      <section id="faq" className="pp-faq" aria-labelledby="pp-faq-h">
        <h2 id="pp-faq-h" className="pp-print pp-h2" data-pull data-text="Questions.">
          <span className="pp-print-ink">Questions.</span>
        </h2>
        <div className="pp-faq-list">
          {FAQ.map((f) => (
            <details key={f.q} className="pp-q">
              <summary>
                <span>{f.q}</span>
                <span className="pp-q-mark" aria-hidden />
              </summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="pp-club" aria-labelledby="pp-club-h">
        <div className="pp-club-inner">
          <h2 id="pp-club-h" className="pp-club-h">
            Join the Fizz Club
          </h2>
          <p className="pp-club-line">10% off your first six, and first dibs on every new flavour.</p>
          {joined ? (
            <p className="pp-club-done" role="status">
              You&apos;re in! Well, not quite: Fizzerama! is made up, so nothing was sent and your address wasn&apos;t kept.
            </p>
          ) : (
            <form
              className="pp-club-form"
              onSubmit={(e) => {
                e.preventDefault();
                setJoined(true);
              }}
            >
              <label htmlFor="pp-mail" className="sr-only">
                Email address
              </label>
              <input id="pp-mail" type="email" required className="pp-input" placeholder="you@example.com" autoComplete="off" />
              <button type="submit" className="pp-add">
                Sign me up
              </button>
            </form>
          )}
          <p className="pp-club-fine">No spam, just soda. Leave any time.</p>
        </div>
      </section>
    </>
  );
}
