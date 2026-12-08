// Drawings for /ai, in the same hand as the experience drawings: ink for structure, blue for what
// moves through it (briefs, context, code, data). Each shows one idea; the words beside it carry
// the rest. Water lines carry a slow current (CSS), still under reduced motion.

const R = 3;

/** Beacon: a site is scanned, the rules find issues, the AI explains, ranks and suggests the fix. */
export function BeaconDiagram() {
  return (
    <svg className="ai-dg" viewBox="0 0 400 150" role="img" aria-label="A site is crawled with Playwright, axe-core finds the issues, and the AI explains each, ranks them and suggests fixes.">
      <rect className="ai-ink" x="8" y="40" width="70" height="52" rx={R} />
      <path className="ai-ink ai-thin" d="M8 52 h70 M18 64 h40 M18 74 h50 M18 84 h28" />
      <text className="ai-dg-label" x="43" y="112" textAnchor="middle">
        a site
      </text>
      <path className="ai-water ai-flow" d="M78 66 H112" />
      <rect className="ai-ink" x="112" y="48" width="74" height="36" rx={R} />
      <text className="ai-dg-label" x="149" y="64" textAnchor="middle">
        Playwright
      </text>
      <text className="ai-dg-label" x="149" y="77" textAnchor="middle">
        + axe-core
      </text>
      <path className="ai-water ai-flow" d="M186 66 H220" />
      {[44, 66, 88].map((y, i) => (
        <circle key={i} className="ai-node ai-node-issue" cx="232" cy={y} r="5" />
      ))}
      <text className="ai-dg-label" x="232" y="112" textAnchor="middle">
        issues
      </text>
      <path className="ai-water ai-flow" d="M240 66 H270" />
      <circle className="ai-ink" cx="292" cy="66" r="22" />
      <text className="ai-dg-name" x="292" y="70" textAnchor="middle">
        AI
      </text>
      <path className="ai-water ai-flow" d="M314 54 C330 40 340 36 352 36 M314 66 H352 M314 78 C330 92 340 96 352 96" />
      <text className="ai-dg-label" x="356" y="40">
        explains
      </text>
      <text className="ai-dg-label" x="356" y="70">
        ranks
      </text>
      <text className="ai-dg-label" x="356" y="100">
        fixes
      </text>
    </svg>
  );
}

/** Pilot, video to trip: speech and on-screen text from a video meet in a trip draft. Shape only. */
export function VideoTripDiagram() {
  return (
    <svg className="ai-dg" viewBox="0 0 400 150" role="img" aria-label="A video's speech is transcribed and its on-screen text read; together they become a trip draft.">
      <rect className="ai-ink" x="8" y="42" width="80" height="52" rx={R} />
      <path className="ai-ink" d="M40 56 v24 l20 -12 z" />
      <text className="ai-dg-label" x="48" y="114" textAnchor="middle">
        a video
      </text>
      <path className="ai-water ai-flow" d="M88 58 C120 58 124 34 150 34 M88 78 C120 78 124 102 150 102" />
      <path className="ai-ink ai-thin" d="M156 28 q4 -6 8 0 t8 0 t8 0 t8 0 t8 0" />
      <text className="ai-dg-label" x="176" y="48" textAnchor="middle">
        speech → text
      </text>
      <rect className="ai-ink ai-thin" x="156" y="92" width="40" height="20" rx="2" />
      <path className="ai-ink ai-thin" d="M162 99 h20 M162 105 h28" />
      <text className="ai-dg-label" x="176" y="128" textAnchor="middle">
        text on screen
      </text>
      <path className="ai-water ai-flow" d="M204 34 C240 34 240 68 270 68 M204 102 C240 102 240 68 270 68" />
      <rect className="ai-ink" x="270" y="34" width="120" height="70" rx={R} />
      <circle className="ai-node" cx="286" cy="52" r="4" />
      <circle className="ai-node" cx="286" cy="70" r="4" />
      <circle className="ai-node" cx="286" cy="88" r="4" />
      <path className="ai-ink ai-thin" d="M296 52 h70 M296 70 h56 M296 88 h64 M286 56 v10 M286 74 v10" />
      <text className="ai-dg-label" x="330" y="124" textAnchor="middle">
        a trip draft
      </text>
    </svg>
  );
}

/** Pilot, an AI layer over trips: the traveller asks in their own words, the layer reads and changes the trip. */
export function TripLayerDiagram() {
  return (
    <svg className="ai-dg" viewBox="0 0 400 150" role="img" aria-label="A traveller asks in their own words; an AI layer reads and changes their trips.">
      <circle className="ai-ink" cx="40" cy="58" r="12" />
      <path className="ai-ink" d="M18 100 c4 -24 40 -24 44 0" />
      <text className="ai-dg-label" x="40" y="124" textAnchor="middle">
        a traveller
      </text>
      <path className="ai-water ai-flow" d="M70 70 H150" />
      <path className="ai-water ai-flow" d="M150 86 H70" />
      <text className="ai-dg-label" x="110" y="58" textAnchor="middle">
        in their words
      </text>
      <rect className="ai-ink" x="150" y="40" width="96" height="64" rx={R} />
      <text className="ai-dg-name" x="198" y="76" textAnchor="middle">
        AI layer
      </text>
      <path className="ai-water ai-flow" d="M246 72 H286" />
      {[30, 62, 94].map((y, i) => (
        <g key={i}>
          <rect className="ai-ink" x="290" y={y} width="96" height="24" rx={R} />
          <path className="ai-ink ai-thin" d={`M300 ${y + 9} h44 M300 ${y + 15} h62`} />
        </g>
      ))}
      <text className="ai-dg-label" x="338" y="136" textAnchor="middle">
        their trips
      </text>
    </svg>
  );
}
