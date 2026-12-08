// The lab: design explorations that live inside the portfolio. Each room is a whole website for
// a made-up brand, built in the language of one art movement. Entering one, the portfolio turns
// into it (RoomGate); leaving, it melts back into the site's water.

export type RoomSlug = "pop" | "bauhaus" | "dada" | "cubism" | "blueprint";

export interface Room {
  slug: RoomSlug;
  href: string;
  /** The invented brand the room is a website for. */
  brand: string;
  movement: string;
  /** What the brand is, in a few words. */
  kind: string;
  /** One line for the portfolio's list: what the exploration tries. */
  note: string;
  year: string;
}

export const rooms: Room[] = [
  {
    slug: "pop",
    href: "/lab/fizzerama",
    brand: "Fizzerama!",
    movement: "Pop Art",
    kind: "A soda brand",
    note: "A soda brand's site printed like a silkscreen: 3D cartons you turn to read the back, a shelf of cans, a six-pack you build yourself.",
    year: "2026",
  },
  {
    slug: "bauhaus",
    href: "/lab/plainly",
    brand: "plainly",
    movement: "Bauhaus",
    kind: "A maker of everyday things",
    note: "A shop for a made-up maker of chairs, lamps, tables and a teapot, drawn in the workshop and made by machine, sold from loose catalogue sheets.",
    year: "2026",
  },
  {
    slug: "dada",
    href: "/lab/hat-night",
    brand: "Hat Night",
    movement: "Dada",
    kind: "A weekly cabaret",
    note: "A Friday cabaret of sound poems and noise, printed like a Dada soirée bill, its running order drawn from a hat.",
    year: "2026",
  },
  {
    slug: "cubism",
    href: "/lab/side-by-side",
    brand: "Side by Side",
    movement: "Cubism",
    kind: "A café and dance hall",
    note: "A Paris café painted the Cubist way: a still life you walk round, a papier-collé menu and dance nights in Delaunay colour.",
    year: "2026",
  },
  {
    slug: "blueprint",
    href: "/lab/slow-turn",
    brand: "the Slow Turn",
    movement: "Technical drawing",
    kind: "A tower",
    note: "A drawing set for a made-up twisting tower, every part named in small words and every length, width and height marked.",
    year: "2026",
  },
];

export const roomFor = (path: string) => rooms.find((r) => path === r.href || path.startsWith(`${r.href}/`));
export const isLab = (path: string) => path === "/lab" || path.startsWith("/lab/");
