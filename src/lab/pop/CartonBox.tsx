"use client";

import { audio } from "@/lab/audio/manager";
import { useRef, useState } from "react";
import { BRAND, flavourById, money, packFacts, type FlavourId } from "./content";

// The star of the shop: a six-pack carton in 3D. The brand and the pack's name are printed on
// every face; the lid shows the six cans inside; the side panel is the back of the pack, worked
// out from what's actually in the box. Hover, focus, drag or press "Turn it" and the carton makes
// a quarter turn to show that panel. While the pointer is over it, it leans toward the pointer.

export interface CartonProps {
  name: string;
  strap: string;
  inks: [string, string];
  /** up to six; empty slots show as open holes in the lid */
  cans: (FlavourId | null)[];
  /** controlled turn (the builder turns its carton when you print it) */
  turned?: boolean;
  onTurn?: (next: boolean) => void;
  /** the hero's carton leans further and sits bigger */
  variant?: "hero" | "shelf" | "build";
  /** extra things on the back panel (a button, the price) */
  backExtra?: React.ReactNode;
  label: string;
}

// The pack's name is sized to fill the band: at most two lines, never a broken word.
const nameSize = (name: string) => {
  const perLine = Math.max(name.length > 10 ? Math.ceil(name.length / 2) : name.length, ...name.split(" ").map((w) => w.length));
  return `${Math.min(10, 50 / (perLine * 0.8)).toFixed(2)}cqi`;
};

function Face({ side, name, strap, ground, band }: { side: "front" | "left" | "back"; name: string; strap: string; ground: string; band: string }) {
  return (
    <span className={`pp-face pp-face-${side}`} style={{ ["--g" as string]: ground, ["--k" as string]: band, ["--nfs" as string]: nameSize(name) }} aria-hidden>
      <span className="pp-face-brand">{BRAND}</span>
      <span className="pp-face-band" />
      <span className="pp-face-name">{name}</span>
      {side === "front" && <span className="pp-face-strap">{strap}</span>}
      {side === "front" && <span className="pp-face-giant">6 cans · 12 fl oz each</span>}
    </span>
  );
}

function Lid({ cans, ground }: { cans: (FlavourId | null)[]; ground: string }) {
  const slots = Array.from({ length: 6 }, (_, i) => cans[i] ?? null);
  return (
    <span className="pp-face pp-face-top" style={{ ["--g" as string]: ground }} aria-hidden>
      <span className="pp-lid">
        {slots.map((id, i) => {
          const f = id ? flavourById(id) : null;
          return (
            <span
              key={i}
              className="pp-lid-can"
              data-empty={f ? undefined : ""}
              style={f ? { ["--a" as string]: f.combo[0], ["--b" as string]: f.combo[1] } : undefined}
            />
          );
        })}
      </span>
    </span>
  );
}

export default function CartonBox({ name, strap, inks, cans, turned: controlled, onTurn, variant = "shelf", backExtra, label }: CartonProps) {
  const [own, setOwn] = useState(false);
  const [hover, setHover] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; done: boolean } | null>(null);
  const turned = controlled ?? own;
  const shown = turned || hover;
  const [ground, band] = inks;
  const full = cans.filter(Boolean) as FlavourId[];
  const facts = packFacts(full);

  const flip = (next: boolean) => {
    if (onTurn) onTurn(next);
    else setOwn(next);
    audio.sfx("pop");
  };

  // lean toward the pointer, in whole degrees: a print moves in hard steps, not a glide
  const lean = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    const el = box.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * 2 - 1;
    const y = ((e.clientY - r.top) / r.height) * 2 - 1;
    const reach = variant === "hero" ? 14 : 8;
    el.style.setProperty("--ly", `${Math.round(x * reach)}deg`);
    el.style.setProperty("--lx", `${Math.round(-y * reach * 0.6)}deg`);
  };

  return (
    <div
      ref={box}
      className={`pp-box pp-box-${variant}`}
      data-turned={shown || undefined}
      role="group"
      aria-label={label}
      onPointerMove={(e) => {
        lean(e);
        const d = drag.current;
        if (!d || d.done) return;
        if (Math.abs(e.clientX - d.x) > 36) {
          d.done = true;
          flip(e.clientX < d.x);
        }
      }}
      onMouseEnter={() => {
        if (variant === "build" || !window.matchMedia("(hover: hover)").matches) return;
        setHover(true);
        if (!turned) audio.sfx("pop");
      }}
      onMouseLeave={() => {
        setHover(false);
        box.current?.style.setProperty("--ly", "0deg");
        box.current?.style.setProperty("--lx", "0deg");
      }}
      onFocus={() => variant !== "build" && setHover(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setHover(false);
      }}
      onPointerDown={(e) => {
        if ((e.target as Element).closest("a,button")) return;
        drag.current = { x: e.clientX, done: false };
      }}
      onPointerUp={() => (drag.current = null)}
      onPointerCancel={() => (drag.current = null)}
    >
      <div className="pp-box-body">
        <Face side="front" name={name} strap={strap} ground={ground} band={band} />
        <Face side="back" name={name} strap={strap} ground={ground} band={band} />
        <Face side="left" name={name} strap={strap} ground={ground} band={band} />
        <Lid cans={cans} ground={ground} />
        <div className="pp-face pp-face-right" style={{ ["--g" as string]: ground, ["--k" as string]: band }}>
          <p className="pp-back-title">{name}</p>
          <dl className="pp-back-facts">
            <div>
              <dt>Contains</dt>
              <dd>{facts.contains.length ? facts.contains.join(", ") : "Nothing yet. Pick some cans!"}</dd>
            </div>
            <div>
              <dt>Ingredients</dt>
              <dd className="pp-back-ing">{facts.ingredients.length ? facts.ingredients.join(", ") : "—"}</dd>
            </div>
            <div className="pp-back-row">
              <span>
                <dt>Per can</dt>
                <dd>{full.length ? `${facts.kcal} kcal · ${facts.sugar} g sugar` : "—"}</dd>
              </span>
              <span>
                <dt>Price</dt>
                <dd>{full.length ? money(facts.price) : "—"}</dd>
              </span>
            </div>
          </dl>
          {backExtra}
          <span className="pp-barcode" aria-hidden />
        </div>
      </div>
      {variant !== "build" && (
        <button type="button" className="pp-turn-dot" aria-pressed={turned} onClick={() => flip(!turned)}>
          <span className="sr-only">{turned ? `Turn ${name} back to the front` : `Turn ${name} to read the back`}</span>
          <span aria-hidden>{turned ? "Front" : "Turn me!"}</span>
        </button>
      )}
    </div>
  );
}
