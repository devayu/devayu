"use client";

import { useState } from "react";
import { Manicule } from "./art";
import Cut from "./Cut";
import { EVENING, FAQ, MEMBERS, PRESS, VISIT, fridays, type Status } from "./content";

// The rest of a venue's site, in the same cut paper: the coming fridays (dates, bills, status
// words in caps as venues print them), the members' club (the Berlin Dadaists called Dada a club
// anyone could join), your visit, the press and the questions. The nonsense stays in the headings
// and the pictures; dates, prices and directions are set plain.

const STATUS: Record<Status, string> = { few: "few tickets left", sold: "SOLD OUT", on: "tickets on sale", soon: "on sale soon" };

export function FirstTime() {
  return (
    <section id="new" className="hn-new" data-reveal aria-labelledby="hn-new-h">
      <div className="hn-head">
        <p className="hn-kicker">new here?</p>
        <h2 id="hn-new-h" className="hn-plain-h">
          How a friday at Hat Night goes
        </h2>
        <p className="hn-intro">
          Hat Night is a cabaret in the spirit of Dada, the art movement that started in a Zurich cabaret in 1916: poems made of
          sounds, music made of noise, and a lot of hats. You don&apos;t need to know any of that. Come, have a drink, and watch.
        </p>
      </div>
      <ol className="hn-evening">
        {EVENING.map((e) => (
          <li key={e.t}>
            <span className="hn-evening-t">{e.t}</span>
            <b>{e.h}</b>
            <span>{e.b}</span>
          </li>
        ))}
      </ol>
      <div className="hn-explain">
        <p>
          <b>What&apos;s a sound poem?</b> A poem made of sounds instead of words, like &ldquo;zinn zinn brumm ö&rdquo;. You&apos;re not
          meant to understand it, just to hear it.
        </p>
        <p>
          <b>Why a hat?</b> Leaving the order to chance is the whole idea: every friday is a different evening, even with the same
          acts. The line-up below shows one possible draw.
        </p>
      </div>
    </section>
  );
}

export function Programme() {
  const [waiting, setWaiting] = useState<string | null>(null);
  return (
    <section id="programme" className="hn-progs" data-reveal aria-labelledby="hn-prog-h">
      <div className="hn-head">
        <p className="hn-kicker">what&apos;s on</p>
        <Cut text="the coming *fridays" seed={17} />
        <p className="hn-intro" id="hn-prog-h">
          Five fridays ahead. Standing from €12; members pay no booking fee.
        </p>
      </div>
      <ol className="hn-fridays">
        {fridays.map((f) => (
          <li key={f.date} className="hn-friday" data-status={f.status}>
            <span className="hn-friday-date">{f.date}</span>
            <span className="hn-friday-main">
              <b>
                {f.series && <span className="hn-series">{f.series} </span>}
                {f.title}
              </b>
              <small>{f.bill.join(" · ")}</small>
              <small className="hn-friday-times">doors 20.00 · first act 20.30</small>
            </span>
            <span className="hn-friday-act">
              <span className={`hn-status hn-status-${f.status}`}>{STATUS[f.status]}</span>
              {f.status === "sold" ? (
                <button type="button" className="hn-btn" aria-pressed={waiting === f.date} onClick={() => setWaiting(f.date)}>
                  {waiting === f.date ? "you're on the list" : "join the waiting list"}
                </button>
              ) : f.status === "soon" ? (
                <span className="hn-friday-note">{f.note}</span>
              ) : (
                <a href="#tickets" className="hn-btn hn-btn-red">
                  tickets
                </a>
              )}
            </span>
          </li>
        ))}
      </ol>
      <p className="hn-note" aria-live="polite">
        {waiting ? "On the list, in theory: Hat Night is made up, so nobody will ring. Nothing was saved." : ""}
      </p>
    </section>
  );
}

export function Members() {
  const [joined, setJoined] = useState(false);
  return (
    <section id="members" className="hn-members" data-reveal aria-labelledby="hn-mem-h">
      <div className="hn-member-card">
        <p className="hn-kicker">membership</p>
        <p className="hn-member-top">
          <span>membership card</span>
          <span>no. 0000</span>
        </p>
        <Cut text="join the *club" seed={29} />
        <p className="hn-member-lead">Anyone can join. €{MEMBERS.price} a year, and it pays for itself in about four fridays.</p>
        <ul className="hn-perks">
          {MEMBERS.perks.map((p) => (
            <li key={p}>
              <Manicule className="hn-hand" />
              {p}
            </li>
          ))}
        </ul>
        <button type="button" className="hn-btn hn-btn-red" onClick={() => setJoined(true)} disabled={joined}>
          {joined ? "welcome to the club" : `become a member · €${MEMBERS.price} a year`}
        </button>
        <p className="hn-note" aria-live="polite">
          {joined ? "You're in, as much as anyone can be: Hat Night is made up, so nothing was charged and nothing kept." : ""}
        </p>
      </div>
    </section>
  );
}

export function Visit() {
  return (
    <section id="visit" className="hn-visit" data-reveal aria-labelledby="hn-visit-h">
      <div className="hn-head">
        <p className="hn-kicker">plan your visit</p>
        <Cut text="your *visit" seed={31} />
        <p className="hn-intro" id="hn-visit-h">
          Everything you need to know before friday, set in plain type.
        </p>
      </div>
      <dl className="hn-visit-grid">
        {VISIT.map((v) => (
          <div key={v.h} className="hn-visit-item">
            <dt>{v.h}</dt>
            <dd>{v.b}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export function Press() {
  return (
    <section className="hn-press" aria-label="In the papers">
      <ul>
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

export function Faq() {
  return (
    <section id="faq" className="hn-faq" data-reveal aria-labelledby="hn-faq-h">
      <div className="hn-head">
        <p className="hn-kicker">help</p>
        <Cut text="*questions" seed={37} />
        <p className="hn-intro" id="hn-faq-h">
          The ones the box office hears most.
        </p>
      </div>
      <div className="hn-faq-list">
        {FAQ.map((f) => (
          <details key={f.q} className="hn-q">
            <summary>
              <span>{f.q}</span>
              <i aria-hidden />
            </summary>
            <p>{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
