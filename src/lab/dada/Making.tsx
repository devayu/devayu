import Link from "next/link";
import { Manicule, Rotorelief, TopHat } from "./art";
import Cut from "./Cut";

// How Hutnacht is made, as an extra edition of a Dada newspaper: a masthead, four news items
// (each a headline, a dateline, two sentences and a small cut), and the decisions as classified
// ads. Then a pointing hand to the night itself.

const ITEMS = [
  {
    head: "Festival drawn from a hat",
    date: "the idea",
    body: "Tzara made poems by cutting up a newspaper and drawing the words from a hat. Hutnacht draws its running order the same way: a new order for every visitor, the same acts every time.",
    art: "hat",
  },
  {
    head: "Chance moves the paper, never the words",
    date: "the rule",
    body: "Chance decides where slips fall and how far cards lean (never past 8°). Reading order and every word stay put, so the page stays usable.",
    art: "slips",
  },
  {
    head: "Four printings, one red word",
    date: "the type",
    body: "Headings are cut from four faces at three sizes on one baseline, with a single red word and at most one slip leaning. Everything you read is in one calm roman.",
    art: "type",
  },
  {
    head: "The water becomes a disc",
    date: "the way in",
    body: "Step in from the portfolio and its water opens into a paper card with a Rotorelief spinning on it; then the card tears in two and the night is behind it.",
    art: "disc",
  },
] as const;

const ADS = [
  ["type", "Holtwood, Abril Fatface, Archivo Black and Special Elite in headings; Old Standard for reading"],
  ["colour", "newsprint, letterpress black, one vermilion; ticket green and stamp blue in the margins"],
  ["chance", "seeded draws: the server and the browser agree on the first, the hat makes the rest"],
  ["motion", "cut paper at about 10 frames a second, hard stops, nothing smooth"],
  ["sound", "a sound poem made live from vowel formants, off until you ask"],
  ["loading", "only when you step in; the portfolio never carries it"],
];

function Art({ kind }: { kind: (typeof ITEMS)[number]["art"] }) {
  if (kind === "hat")
    return (
      <span className="hn-cutart hn-cutart-hat" aria-hidden>
        <TopHat className="hn-cutart-svg" />
        <i />
        <i />
        <i />
      </span>
    );
  if (kind === "slips")
    return (
      <span className="hn-cutart hn-cutart-slips" aria-hidden>
        {["brumm", "zinn", "klapp", "tuba"].map((w, i) => (
          <b key={w} style={{ ["--i" as string]: i }}>
            {w}
          </b>
        ))}
      </span>
    );
  if (kind === "type")
    return (
      <span className="hn-cutart hn-cutart-type" aria-hidden>
        <Cut text="one *red word" seed={4} as="p" />
      </span>
    );
  return (
    <span className="hn-cutart hn-cutart-disc" aria-hidden>
      <Rotorelief className="hn-cutart-rot" />
    </span>
  );
}

export default function Making() {
  return (
    <article className="hn-paper" aria-labelledby="hn-how-h">
      <header className="hn-mast">
        <p className="hn-mast-row">
          <span>Extrablatt</span>
          <span>price: nothing</span>
        </p>
        <p className="hn-mast-name" aria-hidden>
          HUTNACHT-ZEITUNG
        </p>
        <h1 id="hn-how-h" className="hn-mast-head">
          How a festival was drawn from a hat
        </h1>
        <p className="hn-mast-lead">A website for a night of sound poems that never happened, made the way Dada made things: by chance, with scissors, in four typefaces at once.</p>
      </header>
      <div className="hn-cols">
        {ITEMS.map((it, i) => (
          <section key={it.head} className="hn-item" style={{ ["--r" as string]: `${[-0.6, 0.8, -0.4, 0.6][i]}deg` }}>
            <Art kind={it.art} />
            <p className="hn-dateline">{it.date}</p>
            <h2 className="hn-item-head">{it.head}</h2>
            <p>{it.body}</p>
          </section>
        ))}
      </div>
      <section className="hn-ads" aria-labelledby="hn-ads-h">
        <h2 id="hn-ads-h" className="hn-ads-head">
          classified: the decisions
        </h2>
        <ul>
          {ADS.map(([k, v]) => (
            <li key={k}>
              <b>{k.toUpperCase()}.</b> {v}
            </li>
          ))}
        </ul>
      </section>
      <Link href="/lab/hutnacht" className="hn-enter">
        <Manicule className="hn-enter-hand" />
        <span>to the night</span>
      </Link>
    </article>
  );
}
