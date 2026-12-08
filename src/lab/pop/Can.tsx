import { BRAND, type Flavour } from "./content";

// One can, run off the same template as every other: only the flavour and the inks change.

const FS = 25;
// a long word is condensed to fit the label rather than shrunk
const fit = (word: string) => (word.length * FS * 0.74 > 90 ? 90 : undefined);

function FlavourName({ name }: { name: string }) {
  const ls = name.split(" ");
  const h = ls.length * 25 + 8;
  return (
    <svg className="pp-can-flavour" viewBox={`0 0 100 ${h}`}>
      {ls.map((l, k) => (
        <g key={l}>
          <text className="pp-flv-ink" x="50" y={26 + k * 25} textAnchor="middle" textLength={fit(l)} lengthAdjust="spacingAndGlyphs">
            {l}
          </text>
          <text className="pp-flv-key" x="50" y={26 + k * 25} textAnchor="middle" textLength={fit(l)} lengthAdjust="spacingAndGlyphs">
            {l}
          </text>
        </g>
      ))}
    </svg>
  );
}

export default function CanArt({ flavour, size }: { flavour: Flavour; size?: "big" | "mini" }) {
  const [a, b, c] = flavour.combo;
  return (
    <span
      className={size ? `pp-can-art pp-can-art-${size}` : "pp-can-art"}
      style={{ ["--a" as string]: a, ["--b" as string]: b, ["--c" as string]: c }}
      aria-hidden
    >
      <span className="pp-can-rim" />
      <span className="pp-can-body">
        <span className="pp-can-brand">{BRAND}</span>
        <FlavourName name={flavour.name} />
        <span className="pp-can-dots" />
        <span className="pp-can-net">12 fl oz</span>
      </span>
      <span className="pp-can-rim pp-can-rim-base" />
    </span>
  );
}
