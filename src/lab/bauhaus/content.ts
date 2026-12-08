// teilbar is a made-up furniture maker: the parts, finishes, rooms and prices are invented for
// this design exploration, and nothing is for sale. The site says so in its footer.

export const BRAND = "teilbar";
export const MODULE_CM = 36;
export const COLS = 6;
export const ROWS = 4;

export type FinishId = "birch" | "vermilion" | "ultramarine" | "cadmium" | "black";
export const finishes: { id: FinishId; name: string; color: string; ink: string }[] = [
  { id: "birch", name: "birch, oiled", color: "#E2D3B4", ink: "#161514" },
  { id: "vermilion", name: "vermilion", color: "#D0331F", ink: "#EDE7D9" },
  { id: "ultramarine", name: "ultramarine", color: "#1E3C8C", ink: "#EDE7D9" },
  { id: "cadmium", name: "cadmium yellow", color: "#F0B419", ink: "#161514" },
  { id: "black", name: "black", color: "#161514", ink: "#EDE7D9" },
];
export const finishById = (id: FinishId) => finishes.find((f) => f.id === id)!;

export type PartId = "cube" | "double" | "tall" | "drawer" | "door" | "bench";
export interface Part {
  id: PartId;
  name: string;
  /** size in grid modules */
  w: number;
  h: number;
  /** what the front looks like */
  face: "open" | "drawer" | "door" | "bench";
  price: number;
  line: string;
  finish: FinishId;
}

export const parts: Part[] = [
  { id: "cube", name: "cube", w: 1, h: 1, face: "open", price: 89, line: "The unit everything else is measured in.", finish: "birch" },
  { id: "double", name: "double", w: 2, h: 1, face: "open", price: 149, line: "Two cubes long, for books lying down.", finish: "vermilion" },
  { id: "tall", name: "tall", w: 1, h: 2, face: "open", price: 139, line: "Two cubes high, for records standing up.", finish: "ultramarine" },
  { id: "drawer", name: "drawer", w: 1, h: 1, face: "drawer", price: 119, line: "A cube that closes, on a wooden runner.", finish: "cadmium" },
  { id: "door", name: "door", w: 1, h: 1, face: "door", price: 129, line: "A cube with a front that hinges down.", finish: "black" },
  { id: "bench", name: "bench", w: 3, h: 1, face: "bench", price: 199, line: "Three cubes long. Sit on it, or build on it.", finish: "birch" },
];
export const partById = (id: PartId) => parts.find((p) => p.id === id)!;

export type Placed = { part: PartId; x: number; y: number; finish: FinishId };

/** Where each grid cell is taken, and by which placement. */
export function occupancy(placed: Placed[]) {
  const grid: number[][] = Array.from({ length: ROWS }, () => Array(COLS).fill(-1));
  placed.forEach((pl, i) => {
    const p = partById(pl.part);
    for (let dy = 0; dy < p.h; dy++) for (let dx = 0; dx < p.w; dx++) grid[pl.y + dy][pl.x + dx] = i;
  });
  return grid;
}

/** Can this part sit here: inside the wall, on free cells, and resting on the floor or on parts? */
export function fits(placed: Placed[], part: PartId, x: number, y: number) {
  const p = partById(part);
  if (x < 0 || y < 0 || x + p.w > COLS || y + p.h > ROWS) return false;
  const g = occupancy(placed);
  for (let dy = 0; dy < p.h; dy++) for (let dx = 0; dx < p.w; dx++) if (g[y + dy][x + dx] >= 0) return false;
  if (y + p.h === ROWS) return true;
  for (let dx = 0; dx < p.w; dx++) if (g[y + p.h][x + dx] >= 0) return true;
  return false;
}

/** The lowest free place, left to right: where a part goes when you just press it. */
export function firstFit(placed: Placed[], part: PartId) {
  const p = partById(part);
  for (let y = ROWS - p.h; y >= 0; y--) for (let x = 0; x <= COLS - p.w; x++) if (fits(placed, part, x, y)) return { x, y };
  return null;
}

/** Nothing may rest on a part you take away. */
export function canRemove(placed: Placed[], i: number) {
  const pl = placed[i];
  const p = partById(pl.part);
  if (pl.y === 0) return true;
  const g = occupancy(placed);
  for (let dx = 0; dx < p.w; dx++) if (g[pl.y - 1][pl.x + dx] >= 0) return false;
  return true;
}

export function measure(placed: Placed[]) {
  if (!placed.length) return null;
  let minX = COLS;
  let maxX = 0;
  let minY = ROWS;
  for (const pl of placed) {
    const p = partById(pl.part);
    minX = Math.min(minX, pl.x);
    maxX = Math.max(maxX, pl.x + p.w);
    minY = Math.min(minY, pl.y);
  }
  return {
    width: (maxX - minX) * MODULE_CM,
    height: (ROWS - minY) * MODULE_CM,
    price: placed.reduce((a, pl) => a + partById(pl.part).price, 0),
    count: placed.length,
  };
}

export const euro = (n: number) => `€${n}`;

/** Three finished shelves, for the rooms they were made for. */
export const rooms: { id: string; name: string; line: string; placed: Placed[] }[] = [
  {
    id: "reading",
    name: "the reading wall",
    line: "Books lying down, records standing up, one drawer for the receipts.",
    placed: [
      { part: "double", x: 0, y: 3, finish: "birch" },
      { part: "tall", x: 2, y: 2, finish: "ultramarine" },
      { part: "cube", x: 3, y: 3, finish: "birch" },
      { part: "drawer", x: 4, y: 3, finish: "cadmium" },
      { part: "double", x: 0, y: 2, finish: "vermilion" },
      { part: "cube", x: 3, y: 2, finish: "birch" },
      { part: "cube", x: 0, y: 1, finish: "birch" },
      { part: "tall", x: 3, y: 0, finish: "black" },
    ],
  },
  {
    id: "kitchen",
    name: "the kitchen line",
    line: "Low and long, under a window: jars on top, pans behind doors.",
    placed: [
      { part: "door", x: 0, y: 3, finish: "black" },
      { part: "drawer", x: 1, y: 3, finish: "cadmium" },
      { part: "drawer", x: 2, y: 3, finish: "cadmium" },
      { part: "door", x: 3, y: 3, finish: "black" },
      { part: "double", x: 4, y: 3, finish: "birch" },
      { part: "cube", x: 0, y: 2, finish: "vermilion" },
      { part: "cube", x: 5, y: 2, finish: "vermilion" },
    ],
  },
  {
    id: "hall",
    name: "the hall bench",
    line: "Sit down to take your shoes off; the shoes go underneath.",
    placed: [
      { part: "cube", x: 1, y: 3, finish: "birch" },
      { part: "cube", x: 2, y: 3, finish: "birch" },
      { part: "cube", x: 3, y: 3, finish: "birch" },
      { part: "bench", x: 1, y: 2, finish: "vermilion" },
      { part: "tall", x: 4, y: 2, finish: "ultramarine" },
    ],
  },
];
