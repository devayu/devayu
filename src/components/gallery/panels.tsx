"use client";

import { useEffect, useState } from "react";

// The two canvases on the gallery wall. Each is a small working composition
// in its movement's grammar, at rest until its room is highlighted, then it
// performs the way that movement moved.

/* ——— Bauhaus: the 1923 poster logic. Parts wait off their marks on a 30°
   rail and slide home, one after another, with a hard stop. ——— */

export function BauhausArt() {
  return (
    <div className="art art-bauhaus" aria-hidden>
      <span className="bh-bar" />
      <svg viewBox="0 0 400 800" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
        {/* local frame: x runs along the rail, y across it */}
        <g transform="translate(200 430) rotate(-30)">
          <rect className="bh-part bh-rail" style={{ ["--d" as string]: 0 }} x="-190" y="-10" width="380" height="20" fill="#161514" />
          <rect className="bh-part" style={{ ["--d" as string]: 1, ["--x" as string]: "-70px" }} x="-150" y="22" width="80" height="80" fill="#D0331F" />
          <circle className="bh-part" style={{ ["--d" as string]: 2, ["--x" as string]: "90px" }} cx="60" cy="-66" r="46" fill="#1E3C8C" />
          <path className="bh-part" style={{ ["--d" as string]: 3, ["--x" as string]: "40px" }} d="M110 18 L156 98 L64 98 Z" fill="#F0B419" />
          <rect className="bh-part" style={{ ["--d" as string]: 4, ["--x" as string]: "-60px" }} x="-60" y="-40" width="170" height="5" fill="#8A8781" />
        </g>
      </svg>
    </div>
  );
}

/* ——— Pop Art: one master print, run off six times. Each pull lays new inks;
   the black key never quite lines up. ——— */

const INKS: [string, string][] = [
  ["#FF5FA2", "#FFD400"],
  ["#2EB4E6", "#E2231A"],
  ["#FFD400", "#1FC3B5"],
  ["#E2231A", "#FF5FA2"],
  ["#1FC3B5", "#FF6A13"],
  ["#FF6A13", "#2EB4E6"],
  ["#A6D608", "#E2231A"],
];

const ReturnKey = ({ fill }: { fill: string }) => (
  <svg viewBox="0 0 100 100" className="block h-full w-full">
    <g className="pp-color">
      <rect x="14" y="14" width="72" height="72" rx="4" fill={fill} />
    </g>
    <g className="pp-key" fill="none" stroke="#111" strokeWidth="5" strokeLinejoin="round" strokeLinecap="round">
      <rect x="14" y="14" width="72" height="72" rx="4" />
      <path d="M66 34 V56 H36" />
      <path d="M44 47 L35 56 L44 65" />
    </g>
  </svg>
);

export function PopArt({ active }: { active: boolean }) {
  const [run, setRun] = useState(0);
  useEffect(() => {
    if (!active) return;
    const next = () => setRun((r) => r + 1);
    const first = window.setTimeout(next, 0); // a fresh pull the moment you arrive
    const id = window.setInterval(next, 1500);
    return () => {
      window.clearTimeout(first);
      window.clearInterval(id);
    };
  }, [active]);

  return (
    <div className="art art-pop" aria-hidden>
      <div className="pp-grid">
        {Array.from({ length: 6 }, (_, i) => {
          const [bg, key] = INKS[(i + run * 2) % INKS.length];
          return (
            <span key={i} className="pp-cell" style={{ background: bg, ["--i" as string]: i }}>
              <ReturnKey fill={key} />
            </span>
          );
        })}
      </div>
      <span key={run} className="pp-squeegee" />
    </div>
  );
}
