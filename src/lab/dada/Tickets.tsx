"use client";

import { audio } from "@/lab/audio/manager";
import { useState } from "react";
import Cut from "./Cut";
import { eur, fee, tickets, type TicketId } from "./content";

// The box office, as a real venue runs one: this friday's tickets as tram-ticket stubs, a quantity,
// the booking fee in the small print (members pay none), and a cheaper ticket for anyone who needs
// it, no questions asked. Booking stamps the stub with a red rubber stamp. Nothing is sold.

export default function Tickets() {
  const [pick, setPick] = useState<TicketId>("stand");
  const [qty, setQty] = useState(1);
  const [member, setMember] = useState(false);
  const [booked, setBooked] = useState<number | null>(null);
  const t = tickets.find((x) => x.id === pick)!;
  const sub = t.price * qty;
  const f = member ? 0 : Math.round(fee(t.price) * qty * 100) / 100;

  return (
    <section id="tickets" className="hn-tickets" data-reveal aria-labelledby="hn-tickets-h">
      <div className="hn-head">
        <p className="hn-kicker">tickets · friday 11 december · few left</p>
        <Cut text="*tickets for friday" seed={3} />
        <p className="hn-intro" id="hn-tickets-h">
          Pick a ticket. If €12 is out of reach, take the €6 one: no questions asked.
        </p>
      </div>
      <div className="hn-box">
        <ul className="hn-stubs" role="radiogroup" aria-label="Ticket">
          {tickets.map((x, i) => (
            <li key={x.id} style={{ ["--r" as string]: `${[-1.5, 1, -1, 1.5][i]}deg` }}>
              <button
                type="button"
                role="radio"
                aria-checked={pick === x.id}
                className="hn-stub"
                onClick={() => {
                  setPick(x.id);
                  setBooked(null);
                }}
              >
                <span className="hn-stub-no">No. {String(1916 + i * 7)}</span>
                <span className="hn-stub-kind">{x.kind}</span>
                <span className="hn-stub-note">{x.note}</span>
                <span className="hn-stub-price">{eur(x.price)}</span>
                {booked !== null && pick === x.id ? (
                  <span className="hn-stamp" aria-hidden>
                    entwertet
                  </span>
                ) : null}
              </button>
            </li>
          ))}
        </ul>
        <div className="hn-till">
          <div className="hn-qty">
            <span>how many</span>
            <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="One fewer ticket" disabled={qty <= 1}>
              −
            </button>
            <output aria-live="polite">{qty}</output>
            <button type="button" onClick={() => setQty((q) => Math.min(6, q + 1))} aria-label="One more ticket" disabled={qty >= 6}>
              +
            </button>
          </div>
          <label className="hn-check">
            <input type="checkbox" checked={member} onChange={(e) => setMember(e.target.checked)} />
            <span>I&apos;m a member (no booking fee)</span>
          </label>
          <dl className="hn-sum">
            <div>
              <dt>
                {qty} × {t.kind}
              </dt>
              <dd>{eur(sub)}</dd>
            </div>
            <div>
              <dt>booking fee</dt>
              <dd>{f ? eur(f) : "none"}</dd>
            </div>
            <div className="hn-sum-total">
              <dt>total</dt>
              <dd>{eur(Math.round((sub + f) * 100) / 100)}</dd>
            </div>
          </dl>
          <button
            type="button"
            className="hn-btn hn-btn-red hn-btn-wide"
            onClick={() => {
              setBooked(Math.floor(Math.random() * 9000) + 1000);
              audio.sfx("stamp");
            }}
          >
            book {qty} {qty === 1 ? "ticket" : "tickets"} · {eur(Math.round((sub + f) * 100) / 100)}
          </button>
          <p className="hn-fine">Booking fee 10% a ticket, capped at €1.50. Refunds up to 48 hours before, minus the fee. Doors 20.00; 18+.</p>
          <p className="hn-note" aria-live="polite">
            {booked !== null ? `Stamped: booking no. ${booked}. Hat Night isn't real, so this gets you nowhere, beautifully. Nothing was charged.` : ""}
          </p>
        </div>
      </div>
    </section>
  );
}
