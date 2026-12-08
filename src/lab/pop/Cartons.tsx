"use client";

import CartonBox from "./CartonBox";
import { cartons, flavourById, money, packFacts } from "./content";

// The range, as the shop's centrepiece: four cartons, big, staggered like a store display.
// Each one turns to show its back panel, and from there goes straight into your basket (the
// six-pack builder further down picks it up).

export const PUT_IN_BUILDER = "fz:fill";

export default function Cartons() {
  return (
    <section id="cartons" className="pp-made" aria-labelledby="pp-made-h">
      <div className="pp-made-head">
        <h2 id="pp-made-h" className="pp-print pp-h2" data-pull data-text="Pick up a carton.">
          <span className="pp-print-ink">Pick up a carton.</span>
        </h2>
        <p className="pp-made-intro">
          Four six-packs off the line. The name is on every face so you can&apos;t miss it. Turn one round: the back of the
          pack lists what&apos;s inside, and the lid shows you the cans.
        </p>
      </div>
      <ul className="pp-cartons">
        {cartons.map((c, i) => {
          const facts = packFacts(c.cans);
          return (
            <li key={c.id} className="pp-carton" style={{ ["--i" as string]: i }}>
              <CartonBox
                name={c.name}
                strap={c.strap}
                inks={c.inks}
                cans={c.cans}
                label={`${c.name} carton. Turn it to read the back of the pack.`}
                backExtra={
                  <p className="pp-back-links">
                    <button
                      type="button"
                      onClick={() => {
                        window.dispatchEvent(new CustomEvent(PUT_IN_BUILDER, { detail: c.cans }));
                        document.getElementById("build")?.scrollIntoView({ behavior: "smooth", block: "start" });
                      }}
                    >
                      Start my six with this
                    </button>
                  </p>
                }
              />
              <div className="pp-carton-tag">
                <h3 className="pp-carton-name">{c.name}</h3>
                <p className="pp-carton-desc">{c.blurb}</p>
                <p className="pp-carton-meta">
                  <span>{[...new Set(c.cans)].map((id) => flavourById(id).name).join(" · ")}</span>
                  <strong>{money(facts.price)}</strong>
                </p>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
