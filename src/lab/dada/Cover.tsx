"use client";

import { Rotorelief } from "./art";
import { dadaFonts } from "./fonts";

// Into Hat Night: the portfolio's water opens into a paper card in stepped frames, a Rotorelief
// spins up on it at 33 rpm, and the name is stamped across. Then the card is torn in two down one
// ragged line and the halves are pulled apart, frame by frame, like cut paper.

export const timing = { cover: 1500, reveal: 600 };

const TEAR = "52% 0,47% 14%,54% 29%,46% 45%,53% 61%,47% 78%,52% 100%";

export default function Cover({ phase }: { phase: "cover" | "reveal" }) {
  return (
    <div className={`hnc ${dadaFonts}`} data-phase={phase} aria-hidden>
      <style>{CSS}</style>
      <div className="hnc-half hnc-l">
        <div className="hnc-card">
          <Rotorelief className="hnc-disc" />
          <span className="hnc-name">Hat Night</span>
        </div>
      </div>
      <div className="hnc-half hnc-r">
        <div className="hnc-card">
          <Rotorelief className="hnc-disc" />
          <span className="hnc-name">Hat Night</span>
        </div>
      </div>
    </div>
  );
}

const CSS = `
.hnc { position: fixed; inset: 0; overflow: hidden; pointer-events: auto; }
.hnc-half { position: absolute; inset: 0; }
.hnc-l { clip-path: polygon(0 0, ${TEAR}, 0 100%); }
.hnc-r { clip-path: polygon(${TEAR}, 100% 100%, 100% 0); }
.hnc-card { position: absolute; inset: 0; display: grid; place-items: center; background: #EDE6D3; clip-path: circle(0% at 50% 50%); animation: hnc-open 700ms steps(8, end) forwards; }
@keyframes hnc-open { to { clip-path: circle(75% at 50% 50%); } }
.hnc-disc { width: min(58vmin, 420px); height: min(58vmin, 420px); animation: hnc-spin 1.8s linear infinite; }
@keyframes hnc-spin { to { rotate: 360deg; } }
.hnc-name { position: absolute; left: 50%; top: 50%; translate: -50% -50%; rotate: -8deg; visibility: hidden; animation: hnc-stamp 1ms 900ms forwards;
  font-family: var(--font-holtwood), serif; font-size: min(11vmin, 120px); color: #D22B1F; letter-spacing: .02em; mix-blend-mode: multiply; }
@keyframes hnc-stamp { to { visibility: visible; } }
.hnc[data-phase="reveal"] .hnc-card { clip-path: circle(75% at 50% 50%); animation: none; }
.hnc[data-phase="reveal"] .hnc-name { visibility: visible; animation: none; }
.hnc[data-phase="reveal"] .hnc-l { animation: hnc-pl 600ms steps(6, end) forwards; }
.hnc[data-phase="reveal"] .hnc-r { animation: hnc-pr 600ms steps(6, end) forwards; }
@keyframes hnc-pl { to { translate: -62% 4%; rotate: -6deg; } }
@keyframes hnc-pr { to { translate: 62% -4%; rotate: 5deg; } }
@media (prefers-reduced-motion: reduce) {
  .hnc-card { animation: none; clip-path: none; }
  .hnc-disc { animation: none; }
  .hnc-name { animation: none; visibility: visible; }
  .hnc[data-phase="reveal"] { opacity: 0; }
  .hnc[data-phase="reveal"] .hnc-l, .hnc[data-phase="reveal"] .hnc-r { animation: none; }
}
`;
