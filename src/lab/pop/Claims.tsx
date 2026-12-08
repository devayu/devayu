import { canFacts, STOCKISTS } from "./content";

// Two strips straight under the billboard, as on a real drinks site: the shops that stock it, then
// what's in the can, led by numbers. Each claim is a round stamp, printed flat with its key.

export default function Claims() {
  const { kcalLow, kcalHigh } = canFacts();
  const STAMPS = [
    { big: "Real", small: "fruit juice in every can", ink: "var(--yellow)" },
    { big: "0", small: "corn syrup. Cane sugar only", ink: "var(--pink)" },
    { big: `${kcalLow}–${kcalHigh}`, small: "calories a can", ink: "var(--cyan)" },
    { big: "0", small: "artificial colours", ink: "var(--lime)" },
    { big: "12", small: "fl oz, ice cold", ink: "var(--orange)" },
  ];

  return (
    <>
      <section className="pp-stock" aria-labelledby="pp-stock-h">
        <h2 id="pp-stock-h" className="pp-stock-h">
          On shelves at
        </h2>
        <ul className="pp-stock-list">
          {STOCKISTS.map((s, i) => (
            <li key={s} className="pp-stock-shop" style={{ ["--i" as string]: i }}>
              {s}
            </li>
          ))}
        </ul>
      </section>

      <section className="pp-inside" aria-labelledby="pp-inside-h">
        <h2 id="pp-inside-h" className="pp-inside-h">
          What&apos;s in the can
        </h2>
        <ul className="pp-stamps">
          {STAMPS.map((s) => (
            <li key={s.small} className="pp-stamp" style={{ ["--s" as string]: s.ink }}>
              <span className="pp-stamp-big">{s.big}</span>
              <span className="pp-stamp-small">{s.small}</span>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
