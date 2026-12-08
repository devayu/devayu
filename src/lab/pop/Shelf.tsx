"use client";

import { audio } from "@/lab/audio/manager";
import { useEffect, useRef, useState } from "react";
import CanArt from "./Can";
import { sixPrice, useCart } from "./cart";
import { flavours, money } from "./content";

// The flavours, as a supermarket shelf: two rows of three. Pick a can up (hover, focus or tap) and
// it becomes the hero product beside the shelf, with the back of the can: how it tastes, what's
// in it, what it costs.

// fixed per-can sticker tilts, so the server and the client agree
const TILT = [-9, 7, -4, 11, -12, 5];

export default function Shelf() {
  const [sel, setSel] = useState(0);
  const unit = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const can = flavours[sel];
  const cart = useCart();
  const six = Array.from({ length: 6 }, () => can.id);

  // one pop when the stickers slap on, not one per sticker
  useEffect(() => {
    const el = unit.current;
    if (!el) return;
    const onPull = () => window.setTimeout(() => audio.sfx("pop"), 520);
    el.addEventListener("pp:pull", onPull);
    return () => el.removeEventListener("pp:pull", onPull);
  }, []);

  const pick = (i: number, reveal = false) => {
    setSel(i);
    if (!reveal) return;
    const r = panel.current?.getBoundingClientRect();
    if (r && (r.top > window.innerHeight - 120 || r.bottom < 80)) panel.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  };

  const rows = [flavours.slice(0, 3), flavours.slice(3, 6)];

  return (
    <section id="flavours" className="pp-shelf" aria-labelledby="pp-shelf-h">
      <div className="pp-shelf-head">
        <h2 id="pp-shelf-h" className="pp-print pp-h2" data-pull data-text="Six flavours.">
          <span className="pp-print-ink">Six flavours.</span>
        </h2>
        <p className="pp-shelf-intro">One recipe, six loud inks. Pick a can off the shelf to read the back, then take home a six of it.</p>
      </div>

      <div className="pp-shelf-floor">
        <div ref={unit} className="pp-shelf-unit" data-pull role="group" aria-label="Flavours, one can each">
          {rows.map((row, r) => (
            <div key={r} className="pp-shelf-row">
              <div className="pp-shelf-cans">
                {row.map((f, k) => {
                  const i = r * 3 + k;
                  return (
                    <button
                      key={f.id}
                      type="button"
                      className="pp-can"
                      aria-pressed={sel === i}
                      aria-controls="pp-backpack"
                      style={{ ["--i" as string]: i, ["--tilt" as string]: `${TILT[i]}deg` }}
                      onMouseEnter={() => pick(i)}
                      onFocus={() => pick(i)}
                      onClick={(e) => pick(i, e.detail > 0 && window.matchMedia("(hover: none)").matches)}
                    >
                      <CanArt flavour={f} />
                      <span className="sr-only">{f.name}</span>
                      {f.sticker && <span className="pp-sticker">{f.sticker}</span>}
                    </button>
                  );
                })}
              </div>
              <div className="pp-shelf-board" aria-hidden>
                {row.map((f) => (
                  <span key={f.id} className="pp-shelf-price">
                    {money(f.price)}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div ref={panel} id="pp-backpack" className="pp-backpack" aria-live="polite">
          <div className="pp-backpack-hero" key={can.id}>
            <CanArt flavour={can} size="big" />
            <span className="pp-backpack-pull" aria-hidden />
          </div>
          <div className="pp-backpack-panel">
            <h3 className="pp-backpack-name">{can.name}</h3>
            <p className="pp-backpack-slogan">{can.slogan}</p>
            <p className="pp-backpack-label">Tastes like</p>
            <p className="pp-backpack-text">{can.tastes}</p>
            <p className="pp-backpack-label">Ingredients</p>
            <p className="pp-backpack-text">{can.ingredients.join(", ")}.</p>
            <p className="pp-backpack-fine">
              {can.kcal} kcal · {can.sugar} g sugar · {money(can.price)} a can
            </p>
            {cart && (
              <button
                type="button"
                className="pp-add pp-add-wide"
                onClick={() => cart.add({ key: `six-${can.id}`, name: `Six ${can.name}`, cans: six, each: sixPrice(six) })}
              >
                Add a six of {can.name} · {money(sixPrice(six))}
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
