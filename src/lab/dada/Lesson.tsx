"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Portrait, TopHat } from "./art";
import { dice, freshSeed } from "./chance";
import Cut from "./Cut";

// How Hat Night is made, the way Dada made a poem: the five ideas are slips in a hat. You pull them
// out one at a time, in the order they leave the hat, and the page builds tonight's bill as you go.
// Each slip opens into its own little layout (a recipe card, a typecase, three voice lanes, a
// collage board, an information card), with what I took from Dada, the rule it became, and
// something to try. When the hat is empty, the bill points you to the cabaret.
// Voice: first person, Ayush to the visitor. Plain words; no tech names.

type SlipId = "chance" | "type" | "voices" | "cut" | "facts";
const ORDER: SlipId[] = ["chance", "type", "voices", "cut", "facts"];
const TITLES: Record<SlipId, string> = {
  chance: "chance, with rules you can see",
  type: "a small typecase, mixed by word",
  voices: "many voices, each in its own lane",
  cut: "cut it, don't blend it",
  facts: "the nonsense never touches the facts",
};
const NTH = ["first", "second", "third", "fourth", "fifth"];

/* ——— the slips' try-its ——— */

const LINE = ["the", "hat", "decides", "when,", "never", "what"];

function Recipe() {
  const [seed, setSeed] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);
  const words = seed === null ? LINE : dice(seed).shuffle(LINE);
  return (
    <div className="hnh-recipe">
      <p className="hnh-words" aria-live="polite">
        {words.map((w, i) => (
          <span key={`${w}-${i}`} className="hnh-word" style={{ ["--r" as string]: copied ? "0deg" : `${[-3, 2, -1, 3, -2, 1][i]}deg` }}>
            {w}
          </span>
        ))}
      </p>
      <p className="hnh-row">
        <button
          type="button"
          className="hn-btn"
          disabled={copied}
          onClick={() => {
            setSeed(freshSeed());
          }}
        >
          shake the bag
        </button>
        <button type="button" className="hn-btn hn-btn-red" disabled={seed === null} aria-pressed={copied} onClick={() => setCopied((c) => !c)}>
          {copied ? "start again" : "copy conscientiously"}
        </button>
      </p>
      <p className="hn-note">{copied ? "Copied. This is your poem now, and it won't move again." : seed === null ? "Six words, in the bag." : "Shake again, or copy it down."}</p>
    </div>
  );
}

function Typecase() {
  const [name, setName] = useState("");
  const [seed, setSeed] = useState(7);
  const words = (name.trim() || "your name here").split(/\s+/).slice(0, 5);
  const text = words.map((w, i) => (i === words.length - 1 ? `*${w}` : w)).join(" ");
  return (
    <div className="hnh-case">
      <label className="hnh-case-in">
        <span>type your name, or anything</span>
        <input value={name} maxLength={40} onChange={(e) => setName(e.target.value)} placeholder="your name here" autoComplete="off" />
      </label>
      <div className="hnh-case-out">
        <Cut text={text} seed={seed} as="p" />
      </div>
      <p className="hnh-row">
        <button type="button" className="hn-btn" onClick={() => setSeed((s) => s + 1)}>
          set it again
        </button>
      </p>
    </div>
  );
}

const VOICES = [
  { id: "de", name: "voice one", words: ["zinn", "zinn", "brumm", "ö", "tuba", "tuba", "bim", "ssss"] },
  { id: "en", name: "voice two", words: ["the", "admiral", "looks", "for", "a", "house", "to", "rent"] },
  { id: "fr", name: "voice three", words: ["hat", "hat", "klapp", "hat", "kettle", "rattle", "hat", "bim"] },
];

function Voices() {
  const [on, setOn] = useState<Record<string, boolean>>({ de: true, en: true, fr: true });
  const [beat, setBeat] = useState(-1);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    if (!playing) return;
    const t = window.setInterval(() => setBeat((b) => (b + 1) % 8), 420);
    return () => window.clearInterval(t);
  }, [playing]);
  return (
    <div className="hnh-voices">
      <ol className="hnh-lanes">
        {VOICES.map((v) => (
          <li key={v.id} className="hnh-lane" data-off={!on[v.id] || undefined}>
            <button type="button" className="hnh-lane-btn" aria-pressed={on[v.id]} onClick={() => setOn((o) => ({ ...o, [v.id]: !o[v.id] }))}>
              {v.name}: {on[v.id] ? "on" : "off"}
            </button>
            <span className="hnh-lane-words" aria-hidden>
              {v.words.map((w, i) => (
                <span key={i} data-now={beat === i || undefined}>
                  {w}
                </span>
              ))}
            </span>
          </li>
        ))}
      </ol>
      <p className="hnh-row">
        <button type="button" className="hn-btn hn-btn-red" aria-pressed={playing} onClick={() => setPlaying((p) => !p)}>
          {playing ? "stop" : "all three at once"}
        </button>
        <button type="button" className="hn-btn" onClick={() => setBeat((b) => (b + 1) % 8)}>
          one word at a time
        </button>
      </p>
    </div>
  );
}

function Collage() {
  const [blend, setBlend] = useState(false);
  return (
    <div className="hnh-collage" data-blend={blend || undefined}>
      <div className="hnh-board" aria-hidden>
        <span className="hnh-piece hnh-p1">
          <Portrait hat="top" ink="red" />
        </span>
        <span className="hnh-piece hnh-p2">
          <Portrait hat="bowler" ink="black" />
        </span>
        <span className="hnh-piece hnh-p3 hn-f-wood">HAT</span>
        <span className="hnh-piece hnh-p4 hn-f-didone">night</span>
        <span className="hnh-piece hnh-p5" />
      </div>
      <p className="hnh-row" role="group" aria-label="Edges">
        <button type="button" className="hn-btn" aria-pressed={!blend} onClick={() => setBlend(false)}>
          cut
        </button>
        <button type="button" className="hn-btn" aria-pressed={blend} onClick={() => setBlend(true)}>
          blended
        </button>
      </p>
      <p className="hn-note">{blend ? "Soft edges and fades: the pieces melt into mush." : "Hard edges: every piece stays itself."}</p>
    </div>
  );
}

function Facts() {
  const [dada, setDada] = useState(false);
  const facts = ["fri 11 dec", "doors 20.00", "first act 20.30", "the old tram depot, shed 3", "standing €12", "18+"];
  return (
    <div className="hnh-facts" data-dada={dada || undefined}>
      <ul className="hnh-card">
        {facts.map((f, i) => (
          <li key={f} style={{ ["--r" as string]: `${[-14, 9, -6, 12, -10, 7][i]}deg`, ["--x" as string]: `${[30, -40, 20, -10, 45, -25][i]}px` }} className={dada ? ["hn-f-wood", "hn-f-didone", "hn-f-grot", "hn-f-type", "hn-f-wood", "hn-f-didone"][i] : undefined}>
            {f}
          </li>
        ))}
      </ul>
      <p className="hnh-row">
        <button type="button" className="hn-btn" aria-pressed={dada} onClick={() => setDada((d) => !d)}>
          {dada ? "set the facts plain again" : "make the facts dada too"}
        </button>
      </p>
      <p className="hn-note">{dada ? "When does it start? Where is it? Good luck." : "Plain: you can find the time in a second."}</p>
    </div>
  );
}

/* ——— a slip, opened ——— */

const SLIPS: Record<SlipId, { year: string; was: string; now: string; tryIt: string; demo: React.ReactNode }> = {
  chance: {
    year: "zurich, 1920",
    was: "Tristan Tzara's recipe for a Dada poem: take a newspaper, cut out each word, put them in a bag, shake it gently, take them out one after the other in the order they leave the bag, and copy conscientiously.",
    now: "So Hat Night's running order is drawn from the hat: a new order for every visitor. But chance has rules here: it's drawn once, then kept when you copy it down, and only the order changes. Who's on, the date, the doors and the price never move.",
    tryIt: "Shake the bag, then copy conscientiously.",
    demo: <Recipe />,
  },
  type: {
    year: "zurich, 1916",
    was: "Dada posters and magazines were set from whatever type the printer had in the case, many faces on one page. But they mixed by word and by line, not letter by letter: Hugo Ball's poem \"Karawane\" is printed in a jumble of faces and you can still read every line.",
    now: "So every heading is set from a small case of four faces, mixed by word, with one red word. Everything you read for longer is in one plain roman. No ransom-note letters.",
    tryIt: "Type your name and see it set from the case. Set it again for a new mix.",
    demo: <Typecase />,
  },
  voices: {
    year: "cabaret voltaire, 1916",
    was: "In March 1916 Huelsenbeck, Janco and Tzara performed a simultaneous poem: three voices in German, English and French, speaking, singing and whistling at once.",
    now: "So the poster lets lots happen at once, slips of nonsense scattered everywhere. But each voice keeps its own lane: the scattered slips never cross the bill you actually read, and you can turn the noise off.",
    tryIt: "Play all three voices at once, then switch them off one by one.",
    demo: <Voices />,
  },
  cut: {
    year: "berlin, 1919",
    was: "Hannah Höch made her photomontages by cutting pictures out of newspapers and magazines with scissors and gluing them down, the edges hard and visible.",
    now: "So every picture here is cut paper: halftone portraits, hard edges, things pasted on top of each other. No fades, no blur, no see-through layers.",
    tryIt: "Switch the collage between cut and blended, and see which one you can still read.",
    demo: <Collage />,
  },
  facts: {
    year: "zurich, today",
    was: "The Cabaret Voltaire, where Dada began in 1916, still runs as a venue. Its website is a plain list of dates, times and prices.",
    now: "So the nonsense stays in the headings and the pictures. Dates, doors, prices, directions and the ticket buttons are always set plain, in the same place, so you know when to turn up.",
    tryIt: "Make the facts Dada too, and try to find when it starts.",
    demo: <Facts />,
  },
};

function Slip({ id, n }: { id: SlipId; n: number }) {
  const s = SLIPS[id];
  return (
    <article id={`hnh-${id}`} className={`hnh-slip hnh-slip-${id}`} aria-labelledby={`hnh-${id}-h`}>
      <p className="hnh-slip-top">
        <span>{NTH[n]} out of the hat</span>
        <span>{s.year}</span>
      </p>
      <h2 id={`hnh-${id}-h`} className="hnh-slip-h">
        {TITLES[id]}
      </h2>
      <div className="hnh-slip-body">
        <div className="hnh-slip-text">
          <p className="hnh-was">
            <b>In Dada:</b> {s.was}
          </p>
          <p>
            <b>On screen:</b> {s.now}
          </p>
          <p className="hnh-try">
            <b>Try it:</b> {s.tryIt}
          </p>
        </div>
        <div className="hnh-slip-demo">{s.demo}</div>
      </div>
    </article>
  );
}

export default function Lesson() {
  const [order, setOrder] = useState<SlipId[]>(ORDER);
  const [out, setOut] = useState(0);
  const [shaking, setShaking] = useState(false);
  const last = useRef<string | null>(null);

  // a fresh hat for every visit
  useEffect(() => {
    const id = requestAnimationFrame(() => setOrder(dice(freshSeed()).shuffle(ORDER)));
    return () => cancelAnimationFrame(id);
  }, []);

  useEffect(() => {
    if (!last.current) return;
    document.getElementById(last.current)?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
  }, [out]);

  const pull = (all = false) => {
    if (out >= 5 || shaking) return;
    const next = all ? 5 : out + 1;
    const go = () => {
      last.current = `hnh-${order[out]}`;
      setOut(next);
      setShaking(false);
    };
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) go();
    else {
      setShaking(true);
      window.setTimeout(go, 500);
    }
  };

  const pulled = order.slice(0, out);
  const empty = out >= 5;

  return (
    <div className="hnh">
      <header className="hnh-q">
        <p className="hn-kicker">how hat night is made</p>
        <Cut text="can a page run on chance and nonsense and still tell you when to *turn up?" seed={41} as="h1" className="hnh-q-h" />
        <p className="hnh-story">
          I was exploring the design language of Dada: poems pulled out of a hat, posters set in every typeface the printer had,
          nights of noise at a cabaret in Zurich. So I made up a weekly cabaret, Hat Night, and gave it a real venue&apos;s website.
        </p>
        <p className="hnh-story">
          This page works the way Dada worked. The five ideas are in a hat. Pull them out one at a time, in the order they come.
        </p>
      </header>

      <div className="hnh-stage">
        <aside className="hnh-side">
          <button type="button" className="hnh-hat" data-shake={shaking || undefined} onClick={() => pull()} disabled={empty} aria-describedby="hnh-left">
            <TopHat className="hnh-hat-svg" />
            <span className="hnh-hat-slips" aria-hidden>
              {Array.from({ length: 5 - out }, (_, i) => (
                <i key={i} />
              ))}
            </span>
            <span className="hnh-hat-label">{empty ? "the hat is empty" : "pull a slip"}</span>
          </button>
          <p id="hnh-left" className="hnh-left">
            {empty ? "All five are out." : `${5 - out} ${5 - out === 1 ? "slip" : "slips"} left in the hat.`}
          </p>
          {!empty && (
            <button type="button" className="hnh-all" onClick={() => pull(true)}>
              tip the whole hat out
            </button>
          )}
          <div className="hnh-bill" aria-label="The bill so far">
            <p className="hnh-bill-h">the bill so far</p>
            {pulled.length ? (
              <ol>
                {pulled.map((id) => (
                  <li key={id}>
                    <a href={`#hnh-${id}`}>{TITLES[id]}</a>
                  </li>
                ))}
              </ol>
            ) : (
              <p className="hnh-bill-empty">nothing yet: pull a slip.</p>
            )}
          </div>
        </aside>

        <div className="hnh-slips" aria-live="polite">
          {pulled.map((id, n) => (
            <Slip key={id} id={id} n={n} />
          ))}
          {empty && (
            <section id="hnh-end" className="hnh-end" aria-labelledby="hnh-end-h">
              <h2 id="hnh-end-h" className="hnh-slip-h">
                what it became
              </h2>
              <p>
                All five ended up in one venue&apos;s website, for a cabaret that doesn&apos;t exist: this friday&apos;s running order, the
                coming fridays, a box office, a members&apos; club, and how to get there. Where each idea lives:
              </p>
              <ul className="hnh-where">
                <li>
                  <Link href="/lab/hat-night#order">chance with rules: the running order you copy down</Link>
                </li>
                <li>
                  <Link href="/lab/hat-night#programme">the typecase: every heading</Link>
                </li>
                <li>
                  <Link href="/lab/hat-night">many voices: the poster&apos;s scattered slips</Link>
                </li>
                <li>
                  <Link href="/lab/hat-night#regulars">cut, not blended: the regulars&apos; portraits</Link>
                </li>
                <li>
                  <Link href="/lab/hat-night#visit">plain facts: your visit and the box office</Link>
                </li>
              </ul>
              <Link href="/lab/hat-night" className="hn-btn hn-btn-red">
                to the cabaret →
              </Link>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
