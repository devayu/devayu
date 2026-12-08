// The Slow Turn is a made-up building: its floors, parts, measurements, homes, prices and visits are
// invented for this design exploration. Nothing is built, sold or visited. The site says so in its
// footer. Every label comes as a pair: small words first (after Thing Explainer), building words
// second, and the words switch picks one.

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

/** a label in small words and in building words */
export type Two = { s: string; b: string };

export const PLACE = { street: "Northbank, on the river", city: "the old harbour quarter", ready: "summer 2028" };

export const STATS: { n: string; l: Two }[] = [
  { n: "45", l: { s: "floors, the top one 188 m up", b: "storeys · 188.4 m to the roof" } },
  { n: "45°", l: { s: "of turning, bottom to top", b: "total twist, ~1.07° per floor" } },
  { n: "108", l: { s: "homes, four on each floor", b: "residences, four per floor" } },
  { n: "12", l: { s: "floors of rooms for working", b: "office floors, 3–14" } },
  { n: "2028", l: { s: "ready to move into, summer", b: "practical completion, Q3" } },
];

export type HomeStatus = "available" | "few" | "one" | "sold";
export const HOMES: { id: string; name: Two; m2: number; floors: string; from: number; status: HomeStatus; note: string }[] = [
  { id: "one", name: { s: "a home with one sleeping room", b: "1-bed apartment" }, m2: 54, floors: "16–25", from: 395000, status: "available", note: "looks one way, over the river or the old town" },
  { id: "two", name: { s: "a home with two sleeping rooms", b: "2-bed apartment" }, m2: 82, floors: "16–33", from: 585000, status: "few", note: "on a corner: windows two ways" },
  { id: "three", name: { s: "a home with three sleeping rooms", b: "3-bed apartment" }, m2: 118, floors: "26–43", from: 890000, status: "available", note: "above the garden in the sky, longer views" },
  { id: "top", name: { s: "a whole top floor", b: "penthouse, full floor" }, m2: 160, floors: "40–43", from: 1650000, status: "one", note: "glass all the way round, the turn most of all" },
];

export const LIVING: { n: string; t: Two; d: string }[] = [
  { n: "floor 34", t: { s: "a garden in the sky", b: "sky garden" }, d: "1,296 m² of trees in big pots, for everyone who lives here." },
  { n: "6", t: { s: "lifting rooms", b: "lifts" }, d: "Four for homes, two for offices. The fastest gets you to floor 40 in under a minute." },
  { n: "300", t: { s: "places for bikes", b: "cycle spaces" }, d: "Down by the street, with a bike-fixing stand and a hose." },
  { n: "0–2", t: { s: "shops and a café at the bottom", b: "retail podium" }, d: "Three floors open to the street: bread, coffee, a chemist." },
  { n: "24 h", t: { s: "someone at the front desk", b: "concierge" }, d: "Takes in your boxes and knows where everything is." },
  { n: "A", t: { s: "keeps the heat in", b: "energy rating A" }, d: "Thick windows, a warm skin, and sun-power cells on the roof." },
];

export const AREA: { t: string; d: string }[] = [
  { t: "12 minutes", d: "to the old town on tram 4, which stops outside" },
  { t: "8 minutes", d: "on foot to the train station" },
  { t: "2 minutes", d: "to the river path, for walking and running" },
  { t: "45 minutes", d: "to the airport by train" },
];

export const PROGRESS = { at: 31, of: 45, line: "building is in full swing: floor 31 of 45 is going up" };

export const SALES = { place: "the show home, floor 20", hours: "thursday to sunday, 10.00–18.00, by appointment", phone: "020 4567 1045" };

export const FAQ: { q: Two; a: Two }[] = [
  {
    q: { s: "when can I move in?", b: "what is the completion date?" },
    a: { s: "In the summer of 2028. Floor 31 of 45 is going up now.", b: "Practical completion is expected in Q3 2028; the frame has reached level 31 of 45." },
  },
  {
    q: { s: "what else will I pay each month?", b: "what is the service charge?" },
    a: {
      s: "About €3.40 for every square metre of your home, for keeping the building clean, warm and working: the lifting rooms, the garden, the front desk.",
      b: "An estimated service charge of €3.40 per m² per month, covering lifts, sky garden, concierge and building insurance.",
    },
  },
  {
    q: { s: "can I change the inside of my home?", b: "are there buyer options?" },
    a: { s: "Yes, until the floor below yours is built: walls, floors and the kitchen.", b: "Yes: layout, floor finish and kitchen options are available until your level is framed." },
  },
  {
    q: { s: "can I rent a home instead?", b: "are there rental units?" },
    a: { s: "Floors 16 to 20 are for renting. Ask at the show home.", b: "Floors 16–20 are rental; enquire with the sales team." },
  },
  {
    q: { s: "is the Slow Turn real?", b: "is the Slow Turn real?" },
    a: {
      s: "No. It's a design exploration by Ayush Maurya: a made-up building with made-up homes. Nothing here is for sale.",
      b: "No. It's a design exploration by Ayush Maurya: a made-up building with made-up homes. Nothing here is for sale.",
    },
  },
];

export const eur = (n: number) => `€${n.toLocaleString("en-GB")}`;
export const ft2 = (m2: number) => Math.round(m2 * 10.764);
