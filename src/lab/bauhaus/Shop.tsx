"use client";

import { useState } from "react";
import { useCart } from "./cart";
import { ChairDrawing, ProductDrawing, StillLife } from "./Drawings";
import {
  ARMS,
  FAQ,
  FRAMES,
  PRESS,
  RATING,
  REVIEWS,
  ROOM,
  SAMPLES,
  SEATS,
  SHOWROOMS,
  euro,
  familyById,
  families,
  productById,
  products,
  sizeText,
  type FamilyId,
  type Product,
} from "./content";

// The middle of the shop. The catalogue is a set of loose sheets, the way the Bauhaus sold its
// own products: one thing per sheet, a plain drawing, the sizes, what it's good for, and here the
// price, the delivery time and the button. Each family is marked in its own colour; red is only
// ever on things you can do.

/* ——— the catalogue ——— */

function Sheet({ p }: { p: Product }) {
  const cart = useCart();
  const [fin, setFin] = useState(0);
  const fam = familyById(p.family);
  const f = p.finishes[fin];
  return (
    <li className="pl-sheet" style={{ ["--fam" as string]: fam.color, ["--fam-on" as string]: fam.on }}>
      <span className="pl-sheet-holes" aria-hidden />
      <p className="pl-sheet-top">
        <span className="pl-fam">{fam.name}</span>
        <span>sheet {p.sheet}</span>
      </p>
      {p.badge && <p className="pl-badge">{p.badge}</p>}
      <div className="pl-sheet-art">
        <ProductDrawing id={p.id} color={f.color} />
      </div>
      <h3 className="pl-sheet-name">{p.name}</h3>
      <p className="pl-sheet-line">{p.line}</p>
      <p className="pl-sheet-size">{sizeText(p.size)}</p>
      <ul className="pl-adv">
        {p.advantages.map((a) => (
          <li key={a}>{a}</li>
        ))}
      </ul>
      <div className="pl-swatches" role="radiogroup" aria-label={`${p.name} finish`}>
        {p.finishes.map((x, i) => (
          <button
            key={x.name}
            type="button"
            role="radio"
            aria-checked={fin === i}
            className="pl-swatch"
            style={{ ["--c" as string]: x.color }}
            onClick={() => setFin(i)}
          >
            <span className="sr-only">{x.name}</span>
          </button>
        ))}
        <span className="pl-swatch-name">{f.name}</span>
      </div>
      <div className="pl-buy">
        <p className="pl-price">
          <strong>{euro(p.price)}</strong>
          <span>{p.ships}</span>
        </p>
        {cart && (
          <button
            type="button"
            className="pl-btn pl-btn-act"
            onClick={() => cart.add({ key: `${p.id}-${f.name}`, name: p.name, detail: f.name, each: p.price })}
          >
            add to cart<span className="sr-only">: {p.name}</span>
          </button>
        )}
      </div>
    </li>
  );
}

export function Catalogue() {
  const [fam, setFam] = useState<FamilyId | "all">("all");
  const shown = products.filter((p) => fam === "all" || p.family === fam);
  return (
    <section id="catalogue" className="pl-cat" data-reveal aria-labelledby="pl-cat-h">
      <div className="pl-head">
        <h2 id="pl-cat-h" className="pl-h2">
          the catalogue
        </h2>
        <p className="pl-intro">Six things for the home, one to a sheet. Every sheet gives you the size, what it&apos;s good for, the price and how long it takes.</p>
      </div>
      <div className="pl-filter" role="group" aria-label="Show">
        <button type="button" aria-pressed={fam === "all"} onClick={() => setFam("all")}>
          everything <span>{products.length}</span>
        </button>
        {families.map((f) => (
          <button
            key={f.id}
            type="button"
            aria-pressed={fam === f.id}
            onClick={() => setFam(f.id)}
            style={{ ["--fam" as string]: f.color, ["--fam-on" as string]: f.on }}
          >
            <i aria-hidden />
            {f.name} <span>{products.filter((p) => p.family === f.id).length}</span>
          </button>
        ))}
      </div>
      <ul className="pl-sheets">
        {shown.map((p) => (
          <Sheet key={p.id} p={p} />
        ))}
      </ul>
    </section>
  );
}

/* ——— build your chair ——— */

export function ChairBuilder() {
  const cart = useCart();
  const [frame, setFrame] = useState(0);
  const [seat, setSeat] = useState(0);
  const [arms, setArms] = useState(false);
  const base = productById("chair");
  const F = FRAMES[frame];
  const S = SEATS[seat];
  const price = base.price + F.add + S.add + (arms ? ARMS.add : 0);
  const size: [number, number, number] = [arms ? 54 : 46, 80, 58];
  const detail = `${F.name} · ${S.name} · ${arms ? "with arms" : "no arms"}`;

  return (
    <section id="chair" className="pl-chair" data-reveal aria-labelledby="pl-chair-h">
      <div className="pl-head">
        <h2 id="pl-chair-h" className="pl-h2">
          build your chair
        </h2>
        <p className="pl-intro">One frame, bent from a single steel tube. You choose its finish, the seat and whether it has arms.</p>
      </div>
      <div className="pl-chair-body">
        <figure className="pl-chair-view">
          <ChairDrawing frame={F.color} seat={S.color} arms={arms} label={`The tube chair: ${detail}`} />
          <figcaption>
            <span>{sizeText(size)}</span>
            <span>seat height 45 cm</span>
          </figcaption>
        </figure>
        <div className="pl-chair-form">
          <fieldset className="pl-opt">
            <legend>1 · frame</legend>
            {FRAMES.map((x, i) => (
              <label key={x.id} className="pl-choice" style={{ ["--c" as string]: x.color }}>
                <input type="radio" name="pl-frame" checked={frame === i} onChange={() => setFrame(i)} />
                <i aria-hidden />
                <span>{x.name}</span>
                <span className="pl-choice-add">{x.add ? `+${euro(x.add)}` : "included"}</span>
              </label>
            ))}
          </fieldset>
          <fieldset className="pl-opt">
            <legend>2 · seat and back</legend>
            {SEATS.map((x, i) => (
              <label key={x.id} className="pl-choice" style={{ ["--c" as string]: x.color }}>
                <input type="radio" name="pl-seat" checked={seat === i} onChange={() => setSeat(i)} />
                <i aria-hidden />
                <span>{x.name}</span>
                <span className="pl-choice-add">{x.add ? `+${euro(x.add)}` : "included"}</span>
              </label>
            ))}
          </fieldset>
          <fieldset className="pl-opt">
            <legend>3 · arms</legend>
            <label className="pl-choice">
              <input type="radio" name="pl-arms" checked={!arms} onChange={() => setArms(false)} />
              <span>no arms</span>
              <span className="pl-choice-add">included</span>
            </label>
            <label className="pl-choice">
              <input type="radio" name="pl-arms" checked={arms} onChange={() => setArms(true)} />
              <span>with arms</span>
              <span className="pl-choice-add">+{euro(ARMS.add)}</span>
            </label>
          </fieldset>
          <div className="pl-chair-sum" aria-live="polite">
            <p className="pl-price">
              <strong>{euro(price)}</strong>
              <span>{base.ships} · 10-year frame guarantee</span>
            </p>
            {cart && (
              <button type="button" className="pl-btn pl-btn-act pl-btn-wide" onClick={() => cart.add({ key: `chair-${detail}`, name: "the tube chair", detail, each: price })}>
                add to cart · {euro(price)}
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ——— one room, furnished ——— */

export function OneRoom() {
  const cart = useCart();
  const items = ROOM.items.map(productById);
  const full = items.reduce((a, p) => a + p.price, 0);
  return (
    <section id="room" className="pl-room-set" data-reveal aria-labelledby="pl-room-h">
      <div className="pl-room-plan">
        <StillLife lamp="night" />
      </div>
      <div className="pl-room-copy">
        <p className="pl-label">a set</p>
        <h2 id="pl-room-h" className="pl-h2">
          one room, furnished.
        </h2>
        <p className="pl-intro">Everything a small room needs, chosen to go together: somewhere to sit, light to read by, a table to put things on and a pot of tea.</p>
        <ul className="pl-room-list">
          {items.map((p) => (
            <li key={p.id}>
              <span>{p.name}</span>
              <span>{euro(p.price)}</span>
            </li>
          ))}
        </ul>
        <p className="pl-price">
          <strong>{euro(ROOM.price)}</strong>
          <span>
            instead of <s>{euro(full)}</s> · ships together in 3–4 weeks
          </span>
        </p>
        {cart && (
          <button type="button" className="pl-btn pl-btn-act" onClick={() => cart.add({ key: "room", name: "one room, furnished", detail: "chair, night lamp, four tables, teapot", each: ROOM.price })}>
            add the set to cart · {euro(ROOM.price)}
          </button>
        )}
      </div>
    </section>
  );
}

/* ——— reviews and papers ——— */

export function Reviews() {
  return (
    <section id="reviews" className="pl-reviews" data-reveal aria-labelledby="pl-rev-h">
      <div className="pl-head pl-head-row">
        <h2 id="pl-rev-h" className="pl-h2">
          what people say
        </h2>
        <p className="pl-score">
          <strong>{RATING.score}</strong>
          <span>out of 5, from {RATING.count} reviews</span>
        </p>
      </div>
      <ul className="pl-revs">
        {REVIEWS.map((r) => {
          const p = productById(r.product);
          return (
            <li key={r.name} className="pl-rev" style={{ ["--fam" as string]: familyById(p.family).color }}>
              <p className="pl-rev-stars" aria-label={`${r.stars} out of 5`}>
                {"■".repeat(r.stars)}
                <span>{"□".repeat(5 - r.stars)}</span>
              </p>
              <blockquote>
                <p>{r.text}</p>
              </blockquote>
              <p className="pl-rev-who">
                {r.name} · bought {p.name}
              </p>
            </li>
          );
        })}
      </ul>
      <ul className="pl-press" aria-label="In the papers">
        {PRESS.map((p) => (
          <li key={p.paper}>
            <q>{p.quote}</q>
            <span>{p.paper}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ——— free samples ——— */

export function Samples() {
  const [picked, setPicked] = useState<string[]>([]);
  const [sent, setSent] = useState(false);
  const toggle = (id: string) => {
    setSent(false);
    setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : p.length < 3 ? [...p, id] : p));
  };
  return (
    <section id="samples" className="pl-samples" data-reveal aria-labelledby="pl-samples-h">
      <div className="pl-head">
        <h2 id="pl-samples-h" className="pl-h2">
          free samples
        </h2>
        <p className="pl-intro">Not sure about a colour or a seat? Pick up to three and we post you a square of each, free.</p>
      </div>
      <ul className="pl-sample-grid">
        {SAMPLES.map((s) => (
          <li key={s.id}>
            <button type="button" className="pl-sample" aria-pressed={picked.includes(s.id)} onClick={() => toggle(s.id)} style={{ ["--c" as string]: s.color }}>
              <i aria-hidden />
              <span>{s.name}</span>
            </button>
          </li>
        ))}
      </ul>
      <div className="pl-samples-go" aria-live="polite">
        <p>{sent ? "Your samples are on their way. Not really: plainly is made up, so nothing is posted." : `${picked.length} of 3 picked.`}</p>
        <button type="button" className="pl-btn pl-btn-act" disabled={!picked.length} onClick={() => setSent(true)}>
          send my samples
        </button>
      </div>
    </section>
  );
}

/* ——— showrooms ——— */

export function Showrooms() {
  const [booked, setBooked] = useState<string | null>(null);
  return (
    <section id="showrooms" className="pl-shows" data-reveal aria-labelledby="pl-shows-h">
      <div className="pl-head">
        <h2 id="pl-shows-h" className="pl-h2">
          come and sit on it
        </h2>
        <p className="pl-intro">Three showrooms, everything on display. Book half an hour and someone will help you plan a room.</p>
      </div>
      <ul className="pl-show-list">
        {SHOWROOMS.map((s) => (
          <li key={s.city} className="pl-show">
            <span className="pl-show-city">{s.city}</span>
            <span>{s.street}</span>
            <span>{s.hours}</span>
            <button type="button" className="pl-btn pl-btn-line" onClick={() => setBooked(s.city)}>
              book a visit
            </button>
          </li>
        ))}
      </ul>
      <p className="pl-shows-note" aria-live="polite">
        {booked ? `Booked in ${booked}. Well, not quite: the showrooms are made up too, so nobody's expecting you.` : ""}
      </p>
    </section>
  );
}

/* ——— questions and the newsletter ——— */

export function Faq() {
  const [joined, setJoined] = useState(false);
  return (
    <>
      <section id="faq" className="pl-faq" data-reveal aria-labelledby="pl-faq-h">
        <h2 id="pl-faq-h" className="pl-h2">
          questions
        </h2>
        <div className="pl-faq-list">
          {FAQ.map((f) => (
            <details key={f.q} className="pl-q">
              <summary>
                <span>{f.q}</span>
                <i aria-hidden />
              </summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </section>
      <section className="pl-letter" aria-labelledby="pl-letter-h">
        <div className="pl-letter-in">
          <h2 id="pl-letter-h" className="pl-h3">
            a letter, now and then
          </h2>
          <p>We only write when we&apos;ve made something new. About four times a year.</p>
          {joined ? (
            <p className="pl-letter-done" role="status">
              Thank you. Well, nearly: plainly is made up, so nothing was sent and your address wasn&apos;t kept.
            </p>
          ) : (
            <form
              className="pl-letter-form"
              onSubmit={(e) => {
                e.preventDefault();
                setJoined(true);
              }}
            >
              <label htmlFor="pl-mail" className="sr-only">
                Email address
              </label>
              <input id="pl-mail" type="email" required placeholder="you@example.com" autoComplete="off" />
              <button type="submit" className="pl-btn pl-btn-act">
                write to me
              </button>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
