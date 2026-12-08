"use client";

import { useState } from "react";
import CanArt from "./Can";
import { flavours, INK } from "./content";

// The "try it" pieces of the lesson: each one acts out its step, right on the page.

/* ——— 1. Two screens: slide the black one off the colour ——— */

const regWord = (n: number) =>
  n === 0 ? "Lined up exactly: looks like any screen" : n <= 6 ? "A little off: looks printed" : n <= 12 ? "Getting sloppy" : "Way off: looks broken";

export function RegisterDemo() {
  const [n, setN] = useState(4);
  return (
    <div className="pph-reg">
      <div className="pph-reg-sheet" style={{ ["--o" as string]: `${n}px`, ["--o2" as string]: `${Math.round(n * 0.75)}px` }}>
        <span className="pph-mark pph-mark-tl" aria-hidden />
        <span className="pph-mark pph-mark-tr" aria-hidden />
        <span className="pph-mark pph-mark-bl" aria-hidden />
        <span className="pph-mark pph-mark-br" aria-hidden />
        <p className="pph-reg-word" aria-hidden>
          <span className="pph-reg-ink">Fizzerama!</span>
          <span className="pph-reg-key">Fizzerama!</span>
        </p>
        <span className="pph-reg-can" aria-hidden>
          <svg viewBox="0 0 100 100" className="pph-reg-can-ink">
            <path d="M33 24 Q33 17 40 16 H60 Q67 17 67 24 V78 Q67 85 60 86 H40 Q33 85 33 78 Z" fill={INK.pink} />
          </svg>
          <svg viewBox="0 0 100 100" className="pph-reg-can-key" fill="none" stroke="#111" strokeWidth="4.5" strokeLinejoin="round">
            <path d="M33 24 Q33 17 40 16 H60 Q67 17 67 24 V78 Q67 85 60 86 H40 Q33 85 33 78 Z" />
            <path d="M34 25 Q50 30 66 25 M34 77 Q50 82 66 77" />
            <circle cx="50" cy="51" r="10" />
          </svg>
        </span>
      </div>
      <label className="pph-reg-ctl">
        <span className="pph-reg-lab">Move the black screen</span>
        <input type="range" min={0} max={20} step={1} value={n} onChange={(e) => setN(+e.target.value)} aria-valuetext={`${n} pixels off. ${regWord(n)}`} />
        <output className="pph-reg-out" data-ok={n > 0 && n <= 6 ? "" : undefined}>
          <b>{n}px off</b> {regWord(n)}
        </output>
      </label>
    </div>
  );
}

/* ——— 2. One can, more copies: the picture turns into a pattern ——— */

const RUNS = [1, 4, 16, 48];
const GROUNDS = [INK.pink, INK.yellow, INK.cyan, INK.red, INK.lime, INK.orange, INK.turquoise, INK.purple];

export function RepeatDemo() {
  const [n, setN] = useState(1);
  const cols = n === 1 ? 1 : n === 4 ? 2 : n === 16 ? 4 : 8;
  return (
    <div className="pph-rep">
      <div className="pph-rep-run" role="group" aria-label="How many copies">
        {RUNS.map((r) => (
          <button key={r} type="button" aria-pressed={n === r} onClick={() => setN(r)}>
            {r === 1 ? "1 copy" : `${r} copies`}
          </button>
        ))}
      </div>
      <div className="pph-rep-frame" data-n={n}>
        <div className="pph-rep-grid" style={{ ["--cols" as string]: cols }} aria-hidden>
          {Array.from({ length: n }, (_, i) => (
            <span key={i} className="pph-rep-cell" style={{ background: GROUNDS[(i * 5 + Math.floor(i / cols)) % GROUNDS.length] }}>
              <svg viewBox="0 0 100 100" fill={GROUNDS[(i * 3 + 2) % GROUNDS.length]} stroke="#111" strokeWidth="4.5" strokeLinejoin="round">
                <path d="M33 24 Q33 17 40 16 H60 Q67 17 67 24 V78 Q67 85 60 86 H40 Q33 85 33 78 Z" />
                <circle cx="50" cy="51" r="10" fill="none" />
              </svg>
            </span>
          ))}
        </div>
        {n >= 16 && (
          <p className="pph-rep-card">
            <b>Fizzerama!</b>
            <span>Six loud flavours</span>
          </p>
        )}
      </div>
      <p className="pph-rep-say" aria-live="polite">
        {n === 1 ? "One can: it's the subject." : n === 4 ? "Four: still four pictures of a can." : n === 16 ? "Sixteen: it's turning into a pattern." : "Forty-eight: wallpaper. The card in front is what you read."}
      </p>
    </div>
  );
}

/* ——— 3. The same words, on the dots and in a box ——— */

export function DotsDemo() {
  const [close, setClose] = useState(false);
  const line = "Late that night, somebody opened the fridge…";
  return (
    <div className="pph-dots">
      <div className="pph-dots-pair" data-close={close || undefined}>
        <figure className="pph-dots-panel pph-dots-bad">
          <p className="pph-dots-on">{line}</p>
          <figcaption>On the dots: hard work</figcaption>
        </figure>
        <figure className="pph-dots-panel pph-dots-good">
          <p className="pph-dots-box">{line}</p>
          <span className="pph-dots-can" aria-hidden>
            <CanArt flavour={flavours[0]} size="mini" />
          </span>
          <figcaption>In a box: easy</figcaption>
        </figure>
      </div>
      <button type="button" className="pph-btn" aria-pressed={close} onClick={() => setClose((c) => !c)}>
        {close ? "Step back" : "Look closer"}
      </button>
    </div>
  );
}

/* ——— 5. Paper or screen white ——— */

export function PaperDemo() {
  const [white, setWhite] = useState(false);
  return (
    <div className="pph-paper">
      <div className="pph-paper-switch" role="group" aria-label="Page colour">
        <button type="button" aria-pressed={!white} onClick={() => setWhite(false)}>
          Paper
        </button>
        <button type="button" aria-pressed={white} onClick={() => setWhite(true)}>
          Screen white
        </button>
      </div>
      <div className="pph-paper-page" data-white={white || undefined}>
        <p className="pph-paper-h">Six flavours.</p>
        <span className="pph-paper-cans" aria-hidden>
          {flavours.slice(0, 4).map((f) => (
            <CanArt key={f.id} flavour={f} size="mini" />
          ))}
        </span>
        <p className="pph-paper-t">Black cherry up front, a bang of sour at the back. Carbonated water, cane sugar, cherry juice.</p>
      </div>
    </div>
  );
}
