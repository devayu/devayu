"use client";

import { popFonts } from "./fonts";

// Into Fizzerama!: the portfolio's water breaks up into Ben-Day dots, the dots swell until they
// meet in a flat yellow, and the press pulls two screens over it, a carton's front in flat ink,
// then its black key a few pixels off-register. The shop is revealed by a channel flip: the
// picture rolls in hard steps behind black roll bars and is gone.

export const timing = { cover: 980, reveal: 300 };

export default function Cover({ phase }: { phase: "cover" | "reveal" }) {
  return (
    <div className={`ppc ${popFonts}`} data-phase={phase} aria-hidden>
      <style>{CSS}</style>
      <div className="ppc-roll">
        <div className="ppc-dots" />
        <div className="ppc-ink">
          <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet" className="ppc-art">
            <rect x="20" y="24" width="60" height="56" fill="#FF5FA2" />
            <rect x="20" y="42" width="60" height="18" fill="#E2231A" />
          </svg>
        </div>
        <div className="ppc-key">
          <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet" className="ppc-art" fill="none" stroke="#111" strokeWidth="2.6" strokeLinejoin="round">
            <rect x="20" y="24" width="60" height="56" />
            <path d="M20 24 L30 14 H90 L80 24 M80 80 L90 70 V14" />
            <path d="M20 42 H80 M20 60 H80" />
          </svg>
          <span className="ppc-word">Fizzerama!</span>
        </div>
      </div>
      <span className="ppc-bar ppc-bar-1" />
      <span className="ppc-bar ppc-bar-2" />
      <span className="ppc-rolls" />
    </div>
  );
}

const CSS = `
@property --ppc-r { syntax: "<length>"; inherits: false; initial-value: 0px; }
.ppc { position: fixed; inset: 0; overflow: hidden; pointer-events: auto; }
.ppc-roll { position: absolute; inset: 0; }
.ppc-dots {
  position: absolute; inset: -12px;
  background-image: radial-gradient(circle, #FFD400 var(--ppc-r), transparent calc(var(--ppc-r) + 0.5px));
  background-size: 14px 14px;
  animation: ppc-dots 360ms cubic-bezier(.5,0,.6,1) forwards;
}
.ppc-ink, .ppc-key { position: absolute; inset: 0; display: grid; place-items: center; }
.ppc-ink { clip-path: inset(0 100% 0 0); animation: ppc-pull 420ms 340ms cubic-bezier(.55,0,.35,1) forwards; }
.ppc-key { clip-path: inset(0 100% 0 0); transform: translate(6px, 4px); animation: ppc-pull 420ms 540ms cubic-bezier(.55,0,.35,1) forwards; }
.ppc-art { width: min(64vmin, 600px); height: min(64vmin, 600px); }
.ppc-word {
  position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%) rotate(-4deg);
  font-family: var(--font-ultra), Georgia, serif; white-space: nowrap;
  font-size: min(9.6vmin, 92px); line-height: 1; color: #F4EEDC; text-shadow: 5px 4px 0 #111;
}
.ppc-bar {
  position: absolute; top: -2vh; bottom: -2vh; left: 0; width: 22px; background: #111;
  transform: translateX(-30px); opacity: 0;
}
.ppc-bar-1 { animation: ppc-squeegee 420ms 340ms cubic-bezier(.55,0,.35,1) forwards; }
.ppc-bar-2 { animation: ppc-squeegee 420ms 540ms cubic-bezier(.55,0,.35,1) forwards; }
.ppc-rolls {
  position: absolute; inset: 0; opacity: 0;
  background: repeating-linear-gradient(to bottom, #111 0 7vh, transparent 7vh 19vh);
}
@keyframes ppc-dots { to { --ppc-r: 11px; } }
@keyframes ppc-pull { to { clip-path: inset(0 0 0 0); } }
@keyframes ppc-squeegee {
  0% { opacity: 1; transform: translateX(-30px); }
  96% { opacity: 1; }
  100% { opacity: 0; transform: translateX(calc(100vw + 10px)); }
}
.ppc[data-phase="reveal"] .ppc-dots { --ppc-r: 11px; animation: none; }
.ppc[data-phase="reveal"] .ppc-ink, .ppc[data-phase="reveal"] .ppc-key { clip-path: inset(0 0 0 0); animation: none; }
.ppc[data-phase="reveal"] .ppc-bar { display: none; }
.ppc[data-phase="reveal"] .ppc-roll { animation: ppc-flip 280ms steps(1, end) forwards; }
.ppc[data-phase="reveal"] .ppc-rolls { animation: ppc-bars 280ms steps(1, end) forwards; }
@keyframes ppc-flip {
  0% { transform: translateY(0); clip-path: inset(0 0 0 0); }
  20% { transform: translateY(-14vh); clip-path: inset(0 0 0 0); }
  40% { transform: translateY(31vh); clip-path: inset(10vh 0 12vh 0); }
  60% { transform: translateY(-46vh); clip-path: inset(34vh 0 30vh 0); }
  80% { transform: translateY(0); clip-path: inset(49.5vh 0 49.5vh 0); }
  100% { transform: translateY(0); clip-path: inset(50vh 0 50vh 0); }
}
@keyframes ppc-bars {
  0% { opacity: 1; transform: translateY(0); }
  20% { opacity: 1; transform: translateY(6vh); }
  40% { opacity: 1; transform: translateY(-9vh); }
  60% { opacity: 1; transform: translateY(4vh); }
  80% { opacity: 0; }
  100% { opacity: 0; }
}
`;
