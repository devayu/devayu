"use client";

import { audio } from "@/lab/audio/manager";
import { useState } from "react";
import { dice, freshSeed } from "./chance";
import { NIGHT } from "./content";

// The front page of a venue's site: on the left, in plain type, what Hat Night is, when the next
// one is, where, what it costs and a tickets button. On the right, the soirée poster as the
// picture: HAT NIGHT in red woodtype with nonsense syllables scattered over it. Press the poster
// (or "cut it up again") and every slip lands somewhere new. The facts never move.

const SLIPS = ["hat", "hat", "night", "brumm", "zinn", "klapp", "ö", "tuba", "ssss", "bim"];
const FACE = ["hn-f-wood", "hn-f-didone", "hn-f-grot", "hn-f-type"];

export default function Poster() {
  const [seed, setSeed] = useState(1916);
  const d = dice(seed);
  const slips = SLIPS.map((s, i) => ({
    s,
    x: d.range(4, 80),
    y: d.range(38, 86),
    r: d.range(-12, 12),
    size: d.next() < 0.25 ? 1.9 : d.next() < 0.5 ? 0.8 : 1.2,
    face: FACE[i % FACE.length],
  }));
  const recut = () => {
    setSeed(freshSeed());
    audio.sfx("tear");
  };

  return (
    <section id="top" className="hn-hero" aria-labelledby="hn-h1">
      <div className="hn-hero-copy">
        <p className="hn-kicker">a cabaret · every friday · since 2019</p>
        <h1 id="hn-h1" className="hn-hero-title">
          Hat Night
        </h1>
        <p className="hn-hero-lead">
          A night of sound poems, noise music and strange little performances. Eight short acts, three hours, and nobody knows the
          order: it&apos;s drawn from a hat on stage.
        </p>
        <dl className="hn-facts">
          <div>
            <dt>next night</dt>
            <dd>
              Friday 11 December <span className="hn-status hn-status-few">few tickets left</span>
            </dd>
          </div>
          <div>
            <dt>times</dt>
            <dd>doors 20.00 · first act 20.30 · ends about 23.30</dd>
          </div>
          <div>
            <dt>where</dt>
            <dd>{NIGHT.where} · tram 4 to Depot</dd>
          </div>
          <div>
            <dt>tickets</dt>
            <dd>from €12 · €6 pay-what-you-can · 18+</dd>
          </div>
        </dl>
        <p className="hn-hero-ctas">
          <a href="#tickets" className="hn-btn hn-btn-red">
            get tickets for friday
          </a>
          <a href="#new" className="hn-btn">
            first time? start here
          </a>
        </p>
      </div>

      <div className="hn-hero-art">
        <div className="hn-poster-sheet" onClick={recut} role="presentation" aria-hidden>
          <span className="hn-big hn-big-1">
            HAT
            <br />
            NIGHT
          </span>
          <span className="hn-big hn-big-3">fridays</span>
          <div className="hn-slips" key={seed}>
            {slips.map((sl, i) => (
              <span
                key={i}
                className={`hn-slip ${sl.face}`}
                style={{ left: `${sl.x}%`, top: `${sl.y}%`, rotate: `${sl.r}deg`, fontSize: `${sl.size}em`, ["--i" as string]: i }}
              >
                {sl.s}
              </span>
            ))}
          </div>
        </div>
        <button type="button" className="hn-btn hn-recut" onClick={recut}>
          cut the poster up again
        </button>
      </div>
    </section>
  );
}
