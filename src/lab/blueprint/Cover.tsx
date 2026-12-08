"use client";

import { blueprintFonts } from "./fonts";

// Into the Slow Turn: a sheet of drafting paper is pulled across the portfolio's water in fourteen
// steps, then one red dimension line is drawn across it and labelled 1 : 1. Then the sheet slides
// up off the drawing set like a page being turned.

export const timing = { cover: 1250, reveal: 420 };

export default function Cover({ phase }: { phase: "cover" | "reveal" }) {
  return (
    <div className={`stc ${blueprintFonts}`} data-phase={phase} aria-hidden>
      <style>{CSS}</style>
      <div className="stc-paper" />
      <svg className="stc-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet">
        <path className="stc-dim" d="M300 470 H1300 M300 440 V500 M1300 440 V500 M300 470 l26 -11 M300 470 l26 11 M1300 470 l-26 -11 M1300 470 l-26 11" />
        <text className="stc-t" x="800" y="446" textAnchor="middle">
          1 : 1
        </text>
        <text className="stc-name" x="800" y="560" textAnchor="middle">
          the Slow Turn
        </text>
      </svg>
    </div>
  );
}

const CSS = `
.stc { position: fixed; inset: 0; overflow: hidden; pointer-events: auto; }
.stc-paper { position: absolute; inset: 0; background-color: #F4F6F2;
  background-image: linear-gradient(#A9C2D6 1px, transparent 1px), linear-gradient(90deg, #A9C2D6 1px, transparent 1px), linear-gradient(#D6E3EC 1px, transparent 1px), linear-gradient(90deg, #D6E3EC 1px, transparent 1px);
  background-size: 50px 50px, 50px 50px, 10px 10px, 10px 10px; clip-path: inset(0 100% 0 0); animation: stc-wipe 700ms steps(14, end) forwards; }
@keyframes stc-wipe { to { clip-path: inset(0 0 0 0); } }
.stc-svg { position: absolute; inset: 0; width: 100%; height: 100%; }
.stc-dim { fill: none; stroke: #D2412C; stroke-width: 3; stroke-dasharray: 1400; stroke-dashoffset: 1400; animation: stc-draw 480ms 720ms linear forwards; }
@keyframes stc-draw { to { stroke-dashoffset: 0; } }
.stc-t { font: 600 34px var(--font-mono), monospace; fill: #D2412C; visibility: hidden; animation: stc-show 1ms 1150ms forwards; }
.stc-name { font: 60px var(--font-hand), cursive; fill: #23303C; visibility: hidden; animation: stc-show 1ms 1000ms forwards; }
@keyframes stc-show { to { visibility: visible; } }
.stc[data-phase="reveal"] .stc-paper { clip-path: none; animation: none; }
.stc[data-phase="reveal"] .stc-dim { stroke-dashoffset: 0; animation: none; }
.stc[data-phase="reveal"] .stc-t, .stc[data-phase="reveal"] .stc-name { visibility: visible; animation: none; }
.stc[data-phase="reveal"] { animation: stc-up 420ms steps(8, end) forwards; }
@keyframes stc-up { to { translate: 0 -100%; } }
@media (prefers-reduced-motion: reduce) {
  .stc-paper, .stc-dim, .stc-t, .stc-name { animation: none; clip-path: none; stroke-dashoffset: 0; visibility: visible; }
  .stc[data-phase="reveal"] { animation: none; opacity: 0; }
}
`;
