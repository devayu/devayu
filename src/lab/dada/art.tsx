// Printer's cuts for Hat Night, all drawn here: the pointing hand, Tzara's top hat, a bowler, the
// Rotorelief disc, and the halftone screens the portraits are printed through.

type P = { className?: string; style?: React.CSSProperties };

export function Manicule({ className, style }: P) {
  return (
    <svg className={className} style={style} viewBox="0 0 120 50" aria-hidden focusable="false">
      <path
        d="M3 19 H60 C65 19 67 14 63 11 L53 5 C49 2 52 -1 57 1 L85 14 C89 16 93 16 97 16 H112 C117 16 117 24 112 24 H99 C104 24 104 31 99 31 H95 C100 31 100 38 95 38 H89 C94 38 94 45 89 45 H58 C44 45 34 37 30 31 H3 Z"
        fill="#EDE6D3"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <path d="M70 31 H95 M70 38 H89 M72 24 H99 M10 19 V31 M16 19 V31" stroke="currentColor" strokeWidth="1.6" fill="none" />
    </svg>
  );
}

export function TopHat({ className }: P) {
  return (
    <svg className={className} viewBox="0 0 200 200" aria-hidden focusable="false">
      <ellipse cx="100" cy="150" rx="86" ry="20" fill="#1A1814" />
      <path d="M46 150 C46 90 52 52 100 52 C148 52 154 90 154 150 Z" fill="#1A1814" />
      <rect x="48" y="118" width="104" height="14" fill="#D22B1F" />
    </svg>
  );
}

export function Bowler({ className, style }: P) {
  return (
    <svg className={className} style={style} viewBox="0 0 80 44" aria-hidden focusable="false">
      <path d="M16 30 C14 12 24 3 40 3 C56 3 66 12 64 30 Z" fill="#1A1814" />
      <path d="M17 25 C30 28 50 28 63 25" stroke="#3a3630" strokeWidth="4" fill="none" />
      <path d="M2 32 C14 27 66 27 78 32 C72 39 8 39 2 32 Z" fill="#1A1814" />
    </svg>
  );
}

/** Eccentric rings on a disc: they read as a spiral when it spins at 33 rpm. */
export function Rotorelief({ className }: P) {
  return (
    <svg className={className} viewBox="-100 -100 200 200" aria-hidden focusable="false">
      <circle r="99" fill="#EDE6D3" stroke="#1A1814" strokeWidth="1.6" />
      {Array.from({ length: 11 }, (_, k) => (
        <circle key={k} cx={k * 2.3} cy={k * -0.8} r={78 - k * 6.6} fill="none" stroke={k % 4 === 2 ? "#D22B1F" : "#1A1814"} strokeWidth={k % 2 ? 1.4 : 4.2} />
      ))}
      <circle cx="26" cy="-9" r="3.4" fill="#1A1814" />
    </svg>
  );
}

/** Halftone screens, defined once per page. */
export function Screens() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden focusable="false">
      <defs>
        <pattern id="hn-ht-black" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(15)">
          <circle cx="3" cy="3" r="2" fill="#1A1814" />
        </pattern>
        <pattern id="hn-ht-red" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(75)">
          <circle cx="3.5" cy="3.5" r="2.5" fill="#D22B1F" />
        </pattern>
        <pattern id="hn-ht-blue" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <circle cx="3" cy="3" r="1.9" fill="#3B4A8C" />
        </pattern>
      </defs>
    </svg>
  );
}

/** A performer as a cut-paper head in profile, printed through a halftone screen. */
export function Portrait({ hat, ink, className }: { hat: "bowler" | "top" | "none" | "paper"; ink: "black" | "red" | "blue"; className?: string }) {
  return (
    <svg className={className} viewBox="0 0 120 120" aria-hidden focusable="false">
      <rect width="120" height="120" fill="#E3D3A8" />
      <path d="M30 120 C30 96 40 86 52 82 L50 72 C40 70 36 60 38 50 C40 34 54 26 68 30 C80 33 86 44 84 56 L90 62 L84 66 C84 72 80 78 72 80 L72 86 C86 90 94 100 94 120 Z" fill={`url(#hn-ht-${ink})`} stroke="#1A1814" strokeWidth="2" />
      {hat === "bowler" && <path d="M40 34 C40 18 50 12 62 12 C74 12 82 18 82 32 Z M32 34 C46 30 76 30 90 34 C84 39 38 39 32 34 Z" fill="#1A1814" />}
      {hat === "top" && <path d="M46 32 L48 4 H78 L80 32 Z M34 34 C50 30 76 30 92 34 C86 39 40 39 34 34 Z" fill="#1A1814" />}
      {hat === "paper" && <path d="M38 36 L62 4 L88 36 Z" fill="#EDE6D3" stroke="#1A1814" strokeWidth="2" />}
    </svg>
  );
}
