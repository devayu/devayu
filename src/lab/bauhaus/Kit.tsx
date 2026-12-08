"use client";

import { audio } from "@/lab/audio/manager";
import { useState } from "react";
import { ModuleFace } from "./Module";
import { MODULE_CM, euro, parts } from "./content";

// The kit, after Alma Siedhoff-Buscher's building game: every module as a painted wooden piece.
// They drop in when you arrive (fast fall, a 2px settle, no bounce). Press one and it hops and
// lands again, and the card beside the kit tells you what it is.

export default function Kit() {
  const [sel, setSel] = useState(0);
  const [hop, setHop] = useState<number | null>(null);
  const p = parts[sel];

  return (
    <section id="kit" className="tb-kit" data-reveal aria-labelledby="tb-kit-h">
      <div className="tb-head">
        <span className="tb-num" aria-hidden>
          1
        </span>
        <h2 id="tb-kit-h" className="tb-h2">
          the kit
        </h2>
        <p className="tb-intro">Six parts, all measured in one cube of 36 cm. Press a part to pick it up.</p>
      </div>
      <div className="tb-kit-body">
        <ul className="tb-kit-pieces" aria-label="Parts">
          {parts.map((q, i) => (
            <li key={q.id} style={{ ["--i" as string]: i, ["--w" as string]: q.w, ["--h" as string]: q.h }}>
              <button
                type="button"
                className="tb-piece"
                aria-pressed={sel === i}
                data-hop={hop === i || undefined}
                onClick={() => {
                  setSel(i);
                  setHop(i);
                  audio.sfx("click");
                }}
                onAnimationEnd={() => setHop(null)}
              >
                <ModuleFace part={q.id} finish={q.finish} />
                <span className="sr-only">{q.name}</span>
              </button>
            </li>
          ))}
        </ul>
        <div className="tb-card" aria-live="polite">
          <span className="tb-card-bar" aria-hidden />
          <p className="tb-card-name">{p.name}</p>
          <p className="tb-card-line">{p.line}</p>
          <dl className="tb-spec">
            <div>
              <dt>size</dt>
              <dd>
                {p.w * MODULE_CM} × {p.h * MODULE_CM} × {MODULE_CM} cm
              </dd>
            </div>
            <div>
              <dt>front</dt>
              <dd>{p.face === "open" ? "open" : p.face === "bench" ? "seat, upholstered" : p.face}</dd>
            </div>
            <div>
              <dt>price</dt>
              <dd>{euro(p.price)}</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
