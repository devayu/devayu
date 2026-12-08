"use client";

import { useEffect, useState } from "react";
import { StillLife } from "./Drawings";
import { ANNOUNCEMENTS, RATING } from "./content";

// The top of the shop, laid out the way real furniture brands lay theirs out: the offers strip,
// the hero (one line of belief, one line of what's for sale, two buttons, the score), and then
// "how it works" with the guarantees. The hero's picture is the catalogue's own: the products
// drawn plainly, standing on one floor line, the lamp's light the only warm thing in it.

export function Announce() {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setInterval(() => setI((n) => (n + 1) % ANNOUNCEMENTS.length), 4500);
    return () => window.clearInterval(t);
  }, []);
  return (
    <div className="pl-offers" role="region" aria-label="Offers">
      <ul className="pl-offers-wide">
        {ANNOUNCEMENTS.map((a) => (
          <li key={a}>{a}</li>
        ))}
      </ul>
      <p key={i} className="pl-offers-one">
        {ANNOUNCEMENTS[i]}
      </p>
    </div>
  );
}

export function Hero() {
  return (
    <section id="top" className="pl-hero" aria-labelledby="pl-h1">
      <div className="pl-hero-copy">
        <p className="pl-label">drawn in the workshop · made by machine</p>
        <h1 id="pl-h1" className="pl-h1">
          good things for every home.
        </h1>
        <p className="pl-lead">
          A chair, a stool, two lamps, four tables and a teapot. Each one drawn once, carefully, then made well by machine, so it
          costs what an everyday thing should.
        </p>
        <p className="pl-hero-ctas">
          <a href="#catalogue" className="pl-btn pl-btn-act">
            shop the catalogue
          </a>
          <a href="#chair" className="pl-btn pl-btn-line">
            build your chair
          </a>
        </p>
        <p className="pl-hero-score">
          <span className="pl-stars" aria-hidden>
            ■■■■■
          </span>{" "}
          {RATING.score} from {RATING.count} reviews
        </p>
      </div>
      <div className="pl-hero-still">
        <StillLife lamp="glass" />
      </div>
    </section>
  );
}

const STEPS = [
  { n: "01", t: "choose", d: "Pick from the catalogue, or build your chair: frame, seat, arms. The price and the size update as you go." },
  { n: "02", t: "we make it", d: "Most things are made when you order them, in one to four weeks. Every page tells you how long." },
  { n: "03", t: "keep it for life", d: "Ten years on every frame, and spare parts for everything we've ever made. Seats, shades, glass, screws." },
];

const PROMISES = ["free delivery over €200", "30 days to change your mind", "10-year guarantee on frames", "spare parts, forever"];

export function HowItWorks() {
  return (
    <section className="pl-how" aria-labelledby="pl-how-h">
      <h2 id="pl-how-h" className="pl-h3">
        how it works
      </h2>
      <ol className="pl-how-steps">
        {STEPS.map((s) => (
          <li key={s.n}>
            <span className="pl-how-n">{s.n}</span>
            <span className="pl-how-t">{s.t}</span>
            <span className="pl-how-d">{s.d}</span>
          </li>
        ))}
      </ol>
      <ul className="pl-promises" aria-label="Our promises">
        {PROMISES.map((p) => (
          <li key={p}>{p}</li>
        ))}
      </ul>
    </section>
  );
}
