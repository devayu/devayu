"use client";

import { audio } from "@/lab/audio/manager";
import { useEffect, useRef, useState } from "react";
import CanArt from "./Can";
import { useCart } from "./cart";
import CartonBox from "./CartonBox";
import { PUT_IN_BUILDER } from "./Cartons";
import { flavourById, flavours, INK, money, packFacts, type FlavourId } from "./content";

// Mix your own six. Every can you add drops into the carton's lid, the back of the pack rewrites
// itself, and the receipt itemises it. Choose one delivery or every four weeks (10% off, as drinks
// subscriptions do), then add it to the cart: the carton turns round to show you its back.

const EMPTY: (FlavourId | null)[] = [null, null, null, null, null, null];

function SilverClouds() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = ref.current;
    if (!host || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const pillows = Array.from(host.querySelectorAll<HTMLElement>(".pp-cloud"));
    const state = pillows.map(() => ({ x: 0, y: 0, vx: 0, vy: 0 }));
    let px = -9999;
    let py = -9999;
    let raf = 0;
    let visible = false;
    const section = host.parentElement!;
    const onMove = (e: PointerEvent) => {
      px = e.clientX;
      py = e.clientY;
    };
    const tick = () => {
      pillows.forEach((p, i) => {
        const s = state[i];
        const r = p.getBoundingClientRect();
        const dx = r.left + r.width / 2 - px;
        const dy = r.top + r.height / 2 - py;
        const d = Math.hypot(dx, dy);
        // the pointer pushes a pillow away; a soft spring brings it home
        if (d < 220 && d > 0) {
          const f = (1 - d / 220) * 1.4;
          s.vx += (dx / d) * f;
          s.vy += (dy / d) * f;
        }
        s.vx = (s.vx - s.x * 0.012) * 0.9;
        s.vy = (s.vy - s.y * 0.012) * 0.9;
        s.x += s.vx;
        s.y += s.vy;
        p.style.setProperty("--nx", `${s.x.toFixed(1)}px`);
        p.style.setProperty("--ny", `${s.y.toFixed(1)}px`);
      });
      if (visible) raf = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible) raf = requestAnimationFrame(tick);
    });
    io.observe(section);
    section.addEventListener("pointermove", onMove);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      section.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <div ref={ref} className="pp-clouds" aria-hidden>
      {[0, 1, 2].map((i) => (
        <div key={i} className="pp-cloud">
          <svg viewBox="0 0 200 140" className="pp-cloud-svg">
            <defs>
              <linearGradient id={`pp-silver-${i}`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#F2F3F5" />
                <stop offset="0.55" stopColor="#C9CCD1" />
                <stop offset="1" stopColor="#F2F3F5" />
              </linearGradient>
            </defs>
            <path
              d="M14 30 C10 12 30 6 50 12 C80 2 120 2 150 12 C172 6 192 14 186 32 C196 60 196 84 186 108 C192 128 172 136 150 128 C120 138 80 138 50 128 C28 136 8 126 14 108 C4 84 4 58 14 30 Z"
              fill={`url(#pp-silver-${i})`}
            />
            <path d="M40 34 C80 26 120 26 160 34" fill="none" stroke="#F2F3F5" strokeWidth="6" strokeLinecap="round" />
          </svg>
        </div>
      ))}
    </div>
  );
}

export default function Builder() {
  const [slots, setSlots] = useState<(FlavourId | null)[]>(EMPTY);
  const [printed, setPrinted] = useState(false);
  const [sub, setSub] = useState(false);
  const cart = useCart();
  const btn = useRef<HTMLButtonElement>(null);
  const cans = slots.filter(Boolean) as FlavourId[];
  const free = 6 - cans.length;
  const facts = packFacts(cans);
  const count = (id: FlavourId) => cans.filter((c) => c === id).length;

  // a carton from the range above starts your six
  useEffect(() => {
    const fill = (e: Event) => {
      const next = (e as CustomEvent<FlavourId[]>).detail;
      setSlots(Array.from({ length: 6 }, (_, i) => next[i] ?? null));
      setPrinted(false);
    };
    window.addEventListener(PUT_IN_BUILDER, fill);
    return () => window.removeEventListener(PUT_IN_BUILDER, fill);
  }, []);

  const add = (id: FlavourId) => {
    const i = slots.indexOf(null);
    if (i < 0) return;
    const next = [...slots];
    next[i] = id;
    setSlots(next);
    setPrinted(false);
    audio.sfx("pop");
  };
  const remove = (id: FlavourId) => {
    const i = slots.lastIndexOf(id);
    if (i < 0) return;
    // the cans close up: no holes in the middle of the lid
    const next = slots.filter((_, k) => k !== i);
    next.push(null);
    setSlots(next);
    setPrinted(false);
  };

  const saving = sub ? Math.round(facts.price * 0.1) : 0;
  const print = () => {
    const el = btn.current;
    if (el) {
      el.classList.remove("is-squashed");
      void el.offsetWidth; // restart the slump
      el.classList.add("is-squashed");
    }
    setPrinted(true);
    const key = `mix-${[...cans].sort().join("-")}${sub ? "-sub" : ""}`;
    if (cart) cart.add({ key, name: "Your Six", cans, each: facts.price - saving, plan: sub ? "Every 4 weeks · 10% off" : undefined });
    else audio.sfx("pop");
  };

  const rows = flavours.filter((f) => count(f.id) > 0);

  return (
    <section id="build" className="pp-checkout" aria-labelledby="pp-build-h">
      <SilverClouds />

      <div className="pp-next">
        <h2 id="pp-build-h" className="pp-print pp-h2" data-pull data-text="Mix your own six.">
          <span className="pp-print-ink">Mix your own six.</span>
        </h2>
        <p className="pp-build-intro">Pick any six cans. Watch the lid fill up as you go: the back of the pack is written for whatever you choose.</p>
      </div>

      <div className="pp-build">
        <ul className="pp-picker" aria-label="Flavours">
          {flavours.map((f) => (
            <li key={f.id} className="pp-pick">
              <span className="pp-pick-can">
                <CanArt flavour={f} size="mini" />
              </span>
              <span className="pp-pick-name">{f.name}</span>
              <span className="pp-pick-price">{money(f.price)}</span>
              <span className="pp-pick-ctl">
                <button type="button" onClick={() => remove(f.id)} disabled={!count(f.id)} aria-label={`One less ${f.name}`}>
                  −
                </button>
                <output aria-live="polite" aria-label={`${f.name} in your six`}>
                  {count(f.id)}
                </output>
                <button type="button" onClick={() => add(f.id)} disabled={!free} aria-label={`Add a ${f.name}`}>
                  +
                </button>
              </span>
            </li>
          ))}
        </ul>

        <div className="pp-build-carton">
          <CartonBox
            variant="build"
            name="Your Six"
            strap={free ? `${free} more to go!` : "Packed by you!"}
            inks={[cans.length ? flavourById(cans[0]).combo[0] : INK.paper, INK.key]}
            cans={slots}
            turned={printed}
            onTurn={setPrinted}
            label="Your carton. The lid shows the cans you've added; the back of the pack lists them."
          />
          <p className="pp-build-state" aria-live="polite">
            {free === 6 ? "The box is empty." : free ? `${cans.length} in, ${free} to go.` : "Full. Ready to print."}
          </p>
        </div>
      </div>

      <footer className="pp-till">
        <div className="pp-receipt-wrap pp-pullbox pp-pullbox-y" data-pull>
          <div className="pp-receipt">
            <p className="pp-receipt-head">
              <span>Fizzerama! soda shop</span>
              <span>Mix your own</span>
            </p>
            <h3 className="pp-receipt-title">{printed ? "In your cart!" : "Your six."}</h3>
            {rows.length ? (
              <ul className="pp-receipt-rows">
                {rows.map((f) => (
                  <li key={f.id}>
                    <span className="pp-receipt-item">
                      {count(f.id)} × {f.name}
                    </span>
                    <span className="pp-receipt-dots" aria-hidden />
                    <span className="pp-receipt-val">{money(f.price * count(f.id))}</span>
                  </li>
                ))}
                <li>
                  <span className="pp-receipt-item">Carton</span>
                  <span className="pp-receipt-dots" aria-hidden />
                  <span className="pp-receipt-val">Free!</span>
                </li>
                {sub && (
                  <li>
                    <span className="pp-receipt-item">Subscribe &amp; save</span>
                    <span className="pp-receipt-dots" aria-hidden />
                    <span className="pp-receipt-val">−{money(saving)}</span>
                  </li>
                )}
              </ul>
            ) : (
              <p className="pp-receipt-empty">Nothing rung up yet.</p>
            )}
            <p className="pp-receipt-total">
              <span>Total</span>
              <span>{money(facts.price - saving)}</span>
            </p>
            <p className="pp-receipt-foot">
              Made-up brand, made-up money. Nothing is charged.
            </p>
            <span className="pp-receipt-bars" aria-hidden />
          </div>
        </div>

        <div className="pp-buy">
          <fieldset className="pp-plan">
            <legend className="sr-only">How often</legend>
            <label className="pp-plan-opt">
              <input type="radio" name="pp-plan" checked={!sub} onChange={() => setSub(false)} />
              <span>
                <strong>One time</strong> {cans.length ? money(facts.price) : ""}
              </span>
            </label>
            <label className="pp-plan-opt">
              <input type="radio" name="pp-plan" checked={sub} onChange={() => setSub(true)} />
              <span>
                <strong>Every 4 weeks, save 10%</strong> {cans.length ? money(facts.price - Math.round(facts.price * 0.1)) : ""}
              </span>
            </label>
          </fieldset>
          <button
            ref={btn}
            type="button"
            className="pp-squash"
            disabled={free > 0}
            onClick={print}
            onAnimationEnd={(e) => e.currentTarget.classList.remove("is-squashed")}
          >
            <span className="pp-squash-ink">{printed ? "Add another" : "Add to cart"}</span>
          </button>
          <p className="pp-buy-note">
            {free ? `Add ${free} more can${free === 1 ? "" : "s"} first.` : sub ? "Pause, skip or cancel any time." : "Press firmly."}
          </p>
          {cans.length > 0 && (
            <button
              type="button"
              className="pp-reset"
              onClick={() => {
                setSlots(EMPTY);
                setPrinted(false);
              }}
            >
              Empty the box
            </button>
          )}
        </div>
      </footer>
    </section>
  );
}
