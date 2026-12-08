"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

// How Side by Side is made, as a papier collé you make yourself. On the canvas is a charcoal
// sketch of a café table; beside it, five cut papers (a drawing, faux bois, newsprint, a painted
// paper, a grey card). Paste them on in any order. Each one is an idea taken from Cubism, and
// pasting it pins up its wall label, the way a museum labels a work: what I saw in Cubism, the
// rule it became on screen, and something to try. When all five are on, the picture is finished
// and points you to the café.
// Voice: first person, Ayush to the visitor. Plain words; no tech names.

type PieceId = "sides" | "wood" | "letters" | "colour" | "flat";
const PIECES: { id: PieceId; paper: string; title: string; mat: string }[] = [
  { id: "sides", paper: "a charcoal drawing", title: "every side at once", mat: "tch-mat-drawing" },
  { id: "wood", paper: "faux bois", title: "real surfaces, not pictures of them", mat: "tc-mat-faux-bois" },
  { id: "letters", paper: "newsprint", title: "letters cut from real print", mat: "tc-mat-newsprint" },
  { id: "colour", paper: "a painted paper", title: "colour arrives late, side by side", mat: "tch-mat-colour" },
  { id: "flat", paper: "grey card", title: "flat planes, shallow space", mat: "tch-mat-card" },
];

/* ——— the try-its ——— */

function Sides() {
  const [both, setBoth] = useState(false);
  return (
    <div className="tch-try">
      <svg viewBox="0 0 160 120" className="tch-cup" aria-label={both ? "A cup seen from the front and from above at once" : "A cup seen from the front"} role="img">
        <path d="M45 40 V96 Q45 104 53 104 H97 Q105 104 105 96 V40" fill="#F3EEE2" stroke="#2A2622" strokeWidth="3" />
        <ellipse cx="75" cy="40" rx="30" ry="8" fill="#5C4128" stroke="#2A2622" strokeWidth="3" />
        <path d="M105 56 Q124 56 124 70 Q124 84 105 84" fill="none" stroke="#2A2622" strokeWidth="5" />
        {both && (
          <g className="tch-top">
            <circle cx="75" cy="40" r="30" fill="#5C4128" stroke="#2A2622" strokeWidth="3" opacity="0.85" />
            <circle cx="75" cy="40" r="22" fill="#3a281a" />
            <rect x="30" y="98" width="90" height="10" fill="#B8894A" stroke="#2A2622" strokeWidth="2" />
          </g>
        )}
      </svg>
      <div className="tch-switch" role="group" aria-label="Views">
        <button type="button" aria-pressed={!both} onClick={() => setBoth(false)}>
          one view
        </button>
        <button type="button" aria-pressed={both} onClick={() => setBoth(true)}>
          two views at once
        </button>
      </div>
    </div>
  );
}

const MATS = [
  { id: "plain", name: "plain", cls: "tch-mat-plain" },
  { id: "news", name: "newsprint", cls: "tc-mat-newsprint" },
  { id: "wood", name: "faux bois", cls: "tc-mat-faux-bois" },
  { id: "oil", name: "oilcloth", cls: "tc-mat-oilcloth" },
];

function Wood() {
  const [m, setM] = useState(2);
  return (
    <div className="tch-try">
      <div className={`tch-menu ${MATS[m].cls}`}>
        <b>vin</b>
        <span>rouge du patron · 3,50 €</span>
        <span>blanc sec · 3,50 €</span>
      </div>
      <div className="tch-switch" role="group" aria-label="Paper">
        {MATS.map((x, i) => (
          <button key={x.id} type="button" aria-pressed={m === i} onClick={() => setM(i)}>
            {x.name}
          </button>
        ))}
      </div>
    </div>
  );
}

const ENDINGS = [
  { end: "RNAL", says: "journal: the newspaper on the table" },
  { end: "ER", says: "jouer: to play, as in the music tonight" },
  { end: "R", says: "jour: the day, and the dish of the day" },
];

function Letters() {
  const [e, setE] = useState<number | null>(null);
  return (
    <div className="tch-try">
      <p className="tch-jou" aria-live="polite">
        <span className="tch-jou-cut">JOU</span>
        <span className="tch-jou-end">{e === null ? "…" : ENDINGS[e].end}</span>
      </p>
      <p className="tch-say">{e === null ? "a word cut off mid-way, as Picasso pasted it in 1912." : ENDINGS[e].says}</p>
      <div className="tch-switch" role="group" aria-label="Finish the word">
        {ENDINGS.map((x, i) => (
          <button key={x.end} type="button" aria-pressed={e === i} onClick={() => setE(i)}>
            JOU{x.end}
          </button>
        ))}
      </div>
    </div>
  );
}

function Colour() {
  const [joined, setJoined] = useState(false);
  return (
    <div className="tch-try">
      <div className="tch-contrast" data-joined={joined || undefined}>
        <span className="tch-ground tch-g1">
          <i />
        </span>
        <span className="tch-ground tch-g2">
          <i />
        </span>
        <span className="tch-bridge" aria-hidden />
      </div>
      <p className="tch-say" aria-live="polite">
        {joined ? "Joined up: the two small squares are exactly the same grey." : "Which small square is lighter?"}
      </p>
      <div className="tch-switch">
        <button type="button" aria-pressed={joined} onClick={() => setJoined((j) => !j)}>
          {joined ? "set them apart again" : "join them up"}
        </button>
      </div>
    </div>
  );
}

function Flat() {
  const [deep, setDeep] = useState(false);
  return (
    <div className="tch-try">
      <div className="tch-planes" data-deep={deep || undefined} aria-hidden>
        <i />
        <i />
        <i />
        <i />
      </div>
      <div className="tch-switch" role="group" aria-label="Space">
        <button type="button" aria-pressed={!deep} onClick={() => setDeep(false)}>
          flat planes
        </button>
        <button type="button" aria-pressed={deep} onClick={() => setDeep(true)}>
          a 3D camera
        </button>
      </div>
      <p className="tch-say" aria-live="polite">
        {deep ? "A 3D room: it looks like a computer made it, and your eye has to travel into it." : "Planes stacked close to the surface: everything stays in reach."}
      </p>
    </div>
  );
}

const LABELS: Record<PieceId, { who: string; was: string; now: string; tryIt: string; demo: React.ReactNode }> = {
  sides: {
    who: "Picasso and Braque, Paris, 1908–14",
    was: "Cubism painted a thing from several sides in one picture: the rim of a cup from above, its body from the front, at once, while keeping the canvas flat.",
    now: "So the still life on the café's table is built of flat planes, and each plane changes to another side as you walk round the table. Nothing turns like a 3D model.",
    tryIt: "Switch the cup between one view and two views at once.",
    demo: <Sides />,
  },
  wood: {
    who: "Georges Braque, Sorgues, 1912",
    was: "Braque, who had trained as a house painter, glued wallpaper printed to look like wood onto his drawing: his first papier collé. Picasso pasted printed oilcloth onto a canvas the same year.",
    now: "So the menu isn't a list on a white page: each part is cut from its own material. Coffee on newsprint, wine on faux bois, food on oilcloth, late night on wallpaper.",
    tryIt: "Paste the wine list onto different papers.",
    demo: <Wood />,
  },
  letters: {
    who: "Picasso, Still Life with Chair Caning, 1912",
    was: "Cubist pictures carry letters from real print: JOU from le journal, BAR, BAL. Cut off mid-word, they become puns: JOU is also jouer, to play.",
    now: "So the stencilled letters live in the pictures, like BAL painted on the table. But anything you need to read (hours, prices, the address) is whole words, set plain.",
    tryIt: "Finish the word three ways.",
    demo: <Letters />,
  },
  colour: {
    who: "Sonia and Robert Delaunay, Paris, 1912–13",
    was: "Early Cubism kept to browns, greys and ochres. The Delaunays brought colour back, setting colours side by side so each one changes how its neighbour looks.",
    now: "So the café starts in ochre and umber, and colour arrives with the music: each night of the week gets its own pair of colours, side by side.",
    tryIt: "Look at the two small squares, then join them up.",
    demo: <Colour />,
  },
  flat: {
    who: "Picasso and Braque, Paris, 1910–14",
    was: "Cubist space is shallow. Planes overlap close to the surface instead of opening a deep room behind it, and the canvas stays visibly flat.",
    now: "So nothing on the site recedes: there's no 3D camera and no parallax tunnel. Planes overlap, slide a few pixels and stop, and the room is three flat bands seen from three sides.",
    tryIt: "Switch the planes to a 3D camera and back.",
    demo: <Flat />,
  },
};

export default function Lesson() {
  const [pasted, setPasted] = useState<PieceId[]>([]);
  const last = useRef<PieceId | null>(null);
  const done = pasted.length === PIECES.length;

  // On a phone the newest label sits just under the tray: bring its top into view. On a wide screen
  // it appears beside the pinned canvas, so nothing needs to scroll.
  useEffect(() => {
    if (!last.current || !window.matchMedia("(max-width: 900px)").matches) return;
    document.getElementById(`tch-${last.current}`)?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
  }, [pasted]);

  const paste = (id: PieceId) => {
    if (pasted.includes(id)) return;
    last.current = id;
    setPasted((p) => [...p, id]);
  };
  const pasteAll = () => {
    last.current = null;
    setPasted(PIECES.map((p) => p.id));
  };

  return (
    <div className="tch">
      <header className="tch-q">
        <p className="tc-kicker">how side by side is made</p>
        <h1 className="tc-h1 tch-q-h">can you show every side of a café at once, and still tell people when it&apos;s open?</h1>
        <p className="tch-story">
          I was exploring the design language of Cubism: a café table painted from several sides at once, newspaper and wallpaper
          glued onto the canvas, letters from shop signs. So I made up a Paris café, Side by Side, and gave it a real café&apos;s
          website.
        </p>
        <p className="tch-story">This page is a papier collé. Paste the five papers onto the drawing, in any order: each one is an idea.</p>
      </header>

      <div className="tch-work">
        <div className="tch-pin">
          <div className="tch-canvas" aria-label={`The collage, ${pasted.length} of 5 papers pasted`} role="img">
            <svg className="tch-sketch" viewBox="0 0 400 300" aria-hidden>
              <ellipse cx="200" cy="215" rx="170" ry="48" fill="none" stroke="#2A2622" strokeWidth="2" />
              <path d="M120 90 V200 M150 70 V205 M120 90 Q135 60 150 70" fill="none" stroke="#2A2622" strokeWidth="2" />
              <path d="M210 120 L215 200 M260 120 L255 200 M210 120 Q235 110 260 120" fill="none" stroke="#2A2622" strokeWidth="2" />
              <path d="M290 150 Q330 120 360 160 Q330 200 290 170" fill="none" stroke="#2A2622" strokeWidth="2" />
              <path d="M40 40 L380 30 M30 260 L390 270" stroke="#2A2622" strokeWidth="1" opacity="0.4" />
            </svg>
            {PIECES.map((p) => (
              <span key={p.id} className={`tch-piece tch-at-${p.id} ${p.mat}`} data-on={pasted.includes(p.id) || undefined} aria-hidden>
                {p.id === "letters" && <b>JOU</b>}
                {p.id === "colour" && (
                  <>
                    <i />
                    <i />
                  </>
                )}
              </span>
            ))}
            {done && <span className="tch-signed">side by side, 2026</span>}
          </div>

          <div className="tch-tray">
            <p className="tch-tray-h">{done ? "all five papers are on." : "papers to paste"}</p>
            <ul>
              {PIECES.map((p, i) => (
                <li key={p.id}>
                  <button type="button" className="tch-cut" disabled={pasted.includes(p.id)} onClick={() => paste(p.id)}>
                    <span className={`tch-swatch ${p.mat}`} aria-hidden />
                    <span className="tch-cut-text">
                      <small>{p.paper}</small>
                      {p.title}
                    </span>
                    <span className="tch-cut-state">{pasted.includes(p.id) ? `pasted, ${pasted.indexOf(p.id) + 1}` : "paste"}</span>
                  </button>
                  {i === 0 && !pasted.length && <span className="sr-only">Press a paper to paste it onto the drawing.</span>}
                </li>
              ))}
            </ul>
            {!done && pasted.length < 5 && (
              <button type="button" className="tch-all" onClick={pasteAll}>
                paste them all at once
              </button>
            )}
          </div>
        </div>

        <div className="tch-labels" aria-live="polite">
          {done && (
            <section className="tch-label tch-end" aria-labelledby="tch-end-h">
              <h2 id="tch-end-h" className="tch-label-h">
                what it became
              </h2>
              <p>
                The finished picture is a café&apos;s website: hours, tonight&apos;s music in two sets, the menu, a table to book and how
                to get there, for a café that doesn&apos;t exist. Where each paper ended up:
              </p>
              <ul className="tch-where">
                <li>
                  <Link href="/lab/side-by-side">every side at once: the still life on the table</Link>
                </li>
                <li>
                  <Link href="/lab/side-by-side#menu">real surfaces: the papier-collé menu</Link>
                </li>
                <li>
                  <Link href="/lab/side-by-side">cut letters: BAL on the table; plain words in the facts</Link>
                </li>
                <li>
                  <Link href="/lab/side-by-side#week">colour side by side: this week&apos;s music</Link>
                </li>
                <li>
                  <Link href="/lab/side-by-side#room">flat planes: the room from three sides</Link>
                </li>
              </ul>
              <Link href="/lab/side-by-side" className="tc-btn">
                to the café →
              </Link>
            </section>
          )}
          {!pasted.length && <p className="tch-empty">Nothing pasted yet. Press a paper to paste it, and its label appears here.</p>}
          {[...pasted].reverse().map((id) => {
            const n = pasted.indexOf(id);
            const newest = n === pasted.length - 1;
            const p = PIECES.find((x) => x.id === id)!;
            const l = LABELS[id];
            return (
              <article key={id} id={`tch-${id}`} className="tch-label" data-new={newest || undefined} aria-labelledby={`tch-${id}-h`}>
                <p className="tch-label-top">
                  <span>
                    paper {n + 1} · {p.paper}
                  </span>
                  <span>{l.who}</span>
                </p>
                <h2 id={`tch-${id}-h`} className="tch-label-h">
                  {p.title}
                </h2>
                <div className="tch-label-body">
                  <div>
                    <p>
                      <b>In Cubism:</b> {l.was}
                    </p>
                    <p>
                      <b>On screen:</b> {l.now}
                    </p>
                    <p className="tch-tryit">
                      <b>Try it:</b> {l.tryIt}
                    </p>
                  </div>
                  {l.demo}
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {pasted.length > 0 && !done && (
        <div className="tch-dock" role="group" aria-label="Papers left to paste">
          <p>paste next:</p>
          {PIECES.filter((x) => !pasted.includes(x.id)).map((x) => (
            <button key={x.id} type="button" onClick={() => paste(x.id)}>
              <span className={`tch-swatch ${x.mat}`} aria-hidden />
              {x.paper}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
