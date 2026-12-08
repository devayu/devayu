import { week, type SetStatus } from "./content";

// This week's music, as Sonia Delaunay's simultaneous book: one long folded strip, colour
// stencilled on the left, the words on the right, one fold a night. Each night gives its sets and
// whether there's room, the way a music café's listings do. This is where the café earns its
// colour.

const STATUS: Record<SetStatus, string> = { open: "tables free", few: "last tables", full: "complet", free: "free, no booking", closed: "" };

export default function Week() {
  return (
    <section id="week" className="tc-week" data-reveal aria-labelledby="tc-week-h">
      <div className="tc-head">
        <p className="tc-kicker">music · two sets most nights</p>
        <h2 id="tc-week-h" className="tc-h2">
          this week
        </h2>
        <p className="tc-intro">
          Free to listen from the counter with a drink. A table for a set is €8 a head, taken off your bill. Friday and saturday,
          the tables get pushed back and everyone dances.
        </p>
      </div>
      <ol id="menu-music" className="tc-folds">
        {week.map((w, i) => (
          <li key={w.night} className="tc-fold" data-closed={w.status === "closed" || undefined} style={{ ["--a" as string]: w.a, ["--b" as string]: w.b, ["--i" as string]: i }}>
            <span className="tc-fold-colour" aria-hidden>
              <i />
              <i />
            </span>
            <span className="tc-fold-night">
              {w.night}
              <small>{w.date}</small>
            </span>
            <span className="tc-fold-act">{w.act}</span>
            <span className="tc-fold-style">{w.style}</span>
            <span className="tc-fold-time">
              {w.sets.length ? (w.sets.length > 1 ? `sets ${w.sets.join(" & ")}` : `from ${w.sets[0]}`) : "closed for music"}
              {STATUS[w.status] && <span className={`tc-status tc-status-${w.status}`}>{STATUS[w.status]}</span>}
            </span>
          </li>
        ))}
      </ol>
    </section>
  );
}
