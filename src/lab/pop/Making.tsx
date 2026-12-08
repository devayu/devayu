import Link from "next/link";
import PopVisual, { type PopVisualKind } from "./PopVisual";

// How Fizzerama! is made, told in its own print: the question as a comic panel, the steps as a
// strip, the decisions rung up on a receipt, and the way into the shop.

const STEPS: { kind: PopVisualKind; caption: string; balloon?: string; sound?: string; ground: string; dots: string }[] = [
  { kind: "ink", caption: "Step 1. Use Pop's own tools.", balloon: "Flat ink first. Then the black key, a little off!", ground: "#FFD400", dots: "#E2231A" },
  { kind: "serial", caption: "Step 2. Pop is about products.", balloon: "So I invented one: a soda!", ground: "#2EB4E6", dots: "#FF5FA2" },
  { kind: "carton", caption: "Step 3. Make the carton the star.", balloon: "Turn it round to read the back!", ground: "#FF5FA2", dots: "#FFD400" },
  { kind: "dots", caption: "Step 4. Arrive by water.", sound: "Splosh!", ground: "#A6D608", dots: "#1FC3B5" },
];

const DECISIONS = [
  ["Logos", "Ultra, a fat slab"],
  ["Headlines", "Anton, billboard sans"],
  ["Small print", "Familjen Grotesk"],
  ["Inks", "Nine, plus paper and key"],
  ["Cartons", "CSS 3D, real text"],
  ["Jingle", "Web Audio, made live"],
  ["Loading", "Only when you step in"],
];

export default function Making() {
  return (
    <>
      <section className="pp-ask" aria-labelledby="pp-how-h">
        <h1 id="pp-how-h" className="pp-print pp-h2" data-text="How it's made.">
          <span className="pp-print-ink">How it&apos;s made.</span>
        </h1>
        <div className="pp-ask-panel">
          <p className="pp-panel-caption">It started with a question…</p>
          <p className="pp-balloon pp-ask-balloon">What if a website were printed, not rendered?</p>
        </div>
      </section>

      <section className="pp-ads pp-how" aria-label="The steps">
        <ol className="pp-strip pp-strip-2">
          {STEPS.map((s, i) => (
            <li key={s.kind} className="pp-panel pp-how-panel" style={{ ["--g" as string]: s.ground, ["--d" as string]: s.dots, ["--i" as string]: i }}>
              <p className="pp-panel-caption">{s.caption}</p>
              <span className="pp-how-art">
                <PopVisual kind={s.kind} label={s.caption} />
              </span>
              {s.balloon && <p className="pp-balloon pp-how-balloon">{s.balloon}</p>}
              {s.sound && (
                <p className="pp-panel-sound pp-how-sound">
                  <span className="pp-burst" aria-hidden />
                  <span className="pp-panel-sound-word">{s.sound}</span>
                </p>
              )}
            </li>
          ))}
        </ol>
      </section>

      <section className="pp-checkout pp-how-till" aria-labelledby="pp-dec-h">
        <div className="pp-till">
          <div className="pp-receipt-wrap">
            <div className="pp-receipt">
              <p className="pp-receipt-head">
                <span>Fizzerama! print shop</span>
                <span>Job no. 001</span>
              </p>
              <h2 id="pp-dec-h" className="pp-receipt-title">
                The decisions.
              </h2>
              <ul className="pp-receipt-rows">
                {DECISIONS.map(([k, v]) => (
                  <li key={k}>
                    <span className="pp-receipt-item">{k}</span>
                    <span className="pp-receipt-dots" aria-hidden />
                    <span className="pp-receipt-val">{v}</span>
                  </li>
                ))}
              </ul>
              <p className="pp-receipt-total">
                <span>Total</span>
                <span>One soda that doesn&apos;t exist</span>
              </p>
              <span className="pp-receipt-bars" aria-hidden />
            </div>
          </div>
          <div className="pp-buy">
            <Link href="/lab/fizzerama" className="pp-squash">
              <span className="pp-squash-ink">Step into the shop</span>
            </Link>
            <p className="pp-buy-note">The finished site. Esc takes you back.</p>
          </div>
        </div>
      </section>
    </>
  );
}
