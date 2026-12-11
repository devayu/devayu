// Drawings for /ai, in the same hand as the experience drawings: ink for structure, blue for what
// moves through it (briefs, context, code, data). Each shows one idea; the words beside it carry
// the rest. Water lines carry a slow current (CSS), still under reduced motion.

const R = 3;

// Fixed scatter of accessibility violation dots on the scanned page (mirrors WorkDrawings.tsx)
const VIOLATIONS: [number, number][] = [
  [22, 65], [36, 62], [52, 68], [66, 64],
  [26, 77], [44, 80], [60, 78], [72, 88],
  [30, 90], [48, 92],
];

/** Beacon: hand-drawn ink & flowing-water sketch of the two-agent accessibility engineering loop. */
export function BeaconDiagram() {
  return (
    <svg
      className="ai-dg ai-dg-beacon"
      viewBox="-20 0 840 206"
      role="img"
      aria-label="Beacon architecture: scattered violations from a scanned site flow into Beacon Agent (fed by WCAG docs and memory), pass to Website Agent (fed by the repo and design system), fork into an isolated worktree patch with tests, go to a developer for PR review, and flow through a verified rescan back into Beacon Agent."
    >
      {/* Overhead independent verification current returning to Beacon Agent (arc apex y = 27, label clear above at y = 14) */}
      <text className="ai-dg-topo" x="466" y="14" textAnchor="middle">
        verified rescan loops back to memory
      </text>
      <path className="ai-water ai-flow" d="M748 54 C748 18 184 18 184 50" style={{ animationDelay: "-0.6s" }} />

      {/* 1. Sketched website window with scattered violation dots (Playwright + axe-core) */}
      <rect className="ai-ink" x="10" y="48" width="74" height="56" rx={R} />
      <path className="ai-ink ai-thin" d="M10 59 h74 M19 70 h36 M19 81 h50 M19 91 h30" />
      {VIOLATIONS.map(([x, y], i) => (
        <circle key={i} className="ai-node-issue" cx={x} cy={y} r={2.4} />
      ))}
      <text className="ai-dg-label" x="47" y="122" textAnchor="middle">
        scanned site
      </text>
      <text className="ai-dg-topo" x="47" y="136" textAnchor="middle">
        Playwright · axe-core
      </text>

      {/* Three curved water streams gathering scattered violations into Beacon Agent */}
      <path className="ai-water ai-flow" d="M84 62 C112 62 122 74 156 76" />
      <path className="ai-water ai-flow" d="M84 78 H156" style={{ animationDelay: "-0.4s" }} />
      <path className="ai-water ai-flow" d="M84 94 C112 94 122 82 156 80" style={{ animationDelay: "-0.8s" }} />

      {/* 2. Beacon Agent: concentric ink circles with water core (mirrors Permissions in WorkDrawings) */}
      <circle className="ai-ink" cx="184" cy="78" r="26" />
      <circle className="ai-node ai-agent-ring" cx="184" cy="78" r="16" />
      <circle className="ai-node-issue" cx="184" cy="78" r="4" />
      <text className="ai-dg-name" x="184" y="120" textAnchor="middle">
        Beacon Agent
      </text>

      {/* Tributary flowing UP from stacked WCAG + memory docs into Beacon Agent */}
      <path className="ai-water ai-flow" d="M184 152 V126" style={{ animationDelay: "-0.5s" }} />
      <rect className="ai-ink ai-thin" x="156" y="154" width="56" height="22" rx="2" />
      <path className="ai-ink ai-thin" d="M164 162 h28 M164 168 h38" />
      <text className="ai-dg-label" x="184" y="192" textAnchor="middle">
        WCAG RAG · memory
      </text>

      {/* Curved current carrying grouped root cause from Beacon Agent to Website Agent */}
      <path className="ai-water ai-flow" d="M210 78 C244 78 260 78 296 78" style={{ animationDelay: "-0.2s" }} />
      <text className="ai-dg-topo" x="253" y="68" textAnchor="middle">
        root cause
      </text>

      {/* 3. Website Agent: concentric rings + code angle brackets */}
      <circle className="ai-ink" cx="324" cy="78" r="26" />
      <circle className="ai-node ai-agent-ring" cx="324" cy="78" r="16" />
      <path className="ai-ink" d="M319 73 l-5 5 5 5 M329 73 l5 5 -5 5" />
      <text className="ai-dg-name" x="324" y="120" textAnchor="middle">
        Website Agent
      </text>

      {/* Tributary flowing UP from sketched repo/component tree into Website Agent */}
      <path className="ai-water ai-flow" d="M324 152 V126" style={{ animationDelay: "-0.9s" }} />
      <rect className="ai-ink ai-thin" x="296" y="154" width="56" height="22" rx="2" />
      <path className="ai-ink ai-thin" d="M306 161 h12 M312 161 v9 h16 M324 170 h18" />
      <text className="ai-dg-label" x="324" y="192" textAnchor="middle">
        repo · design system
      </text>

      {/* Quiet dashed bridge linking both agents' shared harness */}
      <path className="ai-ink ai-thin" strokeDasharray="3 4" d="M216 165 H292" />
      <text className="ai-dg-topo" x="254" y="156" textAnchor="middle">
        shared harness
      </text>

      {/* 4. Curved detour into isolated worktree patch + test check (mirrors Booking detour) */}
      <path className="ai-water ai-flow" d="M350 78 C384 78 396 58 430 58" style={{ animationDelay: "-0.3s" }} />
      <rect className="ai-ink" x="430" y="40" width="66" height="36" rx={R} />
      <path className="ai-ink ai-thin" d="M440 51 h28 M440 59 h44 M440 67 h22" />
      <path className="ai-water" d="M474 51 h10 M479 46 v10" />
      <text className="ai-dg-label" x="463" y="92" textAnchor="middle">
        worktree patch
      </text>

      <path className="ai-water ai-flow" d="M496 58 H524" style={{ animationDelay: "-0.7s" }} />
      <rect className="ai-ink" x="524" y="44" width="28" height="28" rx={R} />
      <path className="ai-ink" d="M532 58 l4 4 l9 -10" />
      <text className="ai-dg-label" x="538" y="92" textAnchor="middle">
        tests
      </text>

      {/* 5. Curved stream down to drawn person silhouette for PR approval (mirrors Fraud & TripLayer) */}
      <path className="ai-water ai-flow" d="M552 58 C580 58 590 78 618 78" style={{ animationDelay: "-0.1s" }} />
      <circle className="ai-ink" cx="638" cy="66" r="8" />
      <path className="ai-ink" d="M622 94 c3 -15 29 -15 32 0" />
      <text className="ai-dg-label" x="638" y="114" textAnchor="middle">
        PR approval
      </text>

      {/* 6. Flow into verified rescanned page with checkmark */}
      <path className="ai-water ai-flow" d="M660 78 H710" style={{ animationDelay: "-0.5s" }} />
      <rect className="ai-ink" x="710" y="54" width="76" height="50" rx={R} />
      <path className="ai-ink ai-thin" d="M710 65 h76 M720 76 h32 M720 86 h44 M720 95 h24" />
      <circle className="ai-node" cx="776" cy="92" r="9" />
      <path className="ai-ink" d="M771 92 l3.5 3.5 l6 -7" />
      <text className="ai-dg-label" x="748" y="122" textAnchor="middle">
        verified rescan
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

/** Pilot, an agentic travel layer (shape only): traveller intent and preferences flow into recommendations. */
export function TripLayerDiagram() {
  const inputs = [
    { y0: 54, y1: 64, delay: "0s" },
    { y0: 72, y1: 72, delay: "-0.4s" },
    { y0: 90, y1: 80, delay: "-0.8s" },
  ];
  const outcomes = [
    { y0: 62, y: 26, label: "destinations" },
    { y0: 72, y: 63, label: "stays" },
    { y0: 82, y: 100, label: "experiences" },
  ];
  return (
    <svg
      className="ai-dg"
      viewBox="0 0 400 150"
      role="img"
      aria-label="A traveller's intent and preferences flow into an agentic layer that recommends tailored destinations, stays, and experiences."
    >
      {/* Drawn traveller silhouette */}
      <circle className="ai-ink" cx="34" cy="56" r="11" />
      <path className="ai-ink" d="M14 96 c4 -22 36 -22 40 0" />
      <text className="ai-dg-label" x="34" y="122" textAnchor="middle">
        a traveller
      </text>

      {/* Three tidy streams carrying intent + preferences cleanly into the agentic layer */}
      <text className="ai-dg-topo" x="102" y="38" textAnchor="middle">
        intent + preferences
      </text>
      {inputs.map((inp, i) => (
        <g key={i}>
          <circle className="ai-node-issue" cx="64" cy={inp.y0} r="2.5" />
          <path
            className="ai-water ai-flow"
            d={`M71 ${inp.y0} C100 ${inp.y0} 114 ${inp.y1} 146 ${inp.y1}`}
            style={{ animationDelay: inp.delay }}
          />
        </g>
      ))}

      {/* Agentic layer: concentric ink & water rings with core dot (matches Beacon Agent) */}
      <circle className="ai-ink" cx="176" cy="72" r="28" />
      <circle className="ai-node ai-agent-ring" cx="176" cy="72" r="17" />
      <circle className="ai-node-issue" cx="176" cy="72" r="4" />
      <text className="ai-dg-label" x="176" y="122" textAnchor="middle">
        agentic layer
      </text>

      {/* Three distinct curved water branches fanning cleanly out from the right arc */}
      {outcomes.map((o, i) => (
        <g key={o.label}>
          <path
            className="ai-water ai-flow"
            d={`M204 ${o.y0} C238 ${o.y0} 248 ${o.y + 12} 280 ${o.y + 12}`}
            style={{ animationDelay: `${-i * 0.35}s` }}
          />
          <rect className="ai-ink" x="280" y={o.y} width="108" height="24" rx={R} />
          <text className="ai-dg-label" x="334" y={o.y + 15.5} textAnchor="middle">
            {o.label}
          </text>
        </g>
      ))}
    </svg>
  );
}
