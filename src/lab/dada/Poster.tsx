"use client";

import { audio } from "@/lab/audio/manager";
import { useState } from "react";
import { Manicule } from "./art";
import { dice, freshSeed } from "./chance";
import { NIGHT } from "./content";

// The hero is a soirée poster: HUTNACHT in red, overprinted three ways over black type; nonsense
// syllables run across in mixed woodtype; the printed programme lists the evening and links down
// the page. Press the paper (or "cut it up again") and every slip lands somewhere new. Nothing it
// says changes: only where the slips fall.

const SLIPS = ["hut", "hut", "nacht", "brumm", "zinn", "klapp", "ö", "tuba", "ssss", "bim"];
const FACE = ["hn-f-wood", "hn-f-didone", "hn-f-grot", "hn-f-type"];

export default function Poster() {
  const [seed, setSeed] = useState(1916);
  const d = dice(seed);
  const slips = SLIPS.map((s, i) => ({
    s,
    x: d.range(2, 88),
    y: d.range(4, 82),
    r: d.range(-12, 12),
    size: d.next() < 0.25 ? 2.2 : d.next() < 0.5 ? 0.8 : 1.3,
    face: FACE[i % FACE.length],
  }));
  const recut = () => {
    setSeed(freshSeed());
    audio.sfx("tear");
  };

  return (
    <section id="top" className="hn-poster" aria-labelledby="hn-h1">
      <div className="hn-poster-sheet" onClick={recut} role="presentation">
        <span className="hn-big hn-big-1" aria-hidden>
          HUT
          <br />
          NACHT
        </span>
        <span className="hn-big hn-big-2" aria-hidden>
          HUTNACHT
        </span>
        <span className="hn-big hn-big-3" aria-hidden>
          NACHT
        </span>
        <div className="hn-slips" aria-hidden key={seed}>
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
        <div className="hn-bill">
          <h1 id="hn-h1" className="hn-bill-title">
            Hutnacht
          </h1>
          <p className="hn-bill-sub">a festival of sound poems, noise and nonsense</p>
          <p className="hn-bill-when">{NIGHT.when}</p>
          <p className="hn-bill-where">{NIGHT.where}</p>
          <ol className="hn-programme" onClick={(e) => e.stopPropagation()}>
            {[
              ["#order", "tonight's running order, drawn from a hat"],
              ["#acts", "eight acts, none of them sensible"],
              ["#tickets", "tickets, three kinds"],
              ["#telegram", "a telegram, for questions"],
            ].map(([href, label]) => (
              <li key={href}>
                <Manicule className="hn-hand" />
                <a href={href}>{label}</a>
              </li>
            ))}
          </ol>
        </div>
      </div>
      <button type="button" className="hn-btn hn-recut" onClick={recut}>
        cut it up again
      </button>
    </section>
  );
}
