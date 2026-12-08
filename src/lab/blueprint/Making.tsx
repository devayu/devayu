import Link from "next/link";

// How the Slow Turn is made, as the drawing set's own revision history: each revision a row with
// a small sketch of what changed, the way real drawings record every change. Then the general
// notes (the decisions), and the way to sheet A-01.

const REVS = [
  { rev: "A", what: "first sketch: a desk lamp on a bendy arm", why: "Too small. A lamp has three or four things to measure; a building has hundreds.", art: "lamp" },
  { rev: "B", what: "made it a tower, 42 floors on a wide bottom", why: "A tall thing is mostly measurements: heights, widths, levels, one floor after another.", art: "tower" },
  { rev: "C", what: "turned every floor a little more than the one below", why: "It gives the drawing its shape, and real towers do it so the wind pushes on them less.", art: "twist" },
  { rev: "D", what: "measured everything in red", why: "One colour for every length, width and height, so the measurements read as a layer on top.", art: "dims" },
  { rev: "E", what: "named every part in small words", why: "After Thing Explainer: \"the hard middle part with the lifts\" says more to most people than \"core\".", art: "words" },
] as const;

const NOTES = [
  "Type: hand lettering (Architects Daughter) for every label and note; IBM Plex Mono for every measurement.",
  "Colour: drafting paper, graphite and one red marker; blueprint mode turns the sheet deep blue with white lines.",
  "Drawing: one orthographic projection, worked out in the browser, so every view shows the same numbers.",
  "Motion: the sheet turns and pulls apart in clean steps, like a crank; nothing floats.",
  "Loading: only when you step in; the portfolio never carries it.",
];

function Sketch({ kind }: { kind: (typeof REVS)[number]["art"] }) {
  return (
    <svg className="st-rev-art" viewBox="0 0 120 80" aria-hidden>
      {kind === "lamp" && (
        <>
          <ellipse cx="40" cy="70" rx="18" ry="5" />
          <path d="M40 66 L52 34 L78 46" />
          <path d="M72 44 L90 58 L78 64 Z" />
          <path className="st-rev-cross" d="M10 10 L110 74 M110 10 L10 74" />
        </>
      )}
      {kind === "tower" && (
        <>
          <path d="M30 74 H90 M38 74 V64 H82 V74 M48 64 V8 H72 V64" />
          {[16, 24, 32, 40, 48, 56].map((y) => (
            <path key={y} className="st-rev-thin" d={`M48 ${y} H72`} />
          ))}
        </>
      )}
      {kind === "twist" && (
        <>
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <path key={i} d={`M${46 + i * 1.6} ${66 - i * 11} L${74 - i * 1.6} ${62 - i * 11}`} />
          ))}
          <path d="M46 66 C48 40 52 20 54 11 M74 62 C72 40 70 20 66 7" />
        </>
      )}
      {kind === "dims" && (
        <>
          <path d="M50 70 V12 H70 V70" />
          <path className="st-rev-red" d="M36 70 V12 M32 70 H40 M32 12 H40 M36 70 l-3 -7 M36 70 l3 -7 M36 12 l-3 7 M36 12 l3 7" />
        </>
      )}
      {kind === "words" && (
        <>
          <path d="M60 70 V14 H72 V70 Z" />
          <path className="st-rev-thin" d="M72 40 L92 28 H112" />
          <text x="78" y="24" className="st-rev-hand">
            the hard middle
          </text>
        </>
      )}
    </svg>
  );
}

export default function Making() {
  return (
    <div className="st-making">
      <header className="st-head">
        <p className="st-sheetno">sheet 0 · revisions</p>
        <h1 className="st-h1">how it&apos;s made</h1>
        <p className="st-intro">Every drawing set keeps a list of what changed and why. This is the Slow Turn&apos;s.</p>
      </header>
      <table className="st-revs">
        <thead>
          <tr>
            <th scope="col">rev</th>
            <th scope="col">sketch</th>
            <th scope="col">what changed</th>
            <th scope="col">why</th>
          </tr>
        </thead>
        <tbody>
          {REVS.map((r) => (
            <tr key={r.rev}>
              <td className="st-rev-no">{r.rev}</td>
              <td>
                <Sketch kind={r.art} />
              </td>
              <td className="st-rev-what">{r.what}</td>
              <td>{r.why}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <section className="st-notes" aria-labelledby="st-notes-h">
        <h2 id="st-notes-h" className="st-notes-h">
          general notes
        </h2>
        <ol>
          {NOTES.map((n) => (
            <li key={n}>{n}</li>
          ))}
        </ol>
      </section>
      <Link href="/lab/slow-turn" className="st-enter">
        go to sheet A-01 →
      </Link>
    </div>
  );
}
