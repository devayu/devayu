"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { FLOORS, TWIST } from "./content";
import Drawing from "./Drawing";
import { WordsSwitch, useWords } from "./words";

// How the Slow Turn is made, as one drawing sheet you revise. Real drawing sets keep a revision
// block: every change gets a letter, a cloud drawn round it on the sheet, and a line saying what
// changed and why. This sheet's revisions are the real story, A to E: a desk lamp, a tower, the
// turn, the red measurements, the small words. Pick a revision and the sheet redraws to it, a
// cloud marks what changed, and its row opens with what I took from Thing Explainer (or from real
// drawings and towers), the rule it became, and something to try on the sheet itself.
// Voice: first person, Ayush to the visitor. Plain words.

type Rev = "A" | "B" | "C" | "D" | "E";
const REVS: { rev: Rev; what: { s: string; b: string }; noticed: string; rule: string; tryIt: string }[] = [
  {
    rev: "A",
    what: { s: "first sketch: a desk lamp", b: "concept sketch: desk lamp" },
    noticed:
      "Thing Explainer draws a whole machine (a rocket, a lifting room, a food-heating radio box) and names every part of it. I started the same way, with the thing on my desk: a lamp.",
    rule: "Too small. A lamp has three or four things to measure. A drawing set needs hundreds, or there's nothing to explain.",
    tryIt: "Count the measurements on the lamp.",
  },
  {
    rev: "B",
    what: { s: "made it a tall house, floors on a wide bottom", b: "tower: 42 storeys on a podium" },
    noticed: "Thing Explainer's one fold-out page is a tall building, the \"sky toucher\". A tall thing is mostly measurements: one floor after another.",
    rule: "So the Slow Turn is a tower, and every drawing of it on the site (3D, pulled apart, from the front, from above) is worked out from one model of the building, so they always agree.",
    tryIt: "Add floors and watch the measurements pile up.",
  },
  {
    rev: "C",
    what: { s: "turned every floor a little more than the one below", b: "twist: 45° over 42 storeys" },
    noticed: "Real towers turn. The Shanghai Tower turns about 1° a floor; Cayan Tower in Dubai turns 1.2°.",
    rule: "So the Slow Turn turns 45° from bottom to top, about 1.07° a floor: gentle, and like a real building. It gives the drawing its shape, and every home looks out a different way.",
    tryIt: "Turn it more or less, and compare it with the real ones.",
  },
  {
    rev: "D",
    what: { s: "measured everything in red", b: "dimensions layer, red" },
    noticed: "Technical drawings put their measurements on top of the drawing, as their own layer of lines, arrows and numbers.",
    rule: "So one colour, red, is for every length, width and height. You can read the building, or just the numbers. None of them is typed in: each is worked out from the model.",
    tryIt: "Switch the measurements off and on.",
  },
  {
    rev: "E",
    what: { s: "named every part in small words", b: "labels in plain English (Up Goer Five rule)" },
    noticed:
      "Thing Explainer explains everything in the ten hundred words people use most: a lift is a lifting room, a jet engine is a sky boat pusher. Some readers found that too much like baby talk.",
    rule: "So every part here has a small-words name first (\"the hard middle part with the lifts\") and its building word one press away (\"core\"), on every page.",
    tryIt: "Switch the words. The switch at the top of the page does the same, everywhere.",
  },
];

// where the cloud goes for each revision, in % of the drawing area
const CLOUD: Record<Rev, [number, number, number, number]> = {
  A: [18, 18, 64, 66],
  B: [24, 4, 44, 90],
  C: [26, 4, 38, 46],
  D: [2, 10, 26, 84],
  E: [52, 6, 46, 86],
};

/** a revision cloud: scallops round a rectangle */
function Cloud({ at }: { at: [number, number, number, number] }) {
  const [x, y, w, h] = at;
  const s = 4;
  const nx = Math.max(2, Math.round(w / s));
  const ny = Math.max(2, Math.round(h / s));
  const dx = w / nx;
  const dy = h / ny;
  let d = `M${x} ${y}`;
  for (let i = 0; i < nx; i++) d += ` a${dx / 2} ${dx / 2} 0 0 1 ${dx} 0`;
  for (let i = 0; i < ny; i++) d += ` a${dy / 2} ${dy / 2} 0 0 1 0 ${dy}`;
  for (let i = 0; i < nx; i++) d += ` a${dx / 2} ${dx / 2} 0 0 1 ${-dx} 0`;
  for (let i = 0; i < ny; i++) d += ` a${dy / 2} ${dy / 2} 0 0 1 0 ${-dy}`;
  return (
    <svg className="sth-cloud" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
      <path d={`${d} Z`} vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

function Lamp({ counted }: { counted: boolean }) {
  return (
    <svg viewBox="0 0 200 200" className="sth-lamp" role="img" aria-label="A desk lamp on a bendy arm, with four measurements">
      <ellipse cx="70" cy="170" rx="34" ry="8" fill="none" stroke="#23303c" strokeWidth="2.5" />
      <path d="M70 162 L96 92 L150 116" fill="none" stroke="#23303c" strokeWidth="2.5" />
      <path d="M140 110 L176 140 L152 152 Z" fill="none" stroke="#23303c" strokeWidth="2.5" />
      <g className="sth-dim">
        <path d="M24 170 V92 M20 170 H28 M20 92 H28" />
        <text x="12" y="134">
          32
        </text>
        <path d="M36 186 H104 M36 182 V190 M104 182 V190" />
        <text x="62" y="198">
          18
        </text>
        <path d="M100 80 L150 100" />
        <text x="118" y="82">
          25
        </text>
        <path d="M180 132 L160 156" />
        <text x="182" y="152">
          12
        </text>
      </g>
      {counted &&
        [
          [24, 120],
          [70, 186],
          [125, 90],
          [170, 144],
        ].map(([cx, cy], i) => (
          <g key={i} className="sth-count">
            <circle cx={cx} cy={cy} r="9" />
            <text x={cx} y={cy + 4}>
              {i + 1}
            </text>
          </g>
        ))}
    </svg>
  );
}

export default function Lesson() {
  const { w, big } = useWords();
  const [at, setAt] = useState(0);
  const [issued, setIssued] = useState(false);
  const [counted, setCounted] = useState(false);
  const [floors, setFloors] = useState(12);
  const [twist, setTwist] = useState(TWIST);
  const [dims, setDims] = useState(true);
  const r = REVS[at];
  const sheetRef = useRef<HTMLDivElement>(null);
  const moved = useRef(false);

  // after "next", bring the newly opened revision up to just under the drawing (which stays pinned
  // on phones), so nobody has to scroll back to find where they are
  useEffect(() => {
    if (!moved.current) return;
    moved.current = false;
    const root = sheetRef.current;
    const row = root?.querySelector<HTMLElement>(issued ? ".sth-end" : ".sth-revs li[data-open]");
    const draw = root?.querySelector<HTMLElement>(".sth-draw");
    if (!row || !draw) return;
    const pinned = getComputedStyle(draw).position === "sticky";
    const nav = document.querySelector(".st-nav")?.getBoundingClientRect().bottom ?? 0;
    const under = pinned ? nav + draw.offsetHeight : nav;
    const top = row.getBoundingClientRect().top;
    if (top < under || top > innerHeight * 0.55) {
      const smooth = !matchMedia("(prefers-reduced-motion: reduce)").matches;
      scrollBy({ top: top - under - 8, behavior: smooth ? "smooth" : "auto" });
    }
  }, [at, issued]);

  // what the sheet shows at each revision
  const sheet = (() => {
    if (r.rev === "A") return <Lamp counted={counted} />;
    if (r.rev === "B") return <Drawing floors={floors} twist={0} yaw={-30} pitch={14} labels={false} big={big} title={`A tower of ${floors} floors on a wide bottom, measured`} />;
    if (r.rev === "C") return <Drawing floors={FLOORS} twist={twist} yaw={-30} pitch={14} labels={false} big={big} title={`The tower turning ${twist} degrees from bottom to top`} />;
    if (r.rev === "D") return <Drawing floors={FLOORS} twist={TWIST} yaw={-30} pitch={14} labels={false} dims={dims} big={big} title={dims ? "The tower with its measurements in red" : "The tower without its measurements"} />;
    return <Drawing floors={FLOORS} twist={TWIST} yaw={-30} pitch={14} labels dims big={big} title="The tower with every part named" />;
  })();

  const control = (() => {
    if (r.rev === "A")
      return (
        <button type="button" className="st-btn" aria-pressed={counted} onClick={() => setCounted((c) => !c)}>
          {counted ? "four. that's all." : "count the measurements"}
        </button>
      );
    if (r.rev === "B")
      return (
        <label className="sth-slide">
          <span>
            {floors} {w("floors", "storeys")} · {w("about", "approx.")} {floors * 3 + 6} {w("things to measure", "dimensions")}
          </span>
          <input type="range" min={1} max={FLOORS} value={floors} onChange={(e) => setFloors(+e.target.value)} />
        </label>
      );
    if (r.rev === "C")
      return (
        <label className="sth-slide">
          <span>
            {twist}° {w("in all", "total")} · {(twist / FLOORS).toFixed(2)}° {w("a floor", "per storey")}
          </span>
          <input type="range" min={0} max={90} value={twist} onChange={(e) => setTwist(+e.target.value)} />
          <small>
            {twist / FLOORS > 1.25
              ? "more than Cayan Tower's 1.2° a floor: a real tower can, but it gets hard to build"
              : twist / FLOORS >= 0.9
                ? "about as much as the Shanghai Tower (about 1°) and Cayan Tower (1.2°)"
                : twist === 0
                  ? "no turn: just a box"
                  : "gentler than the real twisting towers"}
          </small>
        </label>
      );
    if (r.rev === "D")
      return (
        <button type="button" className="st-btn" aria-pressed={dims} onClick={() => setDims((d) => !d)}>
          {dims ? w("measurements: on", "dimensions: on") : w("measurements: off", "dimensions: off")}
        </button>
      );
    return <WordsSwitch />;
  })();

  return (
    <div className="sth">
      <header className="sth-q">
        <p className="st-sheetno">how the Slow Turn is made</p>
        <h1 className="st-h1 sth-q-h">can you explain a whole tower in the words everyone uses?</h1>
        <p className="sth-story">
          The idea came from Thing Explainer, Randall Munroe&apos;s book of big drawings where every part of a machine is named in the
          ten hundred words people use most. I wanted to make a website like one of its pages: a tall building, drawn and measured
          properly, explained so anyone can follow.
        </p>
        <p className="sth-story">
          Like any drawing set, this sheet keeps a list of what changed and why. Step through the revisions: the sheet redraws, and a
          cloud marks what changed.
        </p>
      </header>

      <div className="sth-sheet" ref={sheetRef}>
        <div className="sth-draw">
          <div className="sth-art" data-rev={r.rev}>
            {sheet}
            {!issued && <Cloud at={CLOUD[r.rev]} />}
            {!issued && <span className="sth-delta" style={{ left: `${CLOUD[r.rev][0] + CLOUD[r.rev][2] - 3}%`, top: `${CLOUD[r.rev][1] - 2}%` }}>{r.rev}</span>}
            {issued && <span className="sth-issued">issued</span>}
          </div>
          <div className="sth-title">
            <span>
              <small>drawing</small>how the Slow Turn was made
            </span>
            <span>
              <small>drawn by</small>Ayush Maurya
            </span>
            <span>
              <small>rev</small>
              {issued ? "E, issued" : r.rev}
            </span>
            <span>
              <small>status</small>
              {issued ? "issued" : "in progress"}
            </span>
          </div>
        </div>

        <div className="sth-block">
          <p className="sth-block-h">
            <span>rev</span>
            <span>{w("what changed", "description")}</span>
          </p>
          <ol className="sth-revs">
            {REVS.map((x, i) => {
              const open = i === at && !issued;
              return (
                <li key={x.rev} data-open={open || undefined} data-done={i < at || issued || undefined}>
                  <button
                    type="button"
                    className="sth-rev"
                    aria-expanded={open}
                    onClick={() => {
                      setIssued(false);
                      setAt(i);
                    }}
                  >
                    <span className="sth-rev-l">{x.rev}</span>
                    <span>{w(x.what.s, x.what.b)}</span>
                  </button>
                  {open && (
                    <div className="sth-rev-body">
                      <p>
                        <b>What I noticed:</b> {x.noticed}
                      </p>
                      <p>
                        <b>The rule it became:</b> {x.rule}
                      </p>
                      <p className="sth-try">
                        <b>Try it:</b> {x.tryIt}
                      </p>
                      <div className="sth-control">{control}</div>
                      <p className="sth-next">
                        {i < REVS.length - 1 ? (
                          <button
                            type="button"
                            className="st-btn st-btn-red"
                            onClick={() => {
                              moved.current = true;
                              setAt(i + 1);
                            }}
                          >
                            next: rev {REVS[i + 1].rev} →
                          </button>
                        ) : (
                          <button
                            type="button"
                            className="st-btn st-btn-red"
                            onClick={() => {
                              moved.current = true;
                              setIssued(true);
                            }}
                          >
                            issue the drawing →
                          </button>
                        )}
                      </p>
                    </div>
                  )}
                </li>
              );
            })}
          </ol>
          {issued && (
            <div className="sth-end">
              <h2 className="st-h2">what it became</h2>
              <p>
                A sales site for a tower that doesn&apos;t exist, laid out like a real new building&apos;s: homes and prices, a show home
                to visit, and the drawings, every part named in small words with the building word one press away.
              </p>
              <ul>
                <li>
                  <Link href="/lab/slow-turn#building">one model, every view: the 3D drawing and the flat views</Link>
                </li>
                <li>
                  <Link href="/lab/slow-turn#floors">the turn: pick a floor and see how far it has turned</Link>
                </li>
                <li>
                  <Link href="/lab/slow-turn">red measurements and small words: everywhere</Link>
                </li>
              </ul>
              <Link href="/lab/slow-turn" className="st-btn st-btn-red">
                to the Slow Turn →
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
