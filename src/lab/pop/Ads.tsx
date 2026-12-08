import CanArt from "./Can";
import { flavourById } from "./content";

// The ad campaign, as a three-panel comic strip: Ben-Day dots, a caption box, a balloon and the
// sound the can makes. Pointing at a panel coarsens its dots, like a print seen up close.

const PANELS = [
  {
    id: "open",
    caption: "Late that night, somebody opened the fridge…",
    sound: "Kssshhh!",
    can: "cherry",
    ground: "#FFD400",
    dots: "#E2231A",
  },
  {
    id: "taste",
    caption: "One sip, and the whole kitchen heard.",
    balloon: "I can't believe it's grape!",
    can: "grape",
    ground: "#2EB4E6",
    dots: "#FF5FA2",
  },
  {
    id: "glug",
    caption: "…and nothing was ever quiet again.",
    sound: "Glug glug glug!",
    can: "orange",
    ground: "#FF5FA2",
    dots: "#FFD400",
  },
] as const;

export default function Ads() {
  return (
    <section id="ads" className="pp-ads" aria-labelledby="pp-ads-h">
      <div className="pp-ads-head">
        <h2 id="pp-ads-h" className="pp-print pp-h2" data-pull data-text="As seen in the funnies.">
          <span className="pp-print-ink">As seen in the funnies.</span>
        </h2>
      </div>
      <div className="pp-pullbox" data-pull>
        <ol className="pp-strip">
          {PANELS.map((p, i) => (
            <li
              key={p.id}
              className={`pp-panel pp-panel-${p.id}`}
              style={{ ["--g" as string]: p.ground, ["--d" as string]: p.dots, ["--i" as string]: i }}
            >
              <p className="pp-panel-caption">{p.caption}</p>
              <span className="pp-panel-can">
                <CanArt flavour={flavourById(p.can)} />
              </span>
              {"sound" in p && (
                <p className="pp-panel-sound">
                  <span className="pp-burst" aria-hidden />
                  <span className="pp-panel-sound-word">{p.sound}</span>
                </p>
              )}
              {"balloon" in p && <p className="pp-balloon">{p.balloon}</p>}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
