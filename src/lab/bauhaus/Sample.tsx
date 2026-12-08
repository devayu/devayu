"use client";

import { audio } from "@/lab/audio/manager";
import { useState } from "react";
import { finishes, type FinishId } from "./content";

// Order a sample, after Marianne Brandt's tea infuser: a hemisphere on a cross base. Each finish
// is a chip beside the bowl; pressing one hinges the disc lid up 20° on its pivot (120ms up, 180ms
// down, linear) and a red square marks it engaged. Nothing ships: the note says so.

export default function Sample() {
  const [picked, setPicked] = useState<FinishId | null>(null);
  const [lift, setLift] = useState(false);

  return (
    <section id="sample" className="tb-sample" data-reveal aria-labelledby="tb-sample-h">
      <div className="tb-head">
        <span className="tb-num" aria-hidden>
          4
        </span>
        <h2 id="tb-sample-h" className="tb-h2">
          order a sample
        </h2>
        <p className="tb-intro">Not sure about a colour? Pick a finish and we post you a square of it, 36 by 36 mm.</p>
      </div>
      <div className="tb-sample-body">
        <svg className="tb-infuser" viewBox="0 0 320 240" aria-hidden data-lift={lift || undefined}>
          {/* the cross foot: two bars, one seen end on */}
          <rect x="88" y="196" width="144" height="10" fill="#161514" />
          <rect x="154" y="186" width="12" height="28" fill="#161514" />
          {/* the hemisphere, nickel silver */}
          <path d="M70 96 A90 90 0 0 0 250 96 Z" fill="#B9B4AA" stroke="#161514" strokeWidth="4" />
          <path d="M96 120 A64 64 0 0 0 150 170" fill="none" stroke="#EDE7D9" strokeWidth="4" />
          {/* the disc lid on its pivot, with its ebony knob */}
          <g className="tb-lid">
            <rect x="70" y="84" width="180" height="10" fill="#161514" />
            <circle cx="160" cy="70" r="13" fill="#161514" />
            <rect x="156" y="74" width="8" height="12" fill="#161514" />
          </g>
          <circle cx="74" cy="89" r="6" fill="#D0331F" />
          {picked ? <rect x="262" y="58" width="24" height="24" fill="#D0331F" /> : null}
        </svg>
        <div className="tb-sample-pick">
          <div className="tb-finishes tb-finishes-big" role="radiogroup" aria-label="Sample finish">
            {finishes.map((f) => (
              <button
                key={f.id}
                type="button"
                role="radio"
                aria-checked={picked === f.id}
                className="tb-finish"
                style={{ ["--c" as string]: f.color }}
                onClick={() => {
                  setPicked(f.id);
                  setLift(true);
                  audio.sfx("click");
                  window.setTimeout(() => setLift(false), 420);
                }}
              >
                <span className="sr-only">{f.name}</span>
              </button>
            ))}
          </div>
          <p className="tb-sample-note" aria-live="polite">
            {picked
              ? `A square of ${finishes.find((f) => f.id === picked)!.name} is on its way. Not really: teilbar isn't a real company, so nothing is posted and nothing is charged.`
              : "Pick a finish."}
          </p>
        </div>
      </div>
    </section>
  );
}
