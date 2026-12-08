// The footer's pen-and-ink mountain, generated once from a fixed seed so the server and the
// client draw the same lines. Everything is in a 1440 × 440 box whose bottom edge is the sea.
// Light comes from the upper left: the right flank of the peak is hatched, the far range is pale.

export const W = 1440;
export const H = 440;

type P = [number, number];

function rng(seed: number) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

const f = (n: number) => Math.round(n * 10) / 10;

/** Roughen a polyline: insert midpoints pushed off the line, smaller at every level. */
function displace(pts: P[], depth: number, rough: number, r: () => number): P[] {
  let out = pts;
  for (let d = 0; d < depth; d++) {
    const next: P[] = [out[0]];
    for (let i = 1; i < out.length; i++) {
      const [ax, ay] = out[i - 1];
      const [bx, by] = out[i];
      const len = Math.hypot(bx - ax, by - ay);
      const nx = -(by - ay) / (len || 1);
      const ny = (bx - ax) / (len || 1);
      const k = (r() - 0.5) * len * rough;
      next.push([(ax + bx) / 2 + nx * k, (ay + by) / 2 + ny * k], out[i]);
    }
    out = next;
    rough *= 0.55;
  }
  return out;
}

/** A pen line through the points: small tremor, straight segments (pens don't spline). */
function pen(pts: P[], r: () => number, tremor = 1.1) {
  return pts.map(([x, y], i) => `${i ? "L" : "M"}${f(x + (r() - 0.5) * tremor)} ${f(y + (r() - 0.5) * tremor)}`).join("");
}

/** A smooth curve through the points (Catmull-Rom as cubic Béziers), for water. */
function smooth(pts: P[]) {
  let d = `M${f(pts[0][0])} ${f(pts[0][1])}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] ?? p2;
    d += `C${f(p1[0] + (p2[0] - p0[0]) / 6)} ${f(p1[1] + (p2[1] - p0[1]) / 6)} ${f(p2[0] - (p3[0] - p1[0]) / 6)} ${f(p2[1] - (p3[1] - p1[1]) / 6)} ${f(p2[0])} ${f(p2[1])}`;
  }
  return d;
}

/** Parallel strokes across a region (clipped later), each a little uneven, as one path. */
function hatch(x0: number, x1: number, step: number, dx: number, dy: number, yMin: number, r: () => number) {
  let d = "";
  for (let x = x0; x < x1; x += step * (0.8 + r() * 0.4)) {
    const a = 0.12 + r() * 0.12; // where the stroke starts and stops, so ends don't line up
    const b = 0.86 + r() * 0.12;
    const sx = x + dx * a;
    const sy = H + 6 + dy * a;
    const ex = x + dx * b + (r() - 0.5) * 4;
    const ey = H + 6 + dy * b;
    if (Math.max(sy, ey) < yMin) continue;
    d += `M${f(sx)} ${f(sy)}L${f(ex)} ${f(ey)}`;
  }
  return d;
}

const r = rng(20261207);

// the far range, pale, behind
const farPts = displace(
  [
    [-30, 300],
    [140, 252],
    [300, 214],
    [470, 268],
    [600, 250],
    [700, 300],
    [1120, 290],
    [1250, 206],
    [1370, 246],
    [1480, 232],
  ],
  4,
  0.22,
  r
);

// the mountain's ridge, left foot to right foot, peak at 860
const ridgePts = displace(
  [
    [330, H + 4],
    [520, 318],
    [660, 196],
    [780, 112],
    [862, 64],
    [930, 120],
    [1040, 188],
    [1110, 214],
    [1210, 300],
    [1390, H + 4],
  ],
  4,
  0.16,
  r
);
const peakIdx = ridgePts.reduce((best, p, i) => (p[1] < ridgePts[best][1] ? i : best), 0);
const peak = ridgePts[peakIdx];

// the spine: the edge of the shadow, from the peak down to the foot
const spinePts = displace(
  [
    peak,
    [884, 150],
    [872, 240],
    [906, 330],
    [890, H + 6],
  ],
  3,
  0.18,
  r
);

// the shadowed flank: spine down, then back up the right ridge to the peak
const shadow: P[] = [...spinePts, ...ridgePts.slice(peakIdx).reverse()];
const body: P[] = [...ridgePts, [ridgePts[ridgePts.length - 1][0], H + 8], [ridgePts[0][0], H + 8]];

// ridges and gullies on the lit face, short strokes falling from the ridge
const gullies: P[][] = [
  [
    [760, 128],
    [748, 176],
    [756, 214],
  ],
  [
    [682, 186],
    [664, 236],
    [672, 270],
  ],
  [
    [1000, 170],
    [990, 220],
    [1002, 262],
  ],
  [
    [574, 282],
    [560, 320],
  ],
  [
    [818, 96],
    [806, 130],
  ],
].map((g) => displace(g as P[], 2, 0.3, r));

// the stream: a spring under the peak on the lit face, down the slope, over a ledge, to the sea
const streamPts: P[] = [
  [848, 150],
  [830, 190],
  [842, 228],
  [812, 262],
  [822, 300],
  [796, 330],
];
const fallTop: P = [794, 334];
const fallBottom: P = [790, 372];

/* ——— more water: every stream on the mountain comes down to the one pool at the foot of the fall ——— */
const pool = fallBottom;
// from the snow on the shaded side: across the spine and round the front of the mountain
const shadedPts: P[] = [
  [904, 104],
  [924, 150],
  [912, 196],
  [880, 236],
  [868, 280],
  [836, 318],
  [814, 352],
  [pool[0] + 6, pool[1] - 2],
];
// off the left shoulder, running in under the lit face
const shoulderPts: P[] = [
  [706, 176],
  [690, 222],
  [712, 262],
  [738, 300],
  [756, 340],
  [pool[0] - 8, pool[1] - 2],
];
// the river from the pool to the sea, widening as it goes: two banks either side of its line
const riverLine: P[] = [
  [pool[0], pool[1] + 2],
  [774, 392],
  [784, 410],
  [762, 426],
  [752, H + 6],
];
const riverWidth = (i: number, n: number) => 2 + 13 * (i / n);
const riverBank = (s: number) => riverLine.map(([x, y], i) => [x + s * riverWidth(i, riverLine.length - 1), y] as P);

/** The highest ink: the peak's tip, less half a pen line. */
export const TOP = Math.floor(peak[1] - 2);

export const mountain = {
  far: pen(farPts, r, 0.8),
  ridge: pen(ridgePts, r),
  ridge2: pen(ridgePts, r, 2.2), // the second, looser pass of the pen
  spine: pen(spinePts, r, 1.4),
  gullies: gullies.map((g) => pen(g, r, 1)).join(""),
  shadowClip: `M${shadow.map(([x, y]) => `${f(x)} ${f(y)}`).join("L")}Z`,
  bodyClip: `M${body.map(([x, y]) => `${f(x)} ${f(y)}`).join("L")}Z`,
  // the shadow: one pass of hatching, then a cross pass low down where it's darkest
  hatch: hatch(700, 1560, 7, -260, -420, 0, r),
  cross: hatch(780, 1560, 9, 300, -300, 0, r),
  // a light tone at the foot of the lit face, so the mountain sits on something
  foot: hatch(420, 860, 13, -70, -80, 0, r),
  // the water: the full stream, then strands that join lower down, so it widens as it falls
  stream: smooth([...streamPts, fallTop]),
  strands: [
    smooth(streamPts.slice(2).map(([x, y]) => [x + 3.5, y + 2] as P).concat([[797, 336]])),
    smooth(streamPts.slice(3).map(([x, y]) => [x - 3, y + 3] as P).concat([[791, 336]])),
  ],
  falls: [-2.5, 0.5, 3].map((o) => `M${f(fallTop[0] + o)} ${f(fallTop[1])}L${f(fallBottom[0] + o * 1.3)} ${f(fallBottom[1])}`),
  /** the fall as one line, for the leading droplet */
  fall: `M${f(fallTop[0])} ${f(fallTop[1])}L${f(fallBottom[0])} ${f(fallBottom[1])}`,
  /** the spring, and the pool at the foot of the fall where the spray rises */
  spring: streamPts[0],
  pool: fallBottom,
  tribs: [smooth(shadedPts), smooth(shoulderPts)],
  poolRing: `M${f(pool[0] - 14)} ${f(pool[1] + 1)}a14 4 0 1 0 28 0a14 4 0 1 0 -28 0`,
  riverFill: `M${riverBank(-1).map(([x, y]) => `${f(x)} ${f(y)}`).join("L")}L${riverBank(1).reverse().map(([x, y]) => `${f(x)} ${f(y)}`).join("L")}Z`,
  riverBanks: [smooth(riverBank(-1)), smooth(riverBank(1))],
  river: smooth(riverLine),
  /** where the stream meets the sea, in box units */
  mouth: [752, H] as P,
  birds: "M300 150q6 -5 11 0q5 -5 11 0M346 128q4 -3.5 8 0q4 -3.5 8 0",
};
