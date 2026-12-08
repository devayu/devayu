import { popFonts } from "./fonts";
import "./visuals.css";

// Small looping visuals of how Fizzerama! is made, in its own inks. Plain CSS, no script.

export type PopVisualKind = "ink" | "serial" | "carton" | "dots";

const INKS = ["#FF5FA2", "#FFD400", "#2EB4E6", "#E2231A", "#A6D608", "#FF6A13", "#1FC3B5", "#7A3FD1", "#FFD400"];

export default function PopVisual({ kind, label }: { kind: PopVisualKind; label: string }) {
  return (
    <div className={`pop-vis pop-vis-is-${kind} ${popFonts}`} role="img" aria-label={label}>
      {kind === "ink" && (
        <>
          <span className="pop-vis-ink" />
          <span className="pop-vis-key" />
          <span className="pop-vis-bar" />
        </>
      )}
      {kind === "serial" && (
        <span className="pop-vis-grid">
          {INKS.map((c, i) => (
            <span key={i} className="pop-vis-cell" style={{ ["--c" as string]: c, ["--i" as string]: i }}>
              <span className="pop-vis-can" />
            </span>
          ))}
        </span>
      )}
      {kind === "carton" && (
        <span className="pop-vis-stage">
          <span className="pop-vis-cube">
            <span className="pop-vis-face pop-vis-front">
              <span className="pop-vis-band">Variety Six</span>
            </span>
            <span className="pop-vis-face pop-vis-side">
              <span className="pop-vis-back">
                <b>Contains</b>
                <i />
                <i />
                <b>Ingredients</b>
                <i />
                <i />
                <i />
              </span>
            </span>
            <span className="pop-vis-face pop-vis-rear">
              <span className="pop-vis-band">Variety Six</span>
            </span>
            <span className="pop-vis-face pop-vis-left">
              <span className="pop-vis-band">Fizzerama!</span>
            </span>
            <span className="pop-vis-face pop-vis-top">
              {INKS.slice(0, 6).map((c, i) => (
                <span key={i} className="pop-vis-lid" style={{ ["--c" as string]: c }} />
              ))}
            </span>
          </span>
        </span>
      )}
      {kind === "dots" && (
        <>
          <span className="pop-vis-sea" />
          <span className="pop-vis-halftone" />
          <span className="pop-vis-word">Fizzerama!</span>
        </>
      )}
    </div>
  );
}
