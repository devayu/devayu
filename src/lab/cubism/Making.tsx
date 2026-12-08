import Link from "next/link";
import Disc from "./Disc";

// How Tous Côtés is made, as a sketchbook: four studies, each a small charcoal drawing with a line
// in pencil underneath, and then the decisions written up as the café's menu, priced in ideas.

const STUDIES = [
  { n: "i", title: "every side at once", line: "Cubism painted a thing from several sides in one picture. So does this café, starting with the cup on its table.", art: "sides" },
  { n: "ii", title: "planes, not boxes", line: "Irregular four-sided planes, hatched on one side, edges left open. No triangles, no cubes, no 3D camera.", art: "planes" },
  { n: "iii", title: "colour is earned", line: "The page starts in ochre and umber, like 1910. The colour of 1913 arrives with the music, further down.", art: "colour" },
  { n: "iv", title: "down the stairs", line: "Step in from the portfolio and five planes come down a diagonal over the water, Duchamp's nude on the staircase.", art: "stairs" },
] as const;

const DECISIONS: [string, string, string][] = [
  ["the type", "Stardos Stencil and Big Shoulders Stencil for names; Old Standard for reading", "1"],
  ["the colour", "ochre, umber and charcoal first; Léger red, cobalt, Delaunay orange and violet later", "2"],
  ["the motion", "planes slide a few pixels and swap places, 260ms, no bounce", "1"],
  ["the music", "café jazz made live in the browser, off until you ask", "1"],
  ["the loading", "only when you step in; the portfolio never carries it", "0"],
];

function Art({ kind }: { kind: (typeof STUDIES)[number]["art"] }) {
  if (kind === "sides")
    return (
      <span className="tc-study tc-study-sides" aria-hidden>
        <i className="a" />
        <i className="b" />
        <i className="c" />
      </span>
    );
  if (kind === "planes")
    return (
      <span className="tc-study tc-study-planes" aria-hidden>
        <i />
        <i />
        <i />
        <i />
      </span>
    );
  if (kind === "colour")
    return (
      <span className="tc-study tc-study-colour" aria-hidden>
        <Disc className="tc-study-disc" />
      </span>
    );
  return (
    <span className="tc-study tc-study-stairs" aria-hidden>
      {[0, 1, 2, 3, 4].map((k) => (
        <i key={k} style={{ ["--k" as string]: k }} />
      ))}
    </span>
  );
}

export default function Making() {
  return (
    <div className="tc-carnet">
      <header className="tc-carnet-head">
        <p className="tc-carnet-label">carnet · studies for a café</p>
        <h1 className="tc-h1">how it&apos;s made</h1>
        <p className="tc-intro">A website for a café that doesn&apos;t exist, drawn the way Cubism drew: from every side at once.</p>
      </header>
      <ol className="tc-studies">
        {STUDIES.map((s, i) => (
          <li key={s.n} className="tc-page" style={{ ["--r" as string]: `${[-1.2, 0.8, -0.6, 1.1][i]}deg` }}>
            <Art kind={s.art} />
            <p className="tc-page-n">{s.n}.</p>
            <h2 className="tc-page-title">{s.title}</h2>
            <p className="tc-page-line">{s.line}</p>
          </li>
        ))}
      </ol>
      <section className="tc-menu-card" aria-labelledby="tc-dec-h">
        <h2 id="tc-dec-h" className="tc-card-title">
          the decisions, à la carte
        </h2>
        <ul>
          {DECISIONS.map(([k, v, p]) => (
            <li key={k}>
              <span className="tc-item-name">{k}</span>
              <span className="tc-item-dots" aria-hidden />
              <span className="tc-item-price">{p === "0" ? "free" : `${p} idea${p === "1" ? "" : "s"}`}</span>
              <span className="tc-item-line">{v}</span>
            </li>
          ))}
        </ul>
      </section>
      <Link href="/lab/tous-cotes" className="tc-enter">
        step into the café →
      </Link>
    </div>
  );
}
