"use client";

import { useEffect, useRef, useState } from "react";
import { ModuleFace } from "./Module";
import type { FinishId, PartId } from "./content";

// The stage, after the 1923 exhibition poster: a diagonal cross, here built from shelf modules,
// with the wordmark running along one arm. The parts assemble along straight rails when you
// arrive (bars, then modules, then type), and moving the pointer across the stage turns the axis
// in fixed 15° steps, like a cam clicking into its notch. Down the right edge, the Dessau façade:
// the name set vertically beside a curtain wall whose cells light one after another.

// [along the axis, across it, width, height] in stage units; dx/dy: the rail it slides in on
type Piece = { k: string; at: [number, number, number, number]; i: number; dx?: number; dy?: number; mod?: [PartId, FinishId]; cls?: string };

const PIECES: Piece[] = [
  { k: "axis", cls: "tb-p-bar tb-p-ink tb-grow-x", at: [-86, -1.6, 172, 3.2], i: 0 },
  { k: "cross", cls: "tb-p-bar tb-p-red tb-grow-y", at: [-30, -44, 3, 88], i: 1 },
  { k: "a", mod: ["double", "vermilion"], at: [-60, -18, 24, 12], i: 2, dx: -30 },
  { k: "b", mod: ["cube", "birch"], at: [-24, -14, 12, 12], i: 3, dy: -30 },
  { k: "c", mod: ["tall", "ultramarine"], at: [-12, -26, 12, 24], i: 4, dy: -30 },
  { k: "d", mod: ["drawer", "cadmium"], at: [0, -14, 12, 12], i: 5, dy: -30 },
  { k: "e", mod: ["bench", "black"], at: [16, -14, 36, 12], i: 6, dx: 30 },
  { k: "f", mod: ["cube", "birch"], at: [16, -26, 12, 12], i: 7, dy: -30 },
  { k: "g", mod: ["door", "black"], at: [-60, 2, 12, 12], i: 8, dy: 30 },
  { k: "dot", cls: "tb-p-circle tb-p-blue", at: [60, -22, 18, 18], i: 9, dx: 30 },
];

const NAME = "teilbar".split("");
const CELLS = 27;
const LIT = new Set([4, 13, 20]);

export default function Stage() {
  const ref = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState(-30);

  useEffect(() => {
    const el = ref.current;
    if (!el || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    let raf = 0;
    let px = 0;
    const move = (e: PointerEvent) => {
      px = e.clientX;
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const r = el.getBoundingClientRect();
        const p = (px - r.left) / r.width;
        setTilt(p < 1 / 3 ? 0 : p < 2 / 3 ? -15 : -30);
      });
    };
    el.addEventListener("pointermove", move);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("pointermove", move);
    };
  }, []);

  return (
    <section id="top" className="tb-stage" aria-labelledby="tb-h1">
      <div ref={ref} className="tb-stage-art" aria-hidden style={{ ["--tilt" as string]: `${tilt}deg` }}>
        <div className="tb-axis">
          {PIECES.map((p) => (
            <span
              key={p.k}
              className={`tb-p ${p.cls ?? "tb-p-mod"}`}
              style={{
                ["--x" as string]: p.at[0],
                ["--y" as string]: p.at[1],
                ["--w" as string]: p.at[2],
                ["--h" as string]: p.at[3],
                ["--i" as string]: p.i,
                ["--dx" as string]: p.dx ?? 0,
                ["--dy" as string]: p.dy ?? 0,
              }}
            >
              {p.mod && <ModuleFace part={p.mod[0]} finish={p.mod[1]} />}
            </span>
          ))}
          <span className="tb-p tb-p-type" style={{ ["--x" as string]: -26, ["--y" as string]: 4, ["--i" as string]: 10 }}>
            teilbar
          </span>
          <span className="tb-p tb-p-type tb-p-type-s" style={{ ["--x" as string]: -26, ["--y" as string]: 18, ["--i" as string]: 11 }}>
            möbel aus teilen · furniture from parts
          </span>
        </div>
        <div className="tb-dessau">
          <span className="tb-dessau-word">
            {NAME.map((l, i) => (
              <span key={i} style={{ ["--i" as string]: i }}>
                {l}
              </span>
            ))}
          </span>
          <span className="tb-cells">
            {Array.from({ length: CELLS }, (_, i) => (
              <span key={i} data-lit={LIT.has(i) || undefined} style={{ ["--i" as string]: i }} />
            ))}
          </span>
        </div>
      </div>
      <div className="tb-stage-copy">
        <h1 id="tb-h1" className="tb-h1">
          a shelf is a kit of parts.
        </h1>
        <p className="tb-lead">Six modules, one 36 cm grid, five finishes. Stack them into whatever the wall needs, then take them apart and stack them again.</p>
        <a href="#build" className="tb-btn">
          build a shelf
        </a>
      </div>
    </section>
  );
}
