// The Slow Turn is a made-up building: its floors, parts, measurements and visits are invented for
// this design exploration. Nothing is built and no one can visit. The site says so in its footer.

import type { Part } from "./tower";

export const NAME = "the Slow Turn";

/** Every part, named in small words, with what it's made of. */
export const parts: { id: Part; no: string; name: string; label: string; plain: string; made: string; count: string }[] = [
  { id: "legs", label: "deep legs into the ground", no: "01", name: "piles", plain: "deep legs into the ground", made: "concrete with steel inside", count: "64, each 30 m deep" },
  { id: "base", label: "wide bottom part with the shops", no: "02", name: "podium", plain: "the wide bottom part with the shops", made: "concrete and glass", count: "1, three floors" },
  { id: "core", label: "hard middle part with the lifts", no: "03", name: "core", plain: "the hard middle part with the lifts and stairs", made: "thick concrete walls", count: "1, all the way up" },
  { id: "floors", label: "floors, each turned a little", no: "04", name: "floor plates", plain: "flat floors, each turned a little more than the one below", made: "concrete on steel", count: "one per floor" },
  { id: "posts", label: "posts that hold up every floor", no: "05", name: "columns", plain: "posts that hold up every floor", made: "steel", count: "4 that lean as they climb" },
  { id: "top", label: "thin pointy top", no: "06", name: "spire", plain: "the thin pointy top", made: "steel", count: "1, 30 m" },
];

export type Use = "shops" | "offices" | "machines" | "homes" | "garden" | "roof";
/** What's on each floor, bottom to top (floor 0 is the street). */
export const zones: { from: number; to: number; use: Use; plain: string }[] = [
  { from: 0, to: 2, use: "shops", plain: "shops and a café, open to the street" },
  { from: 3, to: 14, use: "offices", plain: "rooms for working, one big open room per floor" },
  { from: 15, to: 15, use: "machines", plain: "the machine floor: air, water and power for everything above" },
  { from: 16, to: 33, use: "homes", plain: "homes, four on each floor, one on each side" },
  { from: 34, to: 34, use: "garden", plain: "a garden in the sky, with trees in big pots" },
  { from: 35, to: 43, use: "homes", plain: "homes, higher up, with longer views" },
  { from: 44, to: 44, use: "roof", plain: "the roof: machines, a window-cleaning crane and a place to look out" },
];

export const FLOORS = 42; // above the three shop floors
export const TWIST = 45;

export const VISIT_DAYS = ["saturday", "sunday"];
