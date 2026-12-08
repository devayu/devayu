import { parts } from "./content";
import { building, fit, FH, HALF, MAST, POD, PODX, PODZ, projector, pts, type Part, type V3 } from "./tower";

// One drawing of the Slow Turn: the building in lines, its measurements in red (height, the level
// marks, the floor width, the bottom width, one floor's height) and, if asked, a hand-lettered
// label on every part with a leader line. The drawing fits itself to its sheet, so it works at
// any angle and any number of floors.

type Props = {
  floors: number;
  twist: number;
  cut?: number;
  apart?: number;
  yaw: number;
  pitch: number;
  w?: number;
  h?: number;
  dims?: boolean;
  labels?: boolean;
  hi?: Part | null;
  title: string;
  /** label parts with their building words instead of small words */
  big?: boolean;
};

// where each label sits relative to its part, in sheet units
const LABEL_AT: Record<Part, [number, number]> = {
  legs: [80, 26],
  base: [90, 36],
  core: [110, -40],
  floors: [100, -30],
  posts: [100, 40],
  top: [80, 8],
};

export default function Drawing({ floors, twist, cut = floors, apart = 0, yaw, pitch, w = 1000, h = 860, dims = true, labels = true, hi = null, title, big = false }: Props) {
  const b = building({ floors, twist, cut, apart });
  const P = projector(yaw, pitch);
  const X = -PODX - 26;
  const dimPts: V3[] = dims ? [[X - 14, 0, -PODZ], [X - 14, b.top, -PODZ], [-PODX, 0, PODZ + 34], [PODX, 0, PODZ + 34]] : [];
  const all: [number, number][] = [...b.segs.flatMap((s) => [P(s.a), P(s.b)]), ...b.polys.flatMap((p) => p.pts.map(P)), ...dimPts.map(P)];
  const right = labels ? 330 : 40;
  const { map } = fit(all, { x: dims ? 120 : 40, y: 40, w: w - right - (dims ? 120 : 40), h: h - 80 });
  // rounded to a tenth: the server and the browser must write the same numbers
  const S = (p: V3): [number, number] => {
    const [x, y] = map(P(p));
    return [Math.round(x * 10) / 10, Math.round(y * 10) / 10];
  };
  const cls = (part: Part, c?: string) => `st-p st-${part}${c ? ` ${c.trim()}` : ""}${hi === part ? " st-hi" : ""}`;

  const dim = (a: V3, bb: V3, label: string, off: [number, number], key: string) => {
    const A = S(a);
    const B = S(bb);
    const dx = B[0] - A[0];
    const dy = B[1] - A[1];
    const L = Math.hypot(dx, dy) || 1;
    const ux = dx / L;
    const uy = dy / L;
    const hx = -uy * 5;
    const hy = ux * 5;
    const ar = (x: number, y: number, d: number) =>
      `M${x.toFixed(1)} ${y.toFixed(1)} l${(ux * 12 * d + hx).toFixed(1)} ${(uy * 12 * d + hy).toFixed(1)} M${x.toFixed(1)} ${y.toFixed(1)} l${(ux * 12 * d - hx).toFixed(1)} ${(uy * 12 * d - hy).toFixed(1)}`;
    return (
      <g key={key}>
        <path className="st-dim" d={`M${A[0].toFixed(1)} ${A[1].toFixed(1)} L${B[0].toFixed(1)} ${B[1].toFixed(1)} ${ar(A[0], A[1], 1)} ${ar(B[0], B[1], -1)}`} />
        <text className="st-dimt" x={(A[0] + B[0]) / 2 + off[0]} y={(A[1] + B[1]) / 2 + off[1]}>
          {label}
        </text>
      </g>
    );
  };
  const ext = (a: V3, bb: V3, key: string) => {
    const A = S(a);
    const B = S(bb);
    return <line key={key} className="st-ext" x1={A[0]} y1={A[1]} x2={B[0]} y2={B[1]} />;
  };

  return (
    <svg className="st-draw" viewBox={`0 0 ${w} ${h}`} role="img" aria-label={title}>
      <g>
        {b.polys.map((p, i) => (
          <path key={`p${i}`} className={cls(p.part, p.cls)} d={`M${pts(p.pts.map((q) => S(q)))} Z`} />
        ))}
        {b.segs.map((s, i) => {
          const A = S(s.a);
          const B = S(s.b);
          return <line key={`s${i}`} className={cls(s.part, s.cls)} x1={A[0]} y1={A[1]} x2={B[0]} y2={B[1]} />;
        })}
      </g>
      {dims && apart < 0.05 ? (
        <g>
          {ext([-PODX, 0, -PODZ], [X, 0, -PODZ], "e1")}
          {ext([-HALF, b.roof, -HALF], [X, b.roof, -PODZ], "e2")}
          {ext([0, b.top, 0], [X - 14, b.top, -PODZ], "e3")}
          {dim([X, 0, -PODZ], [X, b.roof, -PODZ], `${b.roof.toFixed(1)} m`, [-96, 0], "h")}
          {dim([X - 14, b.roof, -PODZ], [X - 14, b.top, -PODZ], `+${MAST}`, [-56, 0], "m")}
          {Array.from({ length: Math.floor(floors / 10) + 1 }, (_, k) => {
            const A = S([X, POD + k * 10 * FH, -PODZ]);
            return (
              <g key={`l${k}`}>
                <path className="st-dim" d={`M${(A[0] - 7).toFixed(1)} ${A[1].toFixed(1)} h14`} />
                <text className="st-lvl" x={A[0] + 12} y={A[1] + 5}>
                  +{(POD + k * 10 * FH).toFixed(1)}
                </text>
              </g>
            );
          })}
          {ext([-HALF, 0, HALF], [-HALF, 0, PODZ + 20], "e4")}
          {ext([HALF, 0, HALF], [HALF, 0, PODZ + 20], "e5")}
          {dim([-HALF, 0, PODZ + 20], [HALF, 0, PODZ + 20], "36 m", [-22, 26], "w")}
          {dim([-PODX, 0, PODZ + 34], [PODX, 0, PODZ + 34], "60 m", [-22, 28], "pw")}
          {dim([HALF + 10, POD, -HALF], [HALF + 10, POD + FH, -HALF], "4.2", [10, 6], "fh")}
        </g>
      ) : null}
      {labels ? (
        <g className="st-labels">
          {parts.map((p) => {
            const A = S(b.anchors[p.id]);
            const [dx, dy] = LABEL_AT[p.id];
            const ex = A[0] + dx;
            const ey = A[1] + dy;
            return (
              <g key={p.id} className={`st-label${hi === p.id ? " st-hi" : ""}`}>
                <circle cx={A[0]} cy={A[1]} r="4" className="st-dot" />
                <path className="st-lead" d={`M${A[0].toFixed(1)} ${A[1].toFixed(1)} L${ex.toFixed(1)} ${ey.toFixed(1)} h30`} />
                <text className="st-lab" x={ex + 36} y={ey + 6}>
                  {p.no} {big ? p.name : p.label}
                </text>
              </g>
            );
          })}
        </g>
      ) : null}
    </svg>
  );
}
