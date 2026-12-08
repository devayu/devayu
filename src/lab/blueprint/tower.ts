// The Slow Turn's geometry, in metres, and one orthographic projection. The 3D drawing, the
// exploded view and the flat views all draw from this, so every measurement on the site is
// worked out from the same building.

export const FH = 4.2; // one floor, floor to floor
export const POD = 12; // the wide bottom: three floors of shops
export const HALF = 18; // half a floor plate: 36 m square
export const CORE = 6; // half the middle part: 12 m square
export const MAST = 30; // the thin pointy top
export const PODX = 30; // half the wide bottom: 60 × 48 m
export const PODZ = 24;
export const LEGS = 30; // how deep the legs go

export type Part = "legs" | "base" | "core" | "floors" | "posts" | "top";
export type V3 = [number, number, number];
export type Seg = { a: V3; b: V3; part: Part; cls?: string };
export type Poly = { pts: V3[]; part: Part; cls?: string };

export const roofOf = (floors: number) => POD + floors * FH;

/** Where corner k of floor i is, after the floor has turned its share of the twist. */
export function corner(i: number, k: number, floors: number, twist: number): V3 {
  const r = ((twist * i) / floors) * (Math.PI / 180);
  const [x, z] = ([[-1, -1], [1, -1], [1, 1], [-1, 1]] as const)[k];
  return [(x * Math.cos(r) - z * Math.sin(r)) * HALF, POD + i * FH, (x * Math.sin(r) + z * Math.cos(r)) * HALF];
}

const square = (half: number, y: number, rotDeg: number): V3[] => {
  const r = (rotDeg * Math.PI) / 180;
  return ([[-1, -1], [1, -1], [1, 1], [-1, 1]] as const).map(([x, z]) => [(x * Math.cos(r) - z * Math.sin(r)) * half, y, (x * Math.sin(r) + z * Math.cos(r)) * half]);
};

/**
 * The building as lines and outlines, each tagged with its part. `cut`: floors above it are drawn
 * faint. `apart`: 0..1, how far the big pieces are pulled apart (the exploded view).
 */
export function building({ floors, twist, cut = floors, apart = 0 }: { floors: number; twist: number; cut?: number; apart?: number }) {
  const segs: Seg[] = [];
  const polys: Poly[] = [];
  const roof = roofOf(floors);
  const lift = {
    legs: -26 * apart,
    base: 0,
    floors: 16 * apart,
    core: 16 * apart,
    top: 46 * apart,
  };
  const coreShift = 70 * apart;
  const up = (p: V3, dy: number, dx = 0): V3 => [p[0] + dx, p[1] + dy, p[2]];

  // deep legs into the ground
  for (const [x, z] of [[-24, -20], [24, -20], [24, 20], [-24, 20], [-8, -8], [8, 8], [8, -8], [-8, 8]] as const)
    segs.push({ a: [x, lift.legs, z], b: [x, -LEGS + lift.legs, z], part: "legs", cls: "dash" });

  // the wide bottom part with the shops
  const pod: V3[] = [[-PODX, 0, -PODZ], [PODX, 0, -PODZ], [PODX, 0, PODZ], [-PODX, 0, PODZ]];
  for (const y of [0, 4, 8, POD]) polys.push({ pts: pod.map((p) => up(p, y + lift.base)), part: "base", cls: y === 0 || y === POD ? "" : "thin" });
  for (const p of pod) segs.push({ a: p, b: up(p, POD), part: "base" });

  // the floors, each turned a little more than the one below, and the posts between them
  for (let i = 0; i <= floors; i++) {
    const spread = apart * i * 0.9; // pulled apart, the floors fan out a little
    const faint = i > cut ? " faint" : "";
    const isCut = i === cut && cut < floors;
    polys.push({
      pts: square(HALF, POD + i * FH + lift.floors + spread, (twist * i) / floors),
      part: "floors",
      cls: (i % 5 === 0 ? "" : "thin") + faint + (isCut ? " cut" : ""),
    });
    if (i < floors && apart < 0.05)
      for (let k = 0; k < 4; k++) segs.push({ a: corner(i, k, floors, twist), b: corner(i + 1, k, floors, twist), part: "posts", cls: i >= cut ? "faint" : "" });
  }

  // the hard middle part with the lifts and the stairs
  for (const [x, z] of [[-CORE, -CORE], [CORE, -CORE], [CORE, CORE], [-CORE, CORE]] as const)
    segs.push({ a: [x + coreShift, lift.core, z], b: [x + coreShift, roof + 6 + lift.core, z], part: "core", cls: "heavy" });
  polys.push({ pts: square(CORE, roof + 6 + lift.core, 0).map((p) => up(p, 0, coreShift)), part: "core", cls: "heavy" });
  polys.push({ pts: square(CORE, lift.core, 0).map((p) => up(p, 0, coreShift)), part: "core", cls: "heavy" });

  // the thin pointy top
  segs.push({ a: [0, roof + 6 + lift.top, 0], b: [0, roof + MAST + lift.top, 0], part: "top", cls: "heavy" });
  segs.push({ a: [-3, roof + 6 + lift.top, 0], b: [0, roof + 14 + lift.top, 0], part: "top" });
  segs.push({ a: [3, roof + 6 + lift.top, 0], b: [0, roof + 14 + lift.top, 0], part: "top" });

  // where each part's label points
  const mid = Math.round(floors * 0.3);
  const anchors: Record<Part, V3> = {
    legs: [24, -18 + lift.legs, 20],
    base: [PODX, 6, PODZ],
    core: [CORE + coreShift, roof * 0.55 + lift.core, CORE],
    floors: square(HALF, POD + Math.round(floors * 0.8) * FH + lift.floors + apart * Math.round(floors * 0.8) * 0.9, (twist * 0.8))[1],
    posts: apart < 0.05 ? corner(mid, 1, floors, twist) : corner(mid, 1, floors, twist),
    top: [0, roof + MAST - 6 + lift.top, 0],
  };

  return { segs, polys, roof, top: roof + MAST, anchors };
}

/** An orthographic view: turn round the building (yaw), then look down at it (pitch). */
export function projector(yaw: number, pitch: number) {
  const cy = Math.cos((yaw * Math.PI) / 180);
  const sy = Math.sin((yaw * Math.PI) / 180);
  const cp = Math.cos((pitch * Math.PI) / 180);
  const sp = Math.sin((pitch * Math.PI) / 180);
  return ([x, y, z]: V3): [number, number] => {
    const X = x * cy + z * sy;
    const Z = -x * sy + z * cy;
    return [X, -(y * cp - Z * sp)];
  };
}

/** Fit a set of projected points into a box, keeping proportions. */
export function fit(points: [number, number][], box: { x: number; y: number; w: number; h: number }) {
  let x0 = Infinity;
  let y0 = Infinity;
  let x1 = -Infinity;
  let y1 = -Infinity;
  for (const [x, y] of points) {
    x0 = Math.min(x0, x);
    y0 = Math.min(y0, y);
    x1 = Math.max(x1, x);
    y1 = Math.max(y1, y);
  }
  const s = Math.min(box.w / (x1 - x0 || 1), box.h / (y1 - y0 || 1));
  const ox = box.x + (box.w - (x1 - x0) * s) / 2 - x0 * s;
  const oy = box.y + (box.h - (y1 - y0) * s) / 2 - y0 * s;
  return { s, map: ([x, y]: [number, number]): [number, number] => [ox + x * s, oy + y * s] };
}

export const pts = (ps: [number, number][]) => ps.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(" L");
