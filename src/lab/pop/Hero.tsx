"use client";

import { useRef } from "react";
import CartonBox from "./CartonBox";
import { cartons, INK, RATING } from "./content";

// The billboard: one can, run off forty-eight times as a serial print. Two screens make it, the
// way a silkscreen does: every flat ink first, then the black key, pulled 120ms later and landing
// off-register. Pasted over the run: the word block, and the Variety Six, big, leaning toward
// your pointer. Your pointer also nudges the key screen.

const PAIRS: [string, string][] = [
  [INK.pink, INK.yellow],
  [INK.cyan, INK.red],
  [INK.yellow, INK.turquoise],
  [INK.red, INK.pink],
  [INK.turquoise, INK.orange],
  [INK.orange, INK.cyan],
  [INK.lime, INK.red],
  [INK.yellow, INK.pink],
  [INK.blue, INK.yellow],
  [INK.pink, INK.lime],
  [INK.cyan, INK.yellow],
];

const CELLS = 48;
const pairFor = (i: number) => PAIRS[(i * 7 + Math.floor(i / 8) * 3) % PAIRS.length];

// a soda can, drawn as a print: the body with its rounded shoulders, the lid's rim, a ring-pull,
// and a round label
const CAN_INK = (
  <>
    <path d="M33 24 Q33 17 40 16 H60 Q67 17 67 24 V78 Q67 85 60 86 H40 Q33 85 33 78 Z" />
  </>
);
const CAN_KEY = (
  <>
    <path d="M33 24 Q33 17 40 16 H60 Q67 17 67 24 V78 Q67 85 60 86 H40 Q33 85 33 78 Z" />
    <path d="M34 25 Q50 30 66 25 M34 77 Q50 82 66 77" />
    <circle cx="50" cy="51" r="10" />
    <path d="M45 12 Q50 9 55 12" />
  </>
);

const variety = cartons[0];

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const raf = useRef(0);

  const nudge = (x: number, y: number) => {
    cancelAnimationFrame(raf.current);
    raf.current = requestAnimationFrame(() => {
      const el = ref.current;
      if (!el) return;
      // quantised to whole pixels: a screen moves in hard steps, not a glide
      el.style.setProperty("--kx", `${Math.round(x * 6)}px`);
      el.style.setProperty("--ky", `${Math.round(y * 5)}px`);
    });
  };

  return (
    <section
      ref={ref}
      id="top"
      className="pp-hero"
      aria-labelledby="pp-hero-h"
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        nudge(((e.clientX - r.left) / r.width) * 2 - 1, ((e.clientY - r.top) / r.height) * 2 - 1);
      }}
      onPointerLeave={() => nudge(0, 0)}
    >
      <div className="pp-hero-print" aria-hidden>
        {/* screen one: the flat inks */}
        <div className="pp-hero-screen pp-hero-ink">
          {Array.from({ length: CELLS }, (_, i) => {
            const [ground, fill] = pairFor(i);
            return (
              <span key={i} className="pp-hero-cell" style={{ background: ground }}>
                <svg viewBox="0 0 100 100" fill={fill}>
                  {CAN_INK}
                </svg>
              </span>
            );
          })}
        </div>
        {/* screen two: the black key */}
        <div className="pp-hero-screen pp-hero-key">
          {Array.from({ length: CELLS }, (_, i) => (
            <span key={i} className="pp-hero-cell">
              <svg viewBox="0 0 100 100" fill="none" stroke="#111" strokeWidth="4.5" strokeLinejoin="round" strokeLinecap="round">
                {CAN_KEY}
              </svg>
            </span>
          ))}
        </div>
        <span className="pp-hero-squeegee" />
        <span className="pp-hero-squeegee pp-hero-squeegee-2" />
      </div>

      {/* the word block, pasted over the run like a billboard sheet */}
      <div className="pp-word" aria-hidden>
        <div className="pp-word-grid">
          <span className="pp-word-l">F</span>
          <span className="pp-word-l pp-word-tilt">I</span>
          <span className="pp-word-l">Z</span>
          <span className="pp-word-l">Z</span>
        </div>
      </div>

      <div className="pp-hero-card">
        <p className="pp-hero-eyebrow">The loud little soda</p>
        <h1 id="pp-hero-h" className="pp-hero-logo">
          Fizzerama!
        </h1>
        <p className="pp-hero-card-line">Real fruit soda in six loud flavours.</p>
        <p className="pp-hero-ctas">
          <a href="#packs" className="pp-hero-cta">
            Shop variety packs
          </a>
          <a href="#find" className="pp-hero-cta pp-hero-cta-2">
            Find a store
          </a>
        </p>
        <p className="pp-hero-rating">
          <span className="pp-stars" aria-hidden>
            ★★★★★
          </span>{" "}
          {RATING.score} from {RATING.count} reviews
        </p>
      </div>

      <div className="pp-hero-carton">
        <CartonBox
          variant="hero"
          name={variety.name}
          strap={variety.strap}
          inks={variety.inks}
          cans={variety.cans}
          label={`${variety.name} carton. Turn it to read the back of the pack.`}
        />
      </div>
    </section>
  );
}
