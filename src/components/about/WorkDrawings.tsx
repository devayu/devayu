import type { WorkShow } from "@/types";
import Highlight, { plainText } from "@/components/Highlight";

// Small drawings of how a thing I built works, in the footer's hand: ink for structure, blue for
// what moves through it (requests, signals, bookings). Each is one idea, readable in a second;
// the words beside it say the rest. Water lines carry a slow current (CSS), still with reduced motion.

// a fixed scatter of signal dots, so the server and the client draw the same picture
const SIGNALS: [number, number][] = [
  [22, 34], [38, 22], [30, 52], [52, 40], [18, 70], [44, 64], [60, 24], [64, 56], [34, 86], [56, 84],
  [26, 104], [48, 106], [70, 96], [76, 72], [80, 40], [14, 50], [42, 120], [66, 116], [84, 108], [88, 58],
];

function Fraud() {
  return (
    <>
      {SIGNALS.map(([x, y], i) => (
        <circle key={i} className="wf-dot" cx={x} cy={y} r={2.4} />
      ))}
      {/* the signals gather into the check */}
      <path className="wf-water wf-flow" d="M90 40 C110 46 118 60 132 68 M92 96 C110 90 118 78 132 72 M96 68 H132" />
      {/* the check */}
      <rect className="wf-ink" x="132" y="52" width="36" height="36" rx="3" />
      <path className="wf-ink" d="M141 70 l6 6 l12 -13" />
      {/* clear: the booking goes through */}
      <path className="wf-water wf-flow" d="M168 66 C190 64 210 52 236 50" />
      <path className="wf-ink" d="M236 44 l8 6 l-8 6" />
      <text className="wf-label" x="200" y="40">
        goes through
      </text>
      {/* unclear: to a person, with the evidence */}
      <path className="wf-water wf-flow" d="M162 88 C176 106 196 112 220 112" />
      <circle className="wf-ink" cx="232" cy="104" r="5" />
      <path className="wf-ink" d="M222 124 c2 -9 18 -9 20 0" />
      <text className="wf-label" x="180" y="136">
        a person checks
      </text>
      <text className="wf-label" x="10" y="138">
        50+ signals
      </text>
    </>
  );
}

function Permissions() {
  const repos = [26, 56, 86, 116];
  return (
    <>
      {/* one model */}
      <circle className="wf-ink" cx="52" cy="71" r="22" />
      <circle className="wf-ink" cx="52" cy="71" r="13" />
      <circle className="wf-dot" cx="52" cy="71" r="3.5" />
      <text className="wf-label" x="22" y="120">
        one model
      </text>
      {/* the same rules, out to every repo */}
      {repos.map((y, i) => (
        <path key={i} className="wf-water wf-flow" d={`M74 71 C120 71 140 ${y} 200 ${y}`} style={{ animationDelay: `${-i * 0.3}s` }} />
      ))}
      {repos.map((y, i) => (
        <rect key={`r${i}`} className="wf-ink" x="200" y={y - 9} width="44" height="18" rx="3" />
      ))}
      {repos.map((y, i) => (
        <path key={`l${i}`} className="wf-ink wf-thin" d={`M208 ${y - 2} h22 M208 ${y + 3} h14`} />
      ))}
      <text className="wf-label" x="206" y="138">
        4 repos
      </text>
    </>
  );
}

function Booking() {
  const steps = [20, 76, 132, 188];
  return (
    <>
      {/* the booking, as small steps */}
      {steps.map((x, i) => (
        <rect key={i} className="wf-ink" x={x} y="38" width="34" height="24" rx="3" />
      ))}
      <path className="wf-water wf-flow" d="M54 50 H76 M110 50 H132" />
      {/* sold out at this step: not a dead end */}
      <path className="wf-ink" d="M140 44 l18 12 M158 44 l-18 12" />
      <text className="wf-label" x="124" y="28">
        sold out
      </text>
      {/* the way round: other rooms and prices, then on */}
      <path className="wf-water wf-flow" d="M149 62 C149 90 160 100 184 100" />
      <rect className="wf-ink" x="184" y="88" width="56" height="24" rx="3" />
      <path className="wf-ink wf-thin" d="M192 96 h26 M192 104 h36" />
      <path className="wf-water wf-flow" d="M212 88 C212 76 205 70 205 62" />
      <text className="wf-label" x="174" y="132">
        other rooms
      </text>
      <path className="wf-ink" d="M226 50 l6 6 l10 -12" />
    </>
  );
}

function Services() {
  // one block, then the same work as small services side by side
  const svc: [number, number][] = [
    [160, 30], [206, 30], [160, 64], [206, 64], [160, 98], [206, 98],
  ];
  return (
    <>
      <rect className="wf-ink" x="18" y="30" width="78" height="90" rx="4" />
      <path className="wf-ink wf-thin" d="M30 48 h54 M30 62 h40 M30 76 h50 M30 90 h34 M30 104 h46" />
      <text className="wf-label" x="22" y="138">
        one monolith
      </text>
      <path className="wf-water wf-flow" d="M100 75 H146" />
      <path className="wf-ink" d="M140 69 l8 6 l-8 6" />
      {svc.map(([x, y], i) => (
        <rect key={i} className="wf-ink" x={x} y={y} width="36" height="24" rx="3" />
      ))}
      {svc.map(([x, y], i) => (
        <path key={`l${i}`} className="wf-ink wf-thin" d={`M${x + 7} ${y + 10} h22 M${x + 7} ${y + 15} h14`} />
      ))}
      <text className="wf-label" x="166" y="138">
        services
      </text>
    </>
  );
}

function Review() {
  // a list of conditions being worked through: done, done, the one open now, still to come
  const rows = [26, 50, 74, 98];
  return (
    <>
      <rect className="wf-ink" x="40" y="14" width="180" height="112" rx="5" />
      {rows.map((y, i) => (
        <g key={i}>
          <rect className={i === 2 ? "wf-ink wf-open" : "wf-ink wf-thin"} x="52" y={y} width="156" height="18" rx="3" />
          <path className="wf-ink wf-thin" d={`M84 ${y + 7} h${70 - i * 8} M84 ${y + 12} h${44 + i * 6}`} />
          {i < 2 ? <path className="wf-ink" d={`M59 ${y + 9} l4 4 l8 -8`} /> : <circle className={i === 2 ? "wf-dot" : "wf-ink wf-thin"} cx="65" cy={y + 9} r="4" />}
        </g>
      ))}
      <text className="wf-label" x="52" y="140">
        conditions, reviewed one by one
      </text>
    </>
  );
}

function Jobs() {
  // before: a queue always running; after: a clock, and jobs that run on it
  const ticks = [52, 112, 172];
  return (
    <>
      <text className="wf-label" x="12" y="24">
        before: a queue, always on
      </text>
      <path className="wf-ink wf-thin" d="M12 36 H248 M12 56 H248" />
      {Array.from({ length: 14 }, (_, i) => (
        <circle key={i} className="wf-dot wf-faint" cx={20 + i * 17} cy={46} r={2.6} />
      ))}
      <text className="wf-label" x="12" y="84">
        now: jobs on a schedule
      </text>
      <circle className="wf-ink" cx="28" cy="112" r="14" />
      <path className="wf-ink" d="M28 103 v9 l6 4" />
      <path className="wf-ink wf-thin" d="M46 112 H248" />
      {ticks.map((x, i) => (
        <g key={i}>
          <path className="wf-ink wf-thin" d={`M${x} 106 v12`} />
          <rect className="wf-ink" x={x + 8} y="102" width="34" height="20" rx="3" />
          <path className="wf-water wf-flow" d={`M${x + 12} 112 h26`} style={{ animationDelay: `${-i * 0.4}s` }} />
        </g>
      ))}
    </>
  );
}

function Merge() {
  // two native apps, their code flowing together into one
  return (
    <>
      <rect className="wf-ink" x="18" y="18" width="30" height="48" rx="6" />
      <rect className="wf-ink" x="18" y="80" width="30" height="48" rx="6" />
      <path className="wf-ink wf-thin" d="M28 24 h10 M28 86 h10" />
      <text className="wf-label" x="56" y="30">
        iOS
      </text>
      <text className="wf-label" x="56" y="122">
        Android
      </text>
      <path className="wf-water wf-flow" d="M48 42 C110 42 120 73 170 73 M48 104 C110 104 120 73 170 73" />
      <rect className="wf-ink" x="170" y="49" width="30" height="48" rx="6" />
      <path className="wf-ink wf-thin" d="M180 55 h10" />
      <circle className="wf-ink" cx="185" cy="73" r="8" />
      <ellipse className="wf-ink wf-thin" cx="185" cy="73" rx="12" ry="4.5" />
      <text className="wf-label" x="168" y="114">
        one codebase
      </text>
      <text className="wf-label wf-big" x="210" y="78">
        2 → 1
      </text>
    </>
  );
}

const DRAW = { fraud: Fraud, permissions: Permissions, booking: Booking, services: Services, review: Review, jobs: Jobs, merge: Merge };

export default function WorkDrawings({ shows }: { shows: WorkShow[] }) {
  return (
    <ul className="wf-row">
      {shows.map((s) => {
        const Draw = DRAW[s.drawing];
        return (
          <li key={s.drawing} className="wf">
            <svg className="wf-art" viewBox="0 0 260 144" role="img" aria-label={`${s.title}: ${plainText(s.line)}`}>
              <Draw />
            </svg>
            <p className="wf-title">{s.title}</p>
            <p className="wf-line">
              <Highlight text={s.line} className="about-hl" />
            </p>
          </li>
        );
      })}
    </ul>
  );
}
