"use client";

import { sixPrice, useCart } from "./cart";
import CartonBox from "./CartonBox";
import { cartons, flavourById, money, packFacts } from "./content";

// The variety packs, as the shop's centrepiece: four cartons, big, staggered like a store display.
// Each one turns to show its back panel. Under each, the card a real shop puts there: badge, name,
// what's in it, the price a can and the price a pack, and the button that puts it in the cart.

export const PUT_IN_BUILDER = "fz:fill";

export default function Cartons() {
  const cart = useCart();
  return (
    <section id="packs" className="pp-made" aria-labelledby="pp-made-h">
      <div className="pp-made-head">
        <h2 id="pp-made-h" className="pp-print pp-h2" data-pull data-text="Variety packs.">
          <span className="pp-print-ink">Variety packs.</span>
        </h2>
        <p className="pp-made-intro">
          Can&apos;t choose? Nobody can. Every pack is six 12&nbsp;fl&nbsp;oz cans. Turn one round to read the back.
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
                      Swap some cans in this pack
                    </button>
                  </p>
                }
              />
              <div className="pp-carton-tag">
                {c.badge && <p className="pp-carton-badge">{c.badge}</p>}
                <h3 className="pp-carton-name">{c.name}</h3>
                <p className="pp-carton-desc">{c.blurb}</p>
                <p className="pp-carton-meta">
                  <span>{[...new Set(c.cans)].map((id) => flavourById(id).name).join(" · ")}</span>
                </p>
                <div className="pp-carton-buy">
                  <p className="pp-carton-price">
                    <strong>{money(facts.price)}</strong>
                    <span>6 cans · {money(Math.round(facts.price / 6))} a can</span>
                  </p>
                  {cart && (
                    <button
                      type="button"
                      className="pp-add"
                      onClick={() => cart.add({ key: c.id, name: c.name, cans: c.cans, each: sixPrice(c.cans) })}
                    >
                      Add to cart<span className="sr-only">: {c.name}</span>
                    </button>
                  )}
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
