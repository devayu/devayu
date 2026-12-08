"use client";

import { useState } from "react";
import { FLOORS, TWIST, zones } from "./content";
import Plan from "./Plan";

// Sheet A-04: floor by floor. The list of what is on every floor, bottom to top, and the plan of
// whichever floor you pick, turned by that floor's share of the twist.

const ALL = zones.at(-1)!.to;

export default function Floors() {
  const [floor, setFloor] = useState(10);
  const z = zones.find((x) => floor >= x.from && floor <= x.to)!;
  // the tower floors start above the three shop floors
  const turn = floor < 3 ? 0 : (TWIST * Math.min(floor - 3, FLOORS)) / FLOORS;

  return (
    <section id="floors" className="st-floors" data-reveal aria-labelledby="st-floors-h">
      <div className="st-head">
        <p className="st-sheetno">sheet A-04</p>
        <h2 id="st-floors-h" className="st-h2">
          floor by floor
        </h2>
        <p className="st-intro">What is on every floor. Pick one and it is drawn from above.</p>
      </div>
      <div className="st-floors-body">
        <ol className="st-stack" reversed>
          {[...zones].reverse().map((x) => (
            <li key={x.from}>
              <button type="button" className="st-zone" aria-pressed={floor >= x.from && floor <= x.to} onClick={() => setFloor(x.from)}>
                <span className="st-zone-no">{x.from === x.to ? x.from : `${x.from}–${x.to}`}</span>
                <span>{x.plain}</span>
              </button>
            </li>
          ))}
        </ol>
        <div className="st-floor-pick">
          <label className="st-range">
            <span>floor {floor}</span>
            <input type="range" min={0} max={ALL} value={floor} onChange={(e) => setFloor(+e.target.value)} />
          </label>
          <div className="st-board st-board-plain">
            <Plan use={z.use} turn={turn} label={`Floor ${floor} from above: ${z.plain}`} />
          </div>
          <p className="st-floor-note" aria-live="polite">
            floor {floor}: {z.plain}. It sits {(floor < 3 ? floor * 4 : 12 + (floor - 3) * 4.2).toFixed(1)} m up and is turned {turn.toFixed(1)}° from the street.
          </p>
        </div>
      </div>
    </section>
  );
}
