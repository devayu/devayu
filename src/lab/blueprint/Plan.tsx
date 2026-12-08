import type { Use } from "./content";

// One floor of the Slow Turn from above, drawn the way an architect draws a plan: the 36 m square,
// its grid lines with lettered and numbered bubbles, the middle part with its lifts and stairs, a
// post at each corner, and what that floor is for. The whole plan is turned by that floor's share
// of the twist. Measurements in red.

const S = 10; // sheet units per metre

export default function Plan({ use, turn, label }: { use: Use; turn: number; label: string }) {
  const half = 18 * S;
  const core = 6 * S;
  const inner = () => {
    if (use === "offices")
      return Array.from({ length: 4 }, (_, r) =>
        Array.from({ length: 6 }, (_, c) => {
          const x = -150 + c * 50;
          const y = -150 + r * 85 + (r > 1 ? 40 : 0);
          if (Math.abs(x + 10) < 80 && Math.abs(y + 10) < 80) return null;
          return <rect key={`${r}${c}`} x={x} y={y} width="36" height="20" className="st-pl-thin" />;
        })
      );
    if (use === "homes" || use === "shops")
      return (
        <>
          <path className="st-pl-wall" d={`M${-core} ${-core} L${-half} ${-half} M${core} ${-core} L${half} ${-half} M${core} ${core} L${half} ${half} M${-core} ${core} L${-half} ${half}`} />
          {[[0, -120], [120, 0], [0, 120], [-120, 0]].map(([x, y], i) => (
            <text key={i} x={x} y={y} className="st-pl-hand" textAnchor="middle">
              {use === "homes" ? `home ${i + 1}` : `shop ${i + 1}`}
            </text>
          ))}
        </>
      );
    if (use === "garden")
      return [[-120, -110], [110, -120], [120, 100], [-110, 120], [-40, -140], [140, 10], [10, 140], [-140, -10]].map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r={i < 4 ? 26 : 16} className="st-pl-thin" />
          <circle cx={x} cy={y} r="3" className="st-pl-dot" />
        </g>
      ));
    if (use === "machines" || use === "roof")
      return (
        <>
          {[["air", -140, -140, 80, 50], ["water", 70, -140, 70, 50], ["power", -140, 90, 70, 50], [use === "roof" ? "crane" : "spare", 70, 90, 70, 50]].map(([t, x, y, w, h]) => (
            <g key={t as string}>
              <rect x={x as number} y={y as number} width={w as number} height={h as number} className="st-pl-thin st-pl-hatch" />
              <text x={(x as number) + (w as number) / 2} y={(y as number) + (h as number) + 18} className="st-pl-hand" textAnchor="middle">
                {t}
              </text>
            </g>
          ))}
        </>
      );
    return null;
  };

  return (
    <svg className="st-plan" viewBox="-300 -300 600 600" role="img" aria-label={label}>
      <defs>
        <pattern id="st-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="8" className="st-pl-thin" />
        </pattern>
      </defs>
      {/* grid lines and their bubbles, which stay square to the sheet */}
      {[-1, -1 / 3, 1 / 3, 1].map((t, i) => (
        <g key={i}>
          <line x1={t * half} y1={-260} x2={t * half} y2={260} className="st-pl-grid" />
          <line y1={t * half} x1={-260} y2={t * half} x2={260} className="st-pl-grid" />
          <circle cx={t * half} cy={-272} r="13" className="st-pl-bubble" />
          <text x={t * half} y={-267} className="st-pl-mono" textAnchor="middle">
            {"ABCD"[i]}
          </text>
          <circle cx={-272} cy={t * half} r="13" className="st-pl-bubble" />
          <text x={-272} y={t * half + 5} className="st-pl-mono" textAnchor="middle">
            {i + 1}
          </text>
        </g>
      ))}
      <g transform={`rotate(${turn})`}>
        <rect x={-half} y={-half} width={half * 2} height={half * 2} className="st-pl-edge" />
        {inner()}
        <rect x={-core} y={-core} width={core * 2} height={core * 2} className="st-pl-core" />
        {[-34, 0, 34].map((x) => (
          <rect key={x} x={x - 14} y={-44} width="28" height="28" className="st-pl-thin" />
        ))}
        <rect x={-44} y={12} width="88" height="30" fill="url(#st-hatch)" className="st-pl-thin" />
        {[[-half, -half], [half, -half], [half, half], [-half, half]].map(([x, y], i) => (
          <rect key={i} x={x - 8} y={y - 8} width="16" height="16" className="st-pl-post" />
        ))}
      </g>
      {/* measurements */}
      <path className="st-pl-dim" d="M-180 230 H180 M-180 222 V238 M180 222 V238" />
      <text x="0" y="252" className="st-pl-dimt" textAnchor="middle">
        36 m
      </text>
      <path className="st-pl-dim" d="M230 -180 V180 M222 -180 H238 M222 180 H238" />
      <text x="244" y="5" className="st-pl-dimt">
        36
      </text>
      <path className="st-pl-dim" d="M-60 -200 H60" />
      <text x="0" y="-206" className="st-pl-dimt" textAnchor="middle">
        middle part 12 m
      </text>
      {/* north */}
      <g transform="translate(240 -240)">
        <circle r="18" className="st-pl-thin" />
        <path d="M0 -16 L7 8 L0 3 L-7 8 Z" className="st-pl-dot" />
        <text y="34" className="st-pl-mono" textAnchor="middle">
          N
        </text>
      </g>
    </svg>
  );
}
