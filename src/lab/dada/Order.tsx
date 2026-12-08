"use client";

import { audio } from "@/lab/audio/manager";
import { useEffect, useState } from "react";
import { TopHat } from "./art";
import { dice, freshSeed } from "./chance";
import Cut from "./Cut";
import { acts, time } from "./content";

// The star: this friday's running order, drawn from Tzara's hat. The acts are cut into slips; on
// every visit (and every time you press the hat) the hat is shaken and the slips come out in a
// new order, in stepped cut-paper frames. Who performs never changes; only when. Then, as Tzara
// says, "copy conscientiously": copying it down fixes the order for this visit.

export default function Order() {
  // the server and the first paint agree on one draw; the browser then draws its own
  const [seed, setSeed] = useState(1916);
  const [shaking, setShaking] = useState(false);
  const [kept, setKept] = useState(false);
  useEffect(() => {
    const id = requestAnimationFrame(() => setSeed(freshSeed()));
    return () => cancelAnimationFrame(id);
  }, []);
  const order = dice(seed).shuffle(acts);
  const tilts = dice(seed + 1);

  const shake = () => {
    if (shaking || kept) return;
    setShaking(true);
    audio.sfx("tear");
    window.setTimeout(
      () => {
        setSeed(freshSeed());
        setShaking(false);
      },
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 1200
    );
  };

  return (
    <section id="order" className="hn-order" data-reveal aria-labelledby="hn-order-h">
      <div className="hn-head">
        <p className="hn-kicker">line-up · friday 11 december · doors 20.00 · first act 20.30</p>
        <Cut text="this friday's *line-up" seed={11} />
        <p className="hn-intro" id="hn-order-h">
          Eight acts, about twenty minutes each. On the night, the order is drawn from a hat on stage, so the times below are one
          possible draw. Shake the hat to see another; copy it down to keep the one you like.
        </p>
      </div>
      <div className="hn-order-body">
        <div className="hn-hat-col">
        <button type="button" className="hn-hat" data-shake={shaking || undefined} onClick={shake} disabled={kept} aria-label="Shake the hat and draw a new running order">
          <TopHat className="hn-hat-svg" />
          <span className="hn-hat-slips" aria-hidden>
            <i />
            <i />
            <i />
          </span>
          <span className="hn-hat-label">{kept ? "the hat is closed" : "shake the hat"}</span>
        </button>
        <button type="button" className="hn-btn" aria-pressed={kept} onClick={() => setKept((k) => !k)}>
          {kept ? "draw again" : "copy it down"}
        </button>
        <p className="hn-note" aria-live="polite">
          {kept ? "Copied conscientiously. This is your friday." : "Not happy with it? Shake again."}
        </p>
        </div>
        <ol className="hn-prog" aria-live="polite" data-out={shaking || undefined} key={seed}>
          {order.map((a, i) => (
            <li key={a.id} style={{ ["--i" as string]: i, ["--r" as string]: `${tilts.range(-2.4, 2.4).toFixed(1)}deg` }}>
              <span className="hn-time">{time(i)}</span>
              <span className="hn-act">
                <b>{a.name}</b>
                <small>
                  <span className="hn-kind">{a.kind}</span> {a.line}
                </small>
              </span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
