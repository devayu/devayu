"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ChairDrawing, StillLife } from "./Drawings";
import { INK } from "./content";

// How plainly is made, as a production line. The Bauhaus was about taking a thing from the
// workshop to industry, so the lesson follows one tube chair from a straight tube to your room.
// On one side a fixed drawing shows the chair as it is now; on the other, six stations scroll
// past. Each station says what I took from the Bauhaus (the dated note in the margin), what rule
// it became on screen (the paragraph), and lets you work its machine (the control).
// Voice: first person, Ayush to the visitor. Plain words; no tech names.

const STATIONS = ["bend", "paint", "make", "print", "pack", "deliver"] as const;

/* ——— the questionnaire, the paint shop's control ——— */

const COLOURS = [
  { id: "y", name: "yellow", c: INK.yellow },
  { id: "r", name: "red", c: INK.red },
  { id: "b", name: "blue", c: INK.blue },
];
const SHAPES = [
  { id: "tri", name: "triangle", kandinsky: "y" },
  { id: "sq", name: "square", kandinsky: "r" },
  { id: "ci", name: "circle", kandinsky: "b" },
] as const;

function Shape({ id }: { id: "tri" | "sq" | "ci" }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden>
      {id === "tri" && <polygon points="50,8 94,90 6,90" />}
      {id === "sq" && <rect x="10" y="10" width="80" height="80" />}
      {id === "ci" && <circle cx="50" cy="50" r="42" />}
    </svg>
  );
}

function Questionnaire() {
  const [mine, setMine] = useState<Record<string, number>>({});
  const [reveal, setReveal] = useState(false);
  const all = SHAPES.every((s) => mine[s.id] !== undefined);
  const same = SHAPES.filter((s) => COLOURS[mine[s.id] ?? -1]?.id === s.kandinsky).length;
  return (
    <div className="plh-form">
      <p className="plh-form-ask">Match yellow, red and blue to the three shapes.</p>
      <div className="plh-form-row">
        {SHAPES.map((s) => {
          const c = mine[s.id] !== undefined ? COLOURS[mine[s.id]] : null;
          const k = COLOURS.find((x) => x.id === s.kandinsky)!;
          return (
            <div key={s.id} className="plh-form-cell">
              <button
                type="button"
                className="plh-shape"
                style={{ ["--c" as string]: c?.c ?? "transparent" }}
                onClick={() => {
                  setReveal(false);
                  setMine((m) => ({ ...m, [s.id]: ((m[s.id] ?? -1) + 1) % COLOURS.length }));
                }}
              >
                <Shape id={s.id} />
                <span className="sr-only">
                  {s.name}: {c ? c.name : "empty"}. Press to change colour.
                </span>
              </button>
              {reveal && (
                <span className="plh-form-k" style={{ ["--c" as string]: k.c }}>
                  <span className="plh-mini" aria-hidden>
                    <Shape id={s.id} />
                  </span>{" "}
                  his: {k.name}
                </span>
              )}
            </div>
          );
        })}
      </div>
      <div className="plh-row">
        <button type="button" className="pl-btn pl-btn-act" disabled={!all} onClick={() => setReveal(true)}>
          compare with kandinsky
        </button>
        <p className="plh-say" aria-live="polite">
          {reveal ? `${same} of 3 match his answer.` : all ? "" : "press each shape to paint it."}
        </p>
      </div>
    </div>
  );
}

/* ——— the fixed drawing: the chair as it is at this station ——— */

function Stage({ at, t, machine, caps, apart }: { at: number; t: number; machine: boolean; caps: boolean; apart: boolean }) {
  const st = STATIONS[at];
  const seat = "#d9c39a";
  return (
    <div className="plh-stage" data-at={st}>
      <p className="plh-stage-top">
        <span>drawing no. 1 · a chair for everyone</span>
        <span>{at + 1} / 6</span>
      </p>
      <div className="plh-stage-view" aria-live="polite">
        {st === "bend" && (
          <figure className="plh-fig">
            <ChairDrawing t={t / 100} seat={seat} label={t >= 100 ? "The bent tube: a chair frame with no back legs" : `A steel tube, ${t}% bent`} />
            <figcaption>{t === 0 ? "a straight steel tube, 3 m" : t >= 100 ? "one tube, five bends, no back legs" : `bending… ${t}%`}</figcaption>
          </figure>
        )}
        {st === "paint" && (
          <figure className="plh-fig plh-fig-paint">
            <span className="plh-tag">seating</span>
            <ChairDrawing seat={INK.blue} label="The chair, marked as seating, with a red add-to-cart button beside it" />
            <span className="plh-fake-btn">add to cart · €249</span>
            <figcaption>blue says seating. red says you can act.</figcaption>
          </figure>
        )}
        {st === "make" && (
          <figure className="plh-fig">
            <span className="plh-run" data-machine={machine || undefined}>
              {Array.from({ length: machine ? 9 : 1 }, (_, i) => (
                <span key={i}>
                  <ChairDrawing seat={seat} />
                </span>
              ))}
            </span>
            <figcaption>
              <span>{machine ? "made by machine · 60 a day" : "made by hand · three days each"}</span>
              <strong>{machine ? "€249" : "€780"}</strong>
            </figcaption>
          </figure>
        )}
        {st === "print" && (
          <div className="plh-leaf" data-caps={caps || undefined}>
            <span className="plh-leaf-holes" aria-hidden />
            <p className="plh-leaf-top">
              <span>{caps ? "Seating" : "seating"}</span>
              <span>{caps ? "Sheet 01" : "sheet 01"}</span>
            </p>
            <span className="plh-leaf-art">
              <ChairDrawing seat={seat} />
            </span>
            <p className="plh-leaf-name">{caps ? "The Tube Chair" : "the tube chair"}</p>
            <p className="plh-leaf-size">{caps ? "W 46 × H 80 × D 58 cm" : "w 46 × h 80 × d 58 cm"}</p>
            <ul className="plh-leaf-adv">
              <li>{caps ? "Frame Bent From A Single Tube" : "frame bent from a single tube"}</li>
              <li>{caps ? "Seat And Back Swap In Five Minutes" : "seat and back swap in five minutes"}</li>
            </ul>
          </div>
        )}
        {st === "pack" && (
          <figure className="plh-fig plh-fig-pack" data-apart={apart || undefined}>
            <ChairDrawing seat={seat} apart={apart} label={apart ? "The chair in three parts: frame, seat and back" : "The chair, put together"} />
            {apart && (
              <ul className="plh-labels" aria-hidden>
                <li className="plh-l-back">back</li>
                <li className="plh-l-seat">seat</li>
                <li className="plh-l-frame">frame</li>
              </ul>
            )}
            <figcaption>{apart ? "three parts, four screws, one flat box" : "ready to pack"}</figcaption>
          </figure>
        )}
        {st === "deliver" && (
          <figure className="plh-fig plh-fig-room">
            <StillLife lamp="night" label="The chair at home, beside the four tables, a teapot and the night lamp" />
            <figcaption>delivered, with the rest of the catalogue</figcaption>
          </figure>
        )}
      </div>
      <ol className="plh-route" aria-label="The line">
        {STATIONS.map((s, i) => (
          <li key={s} data-done={i < at || undefined} data-here={i === at || undefined}>
            {s}
          </li>
        ))}
      </ol>
    </div>
  );
}

/* ——— a station: what I did, the Bauhaus note in the margin, and its control ——— */

function Station({
  i,
  name,
  title,
  year,
  who,
  note,
  children,
  control,
  setAt,
}: {
  i: number;
  name: string;
  title: string;
  year: string;
  who: string;
  note: string;
  children: React.ReactNode;
  control: React.ReactNode;
  setAt: (i: number) => void;
}) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setAt(i), { rootMargin: "-45% 0px -45% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, [i, setAt]);
  return (
    <section ref={ref} className="plh-station" aria-labelledby={`plh-st-${i}`}>
      <p className="plh-station-n">
        station {i + 1} · {name}
      </p>
      <h2 id={`plh-st-${i}`} className="pl-h2 plh-station-h">
        {title}
      </h2>
      <div className="plh-station-body">{children}</div>
      <aside className="plh-note" aria-label="At the Bauhaus">
        <p className="plh-note-when">
          <span>{year}</span>
          {who}
        </p>
        <p>{note}</p>
      </aside>
      <div className="plh-control">{control}</div>
    </section>
  );
}

export default function Lesson() {
  const [at, setAt] = useState(0);
  const [t, setT] = useState(0);
  const [machine, setMachine] = useState(false);
  const [caps, setCaps] = useState(false);
  const [apart, setApart] = useState(false);

  return (
    <>
      {/* ——— the title block of the drawing set: the question ——— */}
      <section className="plh-title" aria-labelledby="plh-q">
        <div className="plh-title-sheet">
          <p className="pl-label">how plainly is made</p>
          <h1 id="plh-q" className="pl-h1 plh-q">
            can everyday things be simple, useful and cheap, and still be art?
          </h1>
          <dl className="plh-block">
            <div>
              <dt>started from</dt>
              <dd>
                I was looking at Bauhaus design and kept coming back to one idea: everyday objects and rooms should be useful,
                simple and within anyone&apos;s reach, by bringing art, craft and modern machines together.
              </dd>
            </div>
            <div>
              <dt>seen most in</dt>
              <dd>furniture, lamps and buildings</dd>
            </div>
            <div>
              <dt>so I made</dt>
              <dd>
                plainly, a made-up company that draws everyday things and has them made by machine. To show how, I followed one
                chair down its line, from a straight tube to your room.
              </dd>
            </div>
          </dl>
          <p className="plh-start">scroll to start the line ↓</p>
        </div>
      </section>

      {/* ——— the line ——— */}
      <div className="plh-line">
        <div className="plh-stage-wrap">
          <Stage at={at} t={at > 0 ? 100 : t} machine={machine} caps={caps} apart={apart} />
        </div>
        <div className="plh-stations">
          <Station
            i={0}
            name="the bending shop"
            title="start from what it's for"
            year="1925"
            who="marcel breuer"
            note="Breuer said the idea for his steel chair came from his bicycle's handlebars: if a tube could be bent into handlebars, it could be bent into a chair."
            setAt={setAt}
            control={
              <label className="plh-slide">
                <span>bend the tube</span>
                <input
                  type="range"
                  min={0}
                  max={100}
                  step={1}
                  value={t}
                  onChange={(e) => setT(+e.target.value)}
                  aria-valuetext={t >= 100 ? "fully bent into a chair" : `${t} percent bent`}
                />
              </label>
            }
          >
            <p>
              A chair is for sitting, so I started with the least that will hold you up: one steel tube, bent five times. It has no
              back legs, so it gives a little as you sit.
            </p>
            <p>That became the rule for the shop: every product is shown as what it is, a plain side drawing and its sizes. No mood photos.</p>
          </Station>

          <Station
            i={1}
            name="the paint shop"
            title="colour has a job"
            year="1923"
            who="wassily kandinsky"
            note="Kandinsky asked people to match yellow, red and blue to a triangle, a square and a circle. The school's wall painters used colour to say what each part of a building was for."
            setAt={setAt}
            control={<Questionnaire />}
          >
            <p>The chair isn&apos;t painted to look nice. Its colour is a signal: blue says seating, yellow says lighting, black says tables and tableware.</p>
            <p>Red is kept for one job across the whole shop: it marks something you can do, like the button beside the chair.</p>
          </Station>

          <Station
            i={2}
            name="the factory"
            title="drawn by hand, made by machine"
            year="1924"
            who="the glass table lamp"
            note="The Bauhaus's famous glass lamp looked machine-made but was put together by hand, and cost about half a month's average wage. Its factory-made bedside lamps and its wallpaper were what actually sold."
            setAt={setAt}
            control={
              <div className="plh-switch" role="group" aria-label="How it's made">
                <button type="button" aria-pressed={!machine} onClick={() => setMachine(false)}>
                  made by hand
                </button>
                <button type="button" aria-pressed={machine} onClick={() => setMachine(true)}>
                  made by machine
                </button>
              </div>
            }
          >
            <p>The chair is drawn once, carefully, then made by machine, again and again. That&apos;s what lets it cost €249 instead of a month&apos;s wages.</p>
            <p>So the price is never hidden: it&apos;s on every catalogue sheet and inside every button in the shop.</p>
          </Station>

          <Station
            i={3}
            name="the print room"
            title="one alphabet"
            year="1925"
            who="herbert bayer and the catalogue"
            note="From 1925 the Bauhaus printed everything in small letters (why have two alphabets when one says the same?) and sold its products from loose catalogue sheets, one object per sheet."
            setAt={setAt}
            control={
              <div className="plh-switch" role="group" aria-label="Letters">
                <button type="button" aria-pressed={!caps} onClick={() => setCaps(false)}>
                  one alphabet
                </button>
                <button type="button" className="plh-caps" aria-pressed={caps} onClick={() => setCaps(true)}>
                  Two Alphabets
                </button>
              </div>
            }
          >
            <p>The finished chair gets one loose sheet in the catalogue: a drawing, its sizes, what it&apos;s good for and its price.</p>
            <p>Every word in the shop is lowercase, in one family of type. Switch the sheet to capitals and see which reads more calmly.</p>
          </Station>

          <Station
            i={4}
            name="packing"
            title="motion shows how it's built"
            year="1924"
            who="marianne brandt"
            note="Brandt built her tea infuser from plain shapes, a half sphere, a disc and a cross, so you can see exactly how it goes together."
            setAt={setAt}
            control={
              <button type="button" className="pl-btn pl-btn-act" aria-pressed={apart} onClick={() => setApart((a) => !a)}>
                {apart ? "put it back together" : "take it apart"}
              </button>
            }
          >
            <p>Before it ships, the chair comes apart into a frame, a seat and a back, and goes flat into one box.</p>
            <p>That&apos;s the only kind of motion the shop uses: parts slide along straight lines to show how things work, then stop. Nothing floats or bounces for decoration.</p>
          </Station>

          <Station
            i={5}
            name="your room"
            title="what it became"
            year="2026"
            who="plainly"
            note="Everything on this line is in the shop, laid out like a real furniture brand's site: a catalogue, a chair you build, a set for one room, samples, showrooms and a cart."
            setAt={setAt}
            control={
              <Link href="/lab/plainly" className="pl-btn pl-btn-act">
                visit the shop
              </Link>
            }
          >
            <p>The chair arrives with a stool, two lamps, four tables and a teapot, all made the same way. Where to find each idea:</p>
            <ul className="plh-where">
              <li>
                <Link href="/lab/plainly#catalogue">plain drawings, on every catalogue sheet</Link>
              </li>
              <li>
                <Link href="/lab/plainly#catalogue">colour with a job, in the family tags and red buttons</Link>
              </li>
              <li>
                <Link href="/lab/plainly#chair">the price, inside the add-to-cart button</Link>
              </li>
              <li>
                <Link href="/lab/plainly">one alphabet, everywhere</Link>
              </li>
              <li>
                <Link href="/lab/plainly#catalogue">straight-line motion, in the cart sliding in</Link>
              </li>
            </ul>
          </Station>
        </div>
      </div>
    </>
  );
}
