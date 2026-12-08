"use client";

import { cubismFonts } from "./fonts";

// Into Side by Side, the way Duchamp's nude came down the stairs: five planes of ochre, umber and
// grey stepping down a diagonal over the portfolio's water, one every 55ms, each a discrete frame
// (no tweening), the name in stencil on the last. Then they slide apart, each to its own side.

export const timing = { cover: 900, reveal: 440 };

const PLANES = [
  { c: "#C9A15F", x: "-6%", y: "-10%", ox: "-90%", oy: "-40%" },
  { c: "#B8894A", x: "12%", y: "6%", ox: "-60%", oy: "80%" },
  { c: "#5C4128", x: "30%", y: "22%", ox: "90%", oy: "-60%" },
  { c: "#8E8577", x: "48%", y: "38%", ox: "70%", oy: "90%" },
  { c: "#6E7F8C", x: "62%", y: "52%", ox: "100%", oy: "10%" },
];

export default function Cover({ phase }: { phase: "cover" | "reveal" }) {
  return (
    <div className={`tcc ${cubismFonts}`} data-phase={phase} aria-hidden>
      <style>{CSS}</style>
      <span className="tcc-ground" />
      {PLANES.map((p, k) => (
        <span key={k} className="tcc-pl" style={{ background: p.c, left: p.x, top: p.y, ["--ox" as string]: p.ox, ["--oy" as string]: p.oy, ["--k" as string]: k }} />
      ))}
      <span className="tcc-word">SIDE BY SIDE</span>
    </div>
  );
}

const CSS = `
.tcc { position: fixed; inset: 0; overflow: hidden; pointer-events: auto; }
.tcc-ground { position: absolute; inset: 0; background: #E8DCC4; visibility: hidden; animation: tcc-on 1ms 330ms forwards; }
.tcc-pl { position: absolute; width: 56%; height: 74%; visibility: hidden; clip-path: polygon(0 6%, 100% 0, 94% 100%, 4% 94%);
  background-image: repeating-linear-gradient(135deg, rgba(42,38,34,.35) 0 1.5px, transparent 1.5px 7px); background-size: 30% 100%; background-repeat: no-repeat;
  animation: tcc-on 1ms forwards; animation-delay: calc(var(--k) * 55ms); }
@keyframes tcc-on { to { visibility: visible; } }
.tcc-word { position: absolute; inset: 0; display: grid; place-items: center; font-family: var(--font-shoulders), sans-serif; font-weight: 800;
  font-size: min(13vw, 160px); letter-spacing: .08em; color: #F3EEE2; visibility: hidden; animation: tcc-on 1ms 380ms forwards; }
.tcc[data-phase="reveal"] .tcc-ground { display: none; }
.tcc[data-phase="reveal"] .tcc-pl { visibility: visible; animation: none; translate: var(--ox) var(--oy); transition: translate 440ms cubic-bezier(.2,.7,.2,1); }
.tcc[data-phase="reveal"] .tcc-word { visibility: hidden; animation: none; }
@media (prefers-reduced-motion: reduce) {
  .tcc-ground, .tcc-pl, .tcc-word { animation: none; visibility: visible; }
  .tcc[data-phase="reveal"] { opacity: 0; }
  .tcc[data-phase="reveal"] .tcc-pl { transition: none; }
}
`;
