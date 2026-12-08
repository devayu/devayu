import { INK, type ProductId } from "./content";

// Each product drawn the way the catalogue would: a plain side view, black line, flat colour, no
// shading. The chair's frame is one tube; the bend is worked out from its segment lengths and turn
// angles, so the lesson can bend the same tube from straight (t = 0) to the finished chair (t = 1).

const K = INK.ink;
const SW = 5;

/** where a drawing sits inside a still life: its top-left corner and its size */
export type At = { x: number; y: number; s: number };

function Frame({ at, label, children }: { at?: At; label?: string; children: React.ReactNode }) {
  if (at)
    return (
      <svg x={at.x} y={at.y} width={at.s} height={at.s} viewBox="0 0 200 200" overflow="visible">
        {children}
      </svg>
    );
  return (
    <svg viewBox="0 0 200 200" className="pl-draw" role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      {children}
    </svg>
  );
}

/* ——— the chair's tube: lengths and directions of its straight runs ——— */

// back post down, seat forward, front leg down, floor runner back
const RUNS: { len: number; dir: number }[] = [
  { len: 78, dir: 90 },
  { len: 70, dir: 0 },
  { len: 66, dir: 90 },
  { len: 82, dir: 180 },
];

/** The tube's points, bent by t (0 straight, 1 the chair), fitted inside a 200 × 200 box. */
export function tubePoints(t: number) {
  const pts: [number, number][] = [[0, 0]];
  RUNS.forEach((r) => {
    const a = (r.dir * t * Math.PI) / 180;
    const [x, y] = pts[pts.length - 1];
    pts.push([x + Math.cos(a) * r.len, y + Math.sin(a) * r.len]);
  });
  const xs = pts.map((p) => p[0]);
  const ys = pts.map((p) => p[1]);
  const cx = (Math.min(...xs) + Math.max(...xs)) / 2;
  const cy = (Math.min(...ys) + Math.max(...ys)) / 2;
  // a straight tube is longer than the box: draw it smaller until it bends into shape
  const k = Math.min(1, 176 / Math.max(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys)));
  return pts.map(([x, y]) => [100 + (x - cx) * k, 100 + (y - cy) * k] as [number, number]);
}

export function ChairDrawing({
  frame = INK.steel,
  seat = "#d9c39a",
  arms = false,
  t = 1,
  label,
  at,
  apart = false,
}: {
  frame?: string;
  seat?: string;
  arms?: boolean;
  t?: number;
  label?: string;
  at?: At;
  /** take the seat and back off the frame, along straight lines */
  apart?: boolean;
}) {
  const p = tubePoints(t);
  const done = t >= 0.999;
  // the seat and the back hang on the bent frame
  const [b0, b1, s1] = [p[0], p[1], p[2]];
  return (
    <Frame at={at} label={label}>
      {done && (
        <>
          <rect
            className="pl-part"
            style={{ transform: apart ? "translate(-34px, -6px)" : undefined }}
            x={b0[0] - 6}
            y={b0[1] + 2}
            width={12}
            height={b1[1] - b0[1] - 22}
            fill={seat}
            stroke={K}
            strokeWidth={3}
          />
          <rect
            className="pl-part"
            style={{ transform: apart ? "translate(10px, -40px)" : undefined }}
            x={b1[0] + 2}
            y={b1[1] - 11}
            width={s1[0] - b1[0] - 4}
            height={11}
            fill={seat}
            stroke={K}
            strokeWidth={3}
          />
        </>
      )}
      <polyline points={p.map((q) => q.join(",")).join(" ")} fill="none" stroke={K} strokeWidth={SW + 4} strokeLinejoin="round" strokeLinecap="round" />
      <polyline points={p.map((q) => q.join(",")).join(" ")} fill="none" stroke={frame} strokeWidth={SW} strokeLinejoin="round" strokeLinecap="round" />
      {done && arms && (
        <>
          <polyline
            points={`${b0[0]},${b0[1] + 38} ${s1[0] - 6},${b0[1] + 38} ${s1[0] - 6},${b1[1] - 11}`}
            fill="none"
            stroke={K}
            strokeWidth={SW + 3}
            strokeLinejoin="round"
          />
          <polyline points={`${b0[0]},${b0[1] + 38} ${s1[0] - 6},${b0[1] + 38} ${s1[0] - 6},${b1[1] - 11}`} fill="none" stroke={frame} strokeWidth={SW - 1} strokeLinejoin="round" />
        </>
      )}
    </Frame>
  );
}

export function StoolDrawing({ seat = "#d9c39a", at }: { seat?: string; at?: At }) {
  return (
    <Frame at={at}>
      <path d="M64 92 L52 168 M100 96 L100 170 M136 92 L148 168" stroke={K} strokeWidth={SW + 3} strokeLinecap="round" />
      <path d="M64 92 L52 168 M100 96 L100 170 M136 92 L148 168" stroke={INK.steel} strokeWidth={SW - 1} strokeLinecap="round" />
      <ellipse cx="100" cy="86" rx="52" ry="12" fill={seat} stroke={K} strokeWidth={3} />
      <rect x="48" y="86" width="104" height="8" fill={seat} stroke={K} strokeWidth={3} />
    </Frame>
  );
}

export function NightLampDrawing({ shade = INK.yellow, tilt = -24, at }: { shade?: string; tilt?: number; at?: At }) {
  return (
    <Frame at={at}>
      <ellipse cx="96" cy="164" rx="40" ry="9" fill={K} />
      <rect x="56" y="150" width="80" height="14" fill={INK.steel} stroke={K} strokeWidth={3} />
      <circle cx="122" cy="157" r="3.5" fill={INK.red} />
      <path d="M96 150 L96 104" stroke={K} strokeWidth={6} strokeLinecap="round" />
      <g style={{ transform: `rotate(${tilt}deg)`, transformOrigin: "96px 100px" }}>
        <circle cx="96" cy="100" r="5" fill={K} />
        <path d="M70 100 A30 30 0 0 1 130 100 Z" transform="translate(16 -36)" fill={shade} stroke={K} strokeWidth={3} />
        <path d="M96 100 L112 66" stroke={K} strokeWidth={4} />
      </g>
    </Frame>
  );
}

export function GlassLampDrawing({ base = INK.steel, lit = true, at }: { base?: string; lit?: boolean; at?: At }) {
  return (
    <Frame at={at}>
      {lit && <circle cx="100" cy="70" r="62" fill={INK.yellow} opacity="0.22" />}
      <ellipse cx="100" cy="170" rx="42" ry="8" fill={base} stroke={K} strokeWidth={3} />
      <rect x="93" y="76" width="14" height="92" fill="#e9eef0" stroke={K} strokeWidth={3} />
      <path d="M100 80 V164" stroke={INK.steel} strokeWidth={3} />
      <path d="M52 78 A48 48 0 0 1 148 78 Z" fill="#fbf9f4" stroke={K} strokeWidth={3} />
      <circle cx="100" cy="26" r="4" fill={K} />
    </Frame>
  );
}

export function TablesDrawing({ tops = ["#d8d5cf", "#b3afa8", "#7f7b75", "#3b3936"], at }: { tops?: string[]; at?: At }) {
  const sizes = [
    { x: 22, w: 156, y: 84 },
    { x: 34, w: 132, y: 102 },
    { x: 46, w: 108, y: 120 },
    { x: 58, w: 84, y: 138 },
  ];
  return (
    <Frame at={at}>
      {sizes.map((s, i) => (
        <g key={i}>
          <path d={`M${s.x + 6} ${s.y} V172 M${s.x + s.w - 6} ${s.y} V172`} stroke={K} strokeWidth={5} />
          <rect x={s.x} y={s.y - 8} width={s.w} height={8} fill={tops[i]} stroke={K} strokeWidth={3} />
        </g>
      ))}
    </Frame>
  );
}

/** The teapot, built from plain solids. `apart` slides each solid out along a straight line. */
export function TeapotDrawing({ metal = INK.steel, apart = 0, at }: { metal?: string; apart?: number; at?: At }) {
  const a = apart;
  return (
    <Frame at={at}>
      {/* the cross foot */}
      <g style={{ transform: `translateY(${a * 26}px)` }} className="pl-part">
        <rect x="62" y="150" width="76" height="7" fill={K} />
        <rect x="95" y="144" width="10" height="20" fill={K} />
      </g>
      {/* the half sphere */}
      <g className="pl-part">
        <path d="M54 96 A46 46 0 0 0 146 96 Z" fill={metal} stroke={K} strokeWidth={3} />
        <path d="M70 112 A30 30 0 0 0 98 136" fill="none" stroke={INK.sheet} strokeWidth={3} />
      </g>
      {/* the spout */}
      <g style={{ transform: `translateX(${a * 28}px)` }} className="pl-part">
        <path d="M140 104 L172 88 L174 94 L144 114 Z" fill={metal} stroke={K} strokeWidth={3} />
      </g>
      {/* the handle */}
      <g style={{ transform: `translateX(${a * -30}px)` }} className="pl-part">
        <path d="M54 92 Q30 90 30 112 Q30 128 58 124" fill="none" stroke={K} strokeWidth={8} strokeLinecap="round" />
      </g>
      {/* the disc lid and its knob */}
      <g style={{ transform: `translateY(${a * -30}px)` }} className="pl-part">
        <rect x="56" y="88" width="88" height="8" fill={K} />
        <circle cx="100" cy="76" r="9" fill={K} />
        <rect x="97" y="80" width="6" height="9" fill={K} />
      </g>
    </Frame>
  );
}

export function ProductDrawing({ id, color }: { id: ProductId; color?: string }) {
  switch (id) {
    case "chair":
      return <ChairDrawing frame={color} />;
    case "stool":
      return <StoolDrawing seat={color} />;
    case "night-lamp":
      return <NightLampDrawing shade={color} />;
    case "glass-lamp":
      return <GlassLampDrawing base={color} />;
    case "tables":
      return <TablesDrawing tops={color && color !== "#8f8c86" ? [color, color, color, color] : undefined} />;
    case "teapot":
      return <TeapotDrawing metal={color} />;
  }
}

/* ——— a still life: things standing on one floor line ——— */

// Each drawing's own floor (its lowest point, in its 200-unit box) so it lands on the floor exactly.
const FLOOR = { chair: 172, tables: 172, glass: 178, night: 173, teapot: 164 };
const TABLE_TOP = 76;
const W = 600;
const H = 500;
const Y = 430;

const on = (floor: number, s: number) => Y - (floor * s) / 200;

export function StillLife({ lamp = "glass", label }: { lamp?: "glass" | "night"; label?: string }) {
  const tableS = 230;
  const tableY = on(FLOOR.tables, tableS);
  const top = tableY + (TABLE_TOP * tableS) / 200;
  const potS = 112;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="pl-draw" role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      <ChairDrawing seat="#d9c39a" at={{ x: 20, y: on(FLOOR.chair, 250), s: 250 }} />
      <TablesDrawing at={{ x: 250, y: tableY, s: tableS }} />
      <TeapotDrawing at={{ x: 250 + tableS / 2 - potS / 2, y: top - (FLOOR.teapot * potS) / 200, s: potS }} />
      {lamp === "glass" ? (
        <GlassLampDrawing at={{ x: 440, y: on(FLOOR.glass, 170), s: 170 }} />
      ) : (
        <NightLampDrawing at={{ x: 450, y: on(FLOOR.night, 150), s: 150 }} />
      )}
      <rect x="0" y={Y} width={W} height="12" fill={K} />
    </svg>
  );
}
