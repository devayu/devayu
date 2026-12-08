"use client";

import { audio } from "@/lab/audio/manager";
import { useEffect, useRef, useState } from "react";
import { Bowler } from "./art";
import Cut from "./Cut";

// Questions go on a telegram form, typed. It counts your words and what they would cost. Send it
// and a red EXPEDIÉ stamp lands on the form; nothing is actually sent, and the note says so.
// Bowler hats drift across the form and dodge your pointer.

export default function Telegram() {
  const [text, setText] = useState("");
  const [sent, setSent] = useState(false);
  const hats = useRef<HTMLDivElement>(null);
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;

  useEffect(() => {
    const host = hats.current;
    if (!host || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const section = host.parentElement!;
    const move = (e: PointerEvent) => {
      for (const h of host.querySelectorAll<HTMLElement>(".hn-bowler")) {
        const r = h.getBoundingClientRect();
        const dx = r.left + r.width / 2 - e.clientX;
        const dy = r.top + r.height / 2 - e.clientY;
        const dist = Math.hypot(dx, dy);
        const push = dist < 160 ? (1 - dist / 160) * 70 : 0;
        h.style.setProperty("--px", `${((dx / (dist || 1)) * push).toFixed(0)}px`);
        h.style.setProperty("--py", `${((dy / (dist || 1)) * push).toFixed(0)}px`);
      }
    };
    section.addEventListener("pointermove", move);
    return () => section.removeEventListener("pointermove", move);
  }, []);

  return (
    <section id="telegram" className="hn-telegram" data-reveal aria-labelledby="hn-tel-h">
      <div className="hn-hats" ref={hats} aria-hidden>
        {[0, 1, 2].map((i) => (
          <span key={i} className="hn-bowler" style={{ ["--i" as string]: i }}>
            <Bowler />
          </span>
        ))}
      </div>
      <div className="hn-head">
        <Cut text="a *tele|gram" seed={9} />
        <p className="hn-intro" id="hn-tel-h">
          Still a question? The box office answers telegrams, usually the same day.
        </p>
      </div>
      <form
        className="hn-form"
        onSubmit={(e) => {
          e.preventDefault();
          if (!words) return;
          setSent(true);
          audio.sfx("stamp");
        }}
      >
        <p className="hn-form-head">
          <span>Telegramm</span>
          <span>to: HAT NIGHT, shed 3</span>
        </p>
        <label htmlFor="hn-msg" className="hn-form-label">
          your message
        </label>
        <textarea
          id="hn-msg"
          rows={4}
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            setSent(false);
          }}
          placeholder="ARRIVING LATE STOP SAVE ME A TUBA STOP"
        />
        <p className="hn-form-count">
          {words} {words === 1 ? "word" : "words"} · €{(words * 0.1).toFixed(2)}
        </p>
        <button type="submit" className="hn-btn" disabled={!words}>
          send it
        </button>
        {sent ? (
          <span className="hn-stamp hn-stamp-big" aria-hidden>
            expédié
          </span>
        ) : null}
        <p className="hn-note" aria-live="polite">
          {sent ? "Stamped and sent nowhere: Hat Night isn't real, so no one will read it. Your words stay with you." : ""}
        </p>
      </form>
    </section>
  );
}
