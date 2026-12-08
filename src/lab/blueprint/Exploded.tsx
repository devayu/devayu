"use client";

import { useEffect, useRef, useState } from "react";
import { useWords } from "./words";
import { FLOORS, TWIST, parts } from "./content";
import Drawing from "./Drawing";

// Sheet A-02: the big pieces, pulled apart. The drawing holds still while you scroll through the
// section and the building comes apart along its height: the legs drop, the middle part slides
// out to the side, the floors fan up, the pointy top lifts off. Each piece is numbered and named.
// Reduced motion shows it already apart.

export default function Exploded() {
  const { w, big } = useWords();
  const sec = useRef<HTMLElement>(null);
  const [apart, setApart] = useState(0);

  useEffect(() => {
    const el = sec.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const id = requestAnimationFrame(() => setApart(1));
      return () => cancelAnimationFrame(id);
    }
    let raf = 0;
    const read = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const run = r.height - window.innerHeight;
      const p = run > 0 ? Math.max(0, Math.min(1, -r.top / run)) : 1;
      // pulled apart in five clean steps, like turning a crank
      setApart(Math.round(p * 5) / 5);
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(read);
    };
    read();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
    };
  }, []);

  return (
    <section ref={sec} id="pieces" className="st-explode" aria-labelledby="st-pieces-h">
      <div className="st-explode-stick">
        <div className="st-head">
          <p className="st-sheetno">sheet A-02</p>
          <h2 id="st-pieces-h" className="st-h2">
            the big pieces, pulled apart
          </h2>
          <p className="st-intro">Keep scrolling and the building comes apart into the six things it is made of.</p>
        </div>
        <div className="st-explode-body">
          <div className="st-board st-board-plain">
            <Drawing floors={FLOORS} twist={TWIST} apart={apart} yaw={-35} pitch={16} dims={false} labels big={big} title="The Slow Turn pulled apart into its six big pieces" />
          </div>
          <ol className="st-bill">
            {parts.map((p, i) => (
              <li key={p.id} data-on={apart >= (i + 1) / 6 - 0.01 || undefined}>
                <span className="st-part-no">{p.no}</span>
                <span>
                  <b>{w(p.plain, p.name)}</b>
                  <small>
                    {w(p.name, p.plain)} · {p.made} · {p.count}
                  </small>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
