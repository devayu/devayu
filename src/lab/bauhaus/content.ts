// plainly is a made-up company: a workshop that draws everyday things (a chair, a stool, lamps,
// tables, a teapot) and has them made by machine so they cost what everyday things should. The
// products, prices, reviews, papers and showrooms are invented for this design exploration, and
// nothing is for sale. The site says so in its footer.

export const BRAND = "plainly";

/** Colour has a job here: red means you can do something; each family has its own colour. */
export const INK = {
  paper: "#efeae0",
  sheet: "#f8f5ee",
  buff: "#e2dacb",
  ink: "#161514",
  soft: "#55524d",
  red: "#cf3a24",
  yellow: "#f0b419",
  blue: "#22418f",
  steel: "#a7a59f",
} as const;

export type FamilyId = "seating" | "lighting" | "tables" | "tableware";
export const families: { id: FamilyId; name: string; color: string; on: string }[] = [
  { id: "seating", name: "seating", color: INK.blue, on: INK.sheet },
  { id: "lighting", name: "lighting", color: INK.yellow, on: INK.ink },
  { id: "tables", name: "tables", color: INK.ink, on: INK.sheet },
  { id: "tableware", name: "tableware", color: INK.ink, on: INK.sheet },
];
export const familyById = (id: FamilyId) => families.find((f) => f.id === id)!;

export type ProductId = "chair" | "stool" | "night-lamp" | "glass-lamp" | "tables" | "teapot";

export interface Product {
  id: ProductId;
  sheet: string;
  name: string;
  family: FamilyId;
  line: string;
  /** W × H × D in cm */
  size: [number, number, number];
  advantages: string[];
  finishes: { name: string; color: string }[];
  /** euro */
  price: number;
  ships: string;
  badge?: string;
}

export const products: Product[] = [
  {
    id: "chair",
    sheet: "01",
    name: "the tube chair",
    family: "seating",
    line: "One steel tube, bent five times. No back legs, so it gives a little as you sit.",
    size: [46, 80, 58],
    advantages: ["frame bent from a single tube", "seat and back swap in five minutes", "10-year guarantee on the frame"],
    finishes: [
      { name: "chrome", color: INK.steel },
      { name: "black steel", color: INK.ink },
    ],
    price: 249,
    ships: "ships in 2–3 weeks",
    badge: "best seller",
  },
  {
    id: "stool",
    sheet: "02",
    name: "the stack stool",
    family: "seating",
    line: "A round seat on three bent legs. Stacks five high in a corner.",
    size: [38, 45, 38],
    advantages: ["stacks five high", "beech seat, oiled", "light enough to carry with one hand"],
    finishes: [
      { name: "beech", color: "#d9c39a" },
      { name: "black", color: INK.ink },
    ],
    price: 89,
    ships: "ships in 1 week",
  },
  {
    id: "night-lamp",
    sheet: "03",
    name: "the night lamp",
    family: "lighting",
    line: "A shade that tilts on a hinge, so the light lands on the page, not in your eyes.",
    size: [16, 24, 22],
    advantages: ["shade tilts 60°", "switch on the base, where your hand falls", "takes any standard bulb"],
    finishes: [
      { name: "yellow", color: INK.yellow },
      { name: "black", color: INK.ink },
      { name: "white", color: INK.sheet },
    ],
    price: 79,
    ships: "ships in 1 week",
    badge: "new",
  },
  {
    id: "glass-lamp",
    sheet: "04",
    name: "the glass lamp",
    family: "lighting",
    line: "A clear stem and a milk-glass dome. Soft light all round the room.",
    size: [20, 36, 20],
    advantages: ["milk glass spreads the light evenly", "steel base, felt underneath", "made by machine, so it costs a third of a handmade one"],
    finishes: [
      { name: "steel", color: INK.steel },
      { name: "brass", color: "#c9a64a" },
    ],
    price: 169,
    ships: "ships in 2–3 weeks",
  },
  {
    id: "tables",
    sheet: "05",
    name: "the four tables",
    family: "tables",
    line: "Four tables, each slipping under the next. Pull out as many as you need.",
    size: [60, 62, 40],
    advantages: ["four tables in the space of one", "oak frames, lacquered tops", "each top a different grey"],
    finishes: [
      { name: "greys", color: "#8f8c86" },
      { name: "oak", color: "#c7a77a" },
    ],
    price: 329,
    ships: "ships in 3–4 weeks",
  },
  {
    id: "teapot",
    sheet: "06",
    name: "the teapot",
    family: "tableware",
    line: "A half sphere, a disc and a cross. Pours without dripping, holds four cups.",
    size: [22, 14, 12],
    advantages: ["holds four cups (0.8 l)", "spout cut so it doesn't drip", "lid stays on when you pour"],
    finishes: [
      { name: "steel", color: INK.steel },
      { name: "brass", color: "#c9a64a" },
    ],
    price: 69,
    ships: "ships in 1 week",
  },
];
export const productById = (id: ProductId) => products.find((p) => p.id === id)!;

export const sizeText = ([w, h, d]: [number, number, number]) => `w ${w} × h ${h} × d ${d} cm`;
export const euro = (n: number) => `€${n}`;

/* ——— the chair you build ——— */

export const FRAMES = [
  { id: "chrome", name: "chrome", color: INK.steel, add: 0 },
  { id: "black", name: "black steel", color: INK.ink, add: 0 },
] as const;
export const SEATS = [
  { id: "cane", name: "cane", color: "#d9c39a", add: 0 },
  { id: "leather", name: "black leather", color: "#2b2826", add: 60 },
  { id: "felt", name: "blue felt", color: INK.blue, add: 30 },
] as const;
export const ARMS = { add: 70 };

/* ——— one room, furnished ——— */

export const ROOM: { items: ProductId[]; price: number } = {
  items: ["chair", "night-lamp", "tables", "teapot"],
  price: 649,
};

/* ——— the rest of a real furniture site. All of it as made up as the company. ——— */

export const ANNOUNCEMENTS = [
  "free delivery on orders over €200",
  "10-year guarantee on every frame",
  "30 days to change your mind",
];

export const RATING = { score: "4.8", count: "1,204" };

export const REVIEWS = [
  { name: "lena k.", product: "chair" as ProductId, stars: 5, text: "I bought one for the desk and then three more for the kitchen. The cane seat is still perfect after a year." },
  { name: "tom b.", product: "night-lamp" as ProductId, stars: 5, text: "The tilting shade is the whole point. I read in bed and my partner sleeps." },
  { name: "amira s.", product: "tables" as ProductId, stars: 4, text: "Lovely things. Took four weeks to arrive, which they told me up front." },
];

export const PRESS = [
  { paper: "the plain review", quote: "furniture that explains itself." },
  { paper: "rooms monthly", quote: "the chair everyone will own in ten years." },
  { paper: "the home page", quote: "honest prices, and you can see why." },
];

export const SAMPLES = [
  { id: "cane", name: "cane", color: "#d9c39a" },
  { id: "leather", name: "black leather", color: "#2b2826" },
  { id: "felt", name: "blue felt", color: INK.blue },
  { id: "chrome", name: "chrome", color: INK.steel },
  { id: "oak", name: "oak", color: "#c7a77a" },
  { id: "glass", name: "milk glass", color: "#f4f1ea" },
];

export const SHOWROOMS = [
  { city: "weimar", street: "werkstattweg 12", hours: "tue–sat, 10–6" },
  { city: "dessau", street: "lichtstraße 3", hours: "wed–sun, 11–7" },
  { city: "berlin", street: "rohrgasse 40", hours: "mon–sat, 10–7" },
];

export const FAQ = [
  { q: "how long does delivery take?", a: "Each product page says: one to four weeks, because we make most things when you order them. Delivery is free over €200." },
  { q: "what if it doesn't suit the room?", a: "Send it back within 30 days and we'll collect it for free. We just ask that it's in one piece." },
  { q: "can I get spare parts?", a: "Yes, for every piece we've ever made: seats, shades, glass, screws. Frames are guaranteed for ten years." },
  { q: "why are the prices so low?", a: "We draw each thing once, carefully, and then have it made by machine in long runs. That's the whole trick." },
  { q: "is plainly a real company?", a: "No. It's a design exploration by Ayush Maurya: a made-up company with a made-up shop. Nothing here is for sale and nothing is ever charged." },
];
