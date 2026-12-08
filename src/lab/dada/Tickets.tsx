"use client";

import { audio } from "@/lab/audio/manager";
import { useState } from "react";
import Cut from "./Cut";
import { tickets } from "./content";

// Tickets are tram-ticket stubs. Pick one and a red rubber stamp swings down onto it with a 1px
// squash and a smudge of ink. Nothing is sold; the stamp and the line under it say so.

export default function Tickets() {
  const [picked, setPicked] = useState<string | null>(null);
  return (
    <section id="tickets" className="hn-tickets" data-reveal aria-labelledby="hn-tickets-h">
      <div className="hn-head">
        <Cut text="*tickets, three kinds" seed={3} />
        <p className="hn-intro" id="hn-tickets-h">
          Pick a ticket and it gets stamped.
        </p>
      </div>
      <ul className="hn-stubs">
        {tickets.map((t, i) => (
          <li key={t.id} style={{ ["--r" as string]: `${[-2, 1.5, -1][i]}deg` }}>
            <button
              type="button"
              className="hn-stub"
              aria-pressed={picked === t.id}
              onClick={() => {
                setPicked(t.id);
                audio.sfx("stamp");
              }}
            >
              <span className="hn-stub-no">No. {String(1916 + i * 7)}</span>
              <span className="hn-stub-kind">{t.kind}</span>
              <span className="hn-stub-note">{t.note}</span>
              <span className="hn-stub-price">{t.price}</span>
              {picked === t.id ? (
                <span className="hn-stamp" aria-hidden>
                  entwertet
                </span>
              ) : null}
            </button>
          </li>
        ))}
      </ul>
      <p className="hn-note" aria-live="polite">
        {picked ? "Stamped. Hutnacht isn't real, so this ticket gets you nowhere, beautifully. Nothing was sold." : "Nothing is sold here."}
      </p>
    </section>
  );
}
