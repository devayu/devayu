import { Portrait } from "./art";
import { dice } from "./chance";
import Cut from "./Cut";
import { acts } from "./content";

// The acts, pasted onto a Merz board: each a little collage of a cut-paper portrait printed in
// halftone, a name in a fat Didone, and a torn receipt of what they bring. The cards are glued on
// at chance angles (never more than 6°); pointing at one straightens and lifts it.

export default function Acts() {
  const d = dice(23);
  return (
    <section id="regulars" className="hn-acts" data-reveal aria-labelledby="hn-acts-h">
      <div className="hn-head">
        <p className="hn-kicker">the regulars</p>
        <Cut text="who you'll *see" seed={5} />
        <p className="hn-intro" id="hn-acts-h">
          Eight acts who play most fridays. Here&apos;s what each one does, and what they bring on stage.
        </p>
      </div>
      <ul className="hn-board">
        {acts.map((a, i) => (
          <li key={a.id} className="hn-card" style={{ ["--r" as string]: `${d.range(-6, 6).toFixed(1)}deg`, ["--i" as string]: i }}>
            <Portrait hat={a.hat} ink={a.ink} className="hn-portrait" />
            <p className="hn-card-name">{a.name}</p>
            <p className="hn-kind">{a.kind}</p>
            <p className="hn-card-line">{a.line}</p>
            <p className="hn-receipt">
              <span className="hn-receipt-h">brings</span>
              {a.brings.map((b) => (
                <span key={b}>{b}</span>
              ))}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
