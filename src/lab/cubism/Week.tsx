import { week } from "./content";

// This week's music, as Sonia Delaunay's simultaneous book: one long folded strip, colour
// stencilled on the left, the words on the right, one fold a night. The folds open as you reach
// them, and this is where the café earns its colour.

export default function Week() {
  return (
    <section id="week" className="tc-week" data-reveal aria-labelledby="tc-week-h">
      <div className="tc-head">
        <h2 id="tc-week-h" className="tc-h2">
          this week
        </h2>
        <p className="tc-intro">Music most nights from nine. Free to listen; buy a coffee.</p>
      </div>
      <ol id="menu-music" className="tc-folds">
        {week.map((w, i) => (
          <li key={w.night} className="tc-fold" data-closed={!w.time || undefined} style={{ ["--a" as string]: w.a, ["--b" as string]: w.b, ["--i" as string]: i }}>
            <span className="tc-fold-colour" aria-hidden>
              <i />
              <i />
            </span>
            <span className="tc-fold-night">{w.night}</span>
            <span className="tc-fold-act">{w.act}</span>
            <span className="tc-fold-style">{w.style}</span>
            <span className="tc-fold-time">{w.time}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}
