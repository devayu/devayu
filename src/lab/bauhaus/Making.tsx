import Link from "next/link";
import { ModuleFace } from "./Module";

// How teilbar is made, told the way the Bauhaus published itself: a Bauhausbuch. A cover with a
// black bar and a big numeral, five plates (each a small working diagram and one line), and the
// decisions as a norm sheet, the way the workshops specified a product.

const PLATES = [
  { n: 1, title: "start from the workshop's kit", line: "The Vorkurs taught three shapes and three colours. Every part of teilbar is built from them.", art: "prims" },
  { n: 2, title: "a shelf is a kit of parts", line: "So the brand is a furniture maker: six modules, and you are the one who builds.", art: "parts" },
  { n: 3, title: "everything on one grid", line: "One cube of 36 cm sets every size, price and layout on the site.", art: "grid" },
  { n: 4, title: "move like a machine", line: "Straight rails, 90° steps, hard stops. Nothing floats and nothing bounces.", art: "rail" },
  { n: 5, title: "arrive as paper", line: "Step in from the portfolio and its water sets into a grid of paper squares.", art: "paper" },
] as const;

const NORM = [
  ["type", "Archivo at full width and semibold, Work Sans for text, all lowercase"],
  ["colour", "paper, ink and one vermilion; yellow and ultramarine only on the parts"],
  ["grid", "a 36 cm module, a wall of 6 × 4"],
  ["motion", "straight rails, 15° and 90° steps, hard stops, no bounce"],
  ["sound", "a theme made live in the browser, off until you ask"],
  ["loading", "only when you step in; the portfolio never carries it"],
];

function Art({ kind }: { kind: (typeof PLATES)[number]["art"] }) {
  if (kind === "prims")
    return (
      <span className="tb-art tb-art-prims" aria-hidden>
        <i className="tri" />
        <i className="sq" />
        <i className="ci" />
      </span>
    );
  if (kind === "parts")
    return (
      <span className="tb-art tb-art-parts" aria-hidden>
        <span style={{ ["--i" as string]: 0 }}>
          <ModuleFace part="double" finish="vermilion" />
        </span>
        <span style={{ ["--i" as string]: 1 }}>
          <ModuleFace part="cube" finish="birch" />
        </span>
        <span style={{ ["--i" as string]: 2 }}>
          <ModuleFace part="drawer" finish="cadmium" />
        </span>
      </span>
    );
  if (kind === "grid")
    return (
      <span className="tb-art tb-art-grid" aria-hidden>
        <span className="tb-art-dim">36</span>
      </span>
    );
  if (kind === "rail")
    return (
      <span className="tb-art tb-art-rail" aria-hidden>
        <i />
      </span>
    );
  return (
    <span className="tb-art tb-art-paper" aria-hidden>
      {Array.from({ length: 24 }, (_, i) => (
        <i key={i} style={{ ["--d" as string]: ((i % 6) + Math.floor(i / 6)) * 90 }} />
      ))}
    </span>
  );
}

export default function Making() {
  return (
    <>
      <section className="tb-book" aria-labelledby="tb-how-h">
        <div className="tb-book-cover">
          <span className="tb-book-top" aria-hidden />
          <span className="tb-book-n" aria-hidden>
            15
          </span>
          <div>
            <p className="tb-label">bauhausbuch 15 · teilbar</p>
            <h1 id="tb-how-h" className="tb-h1">
              how it&apos;s made.
            </h1>
            <p className="tb-lead">A website for a furniture maker that doesn&apos;t exist, built the way the Bauhaus built.</p>
          </div>
          <span className="tb-book-role" aria-hidden />
        </div>
      </section>

      <section className="tb-plates" aria-label="The steps">
        <ol>
          {PLATES.map((p) => (
            <li key={p.n} className="tb-plate">
              <Art kind={p.art} />
              <p className="tb-plate-n" aria-hidden>
                {p.n}
              </p>
              <h2 className="tb-plate-t">{p.title}</h2>
              <p className="tb-plate-l">{p.line}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="tb-norm" aria-labelledby="tb-norm-h">
        <div className="tb-norm-sheet">
          <p className="tb-norm-head">
            <span>teilbar</span>
            <span>norm 001</span>
          </p>
          <h2 id="tb-norm-h" className="tb-h2">
            the decisions
          </h2>
          <table className="tb-norm-table">
            <tbody>
              {NORM.map(([k, v], i) => (
                <tr key={k}>
                  <th scope="row">
                    <span className="tb-norm-i">{String(i + 1).padStart(2, "0")}</span>
                    {k}
                  </th>
                  <td>{v}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Link href="/lab/teilbar" className="tb-enter">
          <span className="tb-enter-bar" aria-hidden />
          step into the shop
        </Link>
      </section>
    </>
  );
}
