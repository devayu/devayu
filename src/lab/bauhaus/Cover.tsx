"use client";

import { bauhausFonts } from "./fonts";

// Into teilbar: the portfolio's water sets into a grid, square by square, each one turning to
// paper in a diagonal sweep. A Triadic Ballet figure (disc, cone, a bar for arms) tumbles across
// in four 90° steps and the wordmark lands on a red bar. Then the paper parts along a diagonal
// rail and the shop is there.

export const timing = { cover: 1300, reveal: 420 };

const COLS = 12;
const ROWS = 7;

export default function Cover({ phase }: { phase: "cover" | "reveal" }) {
  return (
    <div className={`tbc ${bauhausFonts}`} data-phase={phase} aria-hidden>
      <style>{CSS}</style>
      <div className="tbc-cells">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} style={{ ["--d" as string]: ((i % COLS) + Math.floor(i / COLS)) * 32 }} />
        ))}
      </div>
      <svg className="tbc-fig" viewBox="0 0 100 100">
        <circle cx="50" cy="26" r="16" fill="#F0B419" stroke="#161514" strokeWidth="3" />
        <path d="M50 42 L72 92 H28 Z" fill="#D0331F" stroke="#161514" strokeWidth="3" />
        <rect x="18" y="48" width="64" height="8" fill="#161514" />
      </svg>
      <div className="tbc-mark">
        <span className="tbc-bar" />
        <span className="tbc-word">teilbar</span>
      </div>
    </div>
  );
}

const CSS = `
.tbc { position: fixed; inset: 0; overflow: hidden; pointer-events: auto; }
.tbc-cells { position: absolute; inset: 0; display: grid; grid-template-columns: repeat(${COLS}, 1fr); grid-template-rows: repeat(${ROWS}, 1fr); }
.tbc-cells span { background: #EDE7D9; scale: 0; animation: tbc-cell 160ms cubic-bezier(.7,0,.2,1) forwards; animation-delay: calc(var(--d) * 1ms); }
@keyframes tbc-cell { to { scale: 1.02; } }
.tbc-fig { position: absolute; top: 30%; left: -24vmin; width: 22vmin; height: 22vmin; animation: tbc-tumble 640ms steps(4, end) 560ms forwards; }
@keyframes tbc-tumble { from { translate: 0 0; rotate: 0deg; } to { translate: calc(100vw + 30vmin) 0; rotate: 360deg; } }
.tbc-mark { position: absolute; left: 8vw; bottom: 14vh; display: flex; align-items: center; gap: 2.4vmin; visibility: hidden; animation: tbc-show 1ms 1000ms forwards; }
.tbc-bar { width: 2.4vmin; height: 16vmin; background: #D0331F; }
.tbc-word { font-family: var(--font-archivo), Arial, sans-serif; font-stretch: 125%; font-weight: 800; font-size: min(14vmin, 150px); line-height: 1; color: #161514; letter-spacing: -.01em; }
@keyframes tbc-show { to { visibility: visible; } }
.tbc[data-phase="reveal"] .tbc-cells span { scale: 1.02; animation: none; }
.tbc[data-phase="reveal"] .tbc-fig { display: none; }
.tbc[data-phase="reveal"] .tbc-mark { visibility: visible; animation: none; }
.tbc[data-phase="reveal"] { animation: tbc-part 420ms cubic-bezier(.7,0,.2,1) forwards; }
@keyframes tbc-part {
  from { clip-path: polygon(0 0, 100% 0, 100% 100%, 0 100%); }
  to { clip-path: polygon(100% 0, 100% 0, 100% 0, 100% 0); }
}
@media (prefers-reduced-motion: reduce) {
  .tbc-cells span { animation: none; scale: 1.02; }
  .tbc-fig { display: none; }
  .tbc-mark { animation: none; visibility: visible; }
  .tbc[data-phase="reveal"] { animation: none; opacity: 0; }
}
`;
