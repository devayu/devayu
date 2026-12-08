// Fizzerama! is a made-up soda brand: the product, the flavours and every word on the packs are
// invented for this design exploration. Nothing is for sale. The site says so in its footer.

export const BRAND = "Fizzerama!";

export const INK = {
  paper: "#F4EEDC",
  key: "#111111",
  red: "#E2231A",
  yellow: "#FFD400",
  blue: "#0070C0",
  cyan: "#2EB4E6",
  pink: "#FF5FA2",
  turquoise: "#1FC3B5",
  orange: "#FF6A13",
  lime: "#A6D608",
  purple: "#7A3FD1",
} as const;

/* ——— The flavours: one can each ——— */

export type FlavourId = "cherry" | "lemon" | "grape" | "orange" | "lime" | "cream";

export interface Flavour {
  id: FlavourId;
  name: string;
  slogan: string;
  sticker?: string;
  /** can ground, flavour logotype, band and dots */
  combo: [string, string, string];
  tastes: string;
  ingredients: string[];
  kcal: number;
  sugar: number;
  /** price per can, in cents */
  price: number;
}

const BASE = ["Carbonated water", "Cane sugar", "Citric acid"];

export const flavours: Flavour[] = [
  {
    id: "cherry",
    name: "Cherry Wham",
    slogan: "Red, loud and very proud.",
    sticker: "New!",
    combo: [INK.red, INK.yellow, INK.pink],
    tastes: "Black cherry up front, a bang of sour at the back.",
    ingredients: [...BASE, "Cherry juice from concentrate", "Natural flavour", "Colour: black carrot"],
    kcal: 140,
    sugar: 34,
    price: 99,
  },
  {
    id: "lemon",
    name: "Lemon Zap",
    slogan: "Sharp as a pin. Twice as bright.",
    sticker: "Zing!",
    combo: [INK.yellow, INK.red, INK.cyan],
    tastes: "Whole-lemon peel, a little bitter, very awake.",
    ingredients: [...BASE, "Lemon juice", "Lemon peel oil"],
    kcal: 120,
    sugar: 29,
    price: 89,
  },
  {
    id: "grape",
    name: "Grape Bonanza",
    slogan: "Purple, by the gallon.",
    combo: [INK.purple, INK.lime, INK.pink],
    tastes: "Concord grape, jammy and loud, like a 1962 jukebox.",
    ingredients: [...BASE, "Grape juice from concentrate", "Natural flavour", "Colour: grape skin"],
    kcal: 150,
    sugar: 37,
    price: 99,
  },
  {
    id: "orange",
    name: "Orange Kaboom",
    slogan: "Bright as a fire engine.",
    sticker: "Improved!",
    combo: [INK.orange, INK.paper, INK.yellow],
    tastes: "Blood orange and mandarin, with the fizz turned up.",
    ingredients: [...BASE, "Orange juice from concentrate", "Mandarin oil", "Colour: paprika"],
    kcal: 130,
    sugar: 31,
    price: 89,
  },
  {
    id: "lime",
    name: "Lime Swizzle",
    slogan: "Cool, green and fizzing.",
    combo: [INK.lime, INK.red, INK.turquoise],
    tastes: "Key lime and a pinch of salt, cold as the fridge door.",
    ingredients: [...BASE, "Lime juice", "Sea salt"],
    kcal: 110,
    sugar: 27,
    price: 89,
  },
  {
    id: "cream",
    name: "Cream Soda Dream",
    slogan: "Vanilla, on a cloud.",
    sticker: "Smooth!",
    combo: [INK.pink, INK.paper, INK.cyan],
    tastes: "Vanilla and burnt sugar, soft as a soda-fountain stool.",
    ingredients: [...BASE, "Vanilla extract", "Burnt sugar"],
    kcal: 160,
    sugar: 39,
    price: 109,
  },
];

export const flavourById = (id: FlavourId) => flavours.find((f) => f.id === id)!;

/* ——— The cartons: the star of the shop ——— */

export interface Carton {
  id: string;
  name: string;
  /** printed across the top of the front face */
  strap: string;
  /** ground and band inks */
  inks: [string, string];
  blurb: string;
  /** the sticker on the pack's card in the shop */
  badge?: string;
  /** six cans, in the order they sit in the box */
  cans: FlavourId[];
}

export const cartons: Carton[] = [
  {
    id: "variety",
    name: "Variety Six",
    strap: "Every flavour in one box!",
    inks: [INK.yellow, INK.red],
    blurb: "One of everything, for people who can't choose. Nobody can choose.",
    badge: "Best seller",
    cans: ["cherry", "lemon", "grape", "orange", "lime", "cream"],
  },
  {
    id: "citrus",
    name: "Citrus Riot",
    strap: "Lemon! Orange! Lime!",
    inks: [INK.cyan, INK.orange],
    blurb: "Two of each of the sharp ones. Opens like a siren.",
    badge: "New",
    cans: ["lemon", "orange", "lime", "lemon", "orange", "lime"],
  },
  {
    id: "berry",
    name: "Berry Bonanza",
    strap: "Cherry and grape, by the half dozen",
    inks: [INK.pink, INK.purple],
    blurb: "The dark fruit, three and three, for drive-in nights.",
    cans: ["cherry", "grape", "cherry", "grape", "cherry", "grape"],
  },
  {
    id: "fountain",
    name: "Soda Fountain",
    strap: "Sweet shop classics",
    inks: [INK.lime, INK.blue],
    blurb: "Four cream sodas and two cherries: a float without the ice cream.",
    badge: "Limited run",
    cans: ["cream", "cherry", "cream", "cream", "cherry", "cream"],
  },
];

/** The back panel's facts, worked out from what's actually in the box. */
export function packFacts(cans: FlavourId[]) {
  const fl = cans.map(flavourById);
  const counts = new Map<FlavourId, number>();
  for (const c of cans) counts.set(c, (counts.get(c) ?? 0) + 1);
  // ingredients in descending order of how much of the pack they're in, as labels list them
  const weight = new Map<string, number>();
  for (const f of fl) f.ingredients.forEach((ing, i) => weight.set(ing, (weight.get(ing) ?? 0) + (f.ingredients.length - i)));
  const ingredients = [...weight.entries()].sort((a, b) => b[1] - a[1]).map(([k]) => k);
  const avg = (n: number[]) => (n.length ? Math.round(n.reduce((a, b) => a + b, 0) / n.length) : 0);
  return {
    contains: [...counts.entries()].map(([id, n]) => `${n} × ${flavourById(id).name}`),
    ingredients,
    kcal: avg(fl.map((f) => f.kcal)),
    sugar: avg(fl.map((f) => f.sugar)),
    price: fl.reduce((a, f) => a + f.price, 0),
  };
}

export const money = (cents: number) => `$${(cents / 100).toFixed(2)}`;

/* ——— The rest of a real soda site. All of it as made up as the soda. ——— */

export const ANNOUNCEMENTS = [
  "Free shipping on orders over $30*",
  "New! Citrus Riot: lemon, orange and lime in one loud box",
  "Join the Fizz Club: 10% off your first six",
];

/** the drink, in the numbers a can's label leads with, worked out from the flavours above */
export function canFacts() {
  const kcal = flavours.map((f) => f.kcal);
  return { kcalLow: Math.min(...kcal), kcalHigh: Math.max(...kcal) };
}

export const STOCKISTS = ["Dot's Corner Store", "Big Dan's Market", "Starlite Drive-In", "Mo's Deli", "Rocket Grocery"];

export const RATING = { score: "4.8", count: "2,316" };

export const REVIEWS = [
  { name: "Dana R.", flavour: "cherry" as FlavourId, stars: 5, text: "Tastes like the cherry sweets I'm not allowed any more. Bought two Variety Sixes and hid one." },
  { name: "Marcus T.", flavour: "lime" as FlavourId, stars: 5, text: "The pinch of salt in Lime Swizzle is the whole thing. Cold from the fridge, it's perfect." },
  { name: "Priya K.", flavour: "cream" as FlavourId, stars: 4, text: "Sweeter than I'd usually go, but Cream Soda Dream over ice cream is dessert sorted." },
];

export const PRESS = [
  { paper: "The Daily Fizz", quote: "The loudest can in the cooler, and the best." },
  { paper: "Snack Times Weekly", quote: "Six flavours, zero dull ones." },
  { paper: "Corner Shop Gazette", quote: "Flying off our shelves." },
];

export const STORES = [
  { name: "Dot's Corner Store", street: "14 Maple Avenue", miles: "0.4", has: "All six flavours" },
  { name: "Starlite Drive-In", street: "Route 9, by the big screen", miles: "1.8", has: "Variety Six, Berry Bonanza" },
  { name: "Rocket Grocery", street: "220 Orbit Road", miles: "3.1", has: "All six flavours, cold" },
];

export const FAQ = [
  { q: "Is there caffeine in Fizzerama!?", a: "No. Every flavour is caffeine-free, so a late-night Cherry Wham won't keep you up." },
  { q: "What's it sweetened with?", a: "Cane sugar. No corn syrup and no sweeteners. Each can lists its calories and sugar on the back." },
  { q: "Where do the colours come from?", a: "From fruit and veg: black carrot in Cherry Wham, grape skin in Grape Bonanza and paprika in Orange Kaboom. The rest are the colour of their juice." },
  { q: "Can I change or skip a subscription?", a: "Any time. Swap flavours, skip a delivery or cancel, with no fees." },
  { q: "Is Fizzerama! a real drink?", a: "No. It's a design exploration by Ayush Maurya: a made-up soda with a made-up shop. Nothing here is for sale and nothing is ever charged." },
];
