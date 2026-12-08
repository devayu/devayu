// Tous Côtés is a made-up café and jazz bar: the menu, the bands, the room and the prices are
// invented for this design exploration. Nothing can be booked. The site says so in its footer.

const C = { o: "#C9A15F", s: "#B8894A", u: "#5C4128", g: "#8E8577", b: "#6E7F8C", k: "#2A2622", w: "#F3EEE2" };

/** A plane: [x%, y%, w%, h%, colour, hatched]. Every plane has four views, one per side of the table. */
export type Plane = [number, number, number, number, string, 0 | 1];

export interface Thing {
  id: string;
  name: string;
  left: number;
  views: [string, string, string, string];
  planes: [Plane, Plane, Plane, Plane][];
  menu: string;
}

export const SIDES = ["from the door", "from the counter", "from the stage", "from the window"] as const;

export const things: Thing[] = [
  {
    id: "cup",
    name: "the cup",
    left: 10,
    menu: "coffee",
    views: ["rim as an ellipse, body from the front", "rim from above: a full circle", "the handle edge-on", "saucer flat, cup in profile"],
    planes: [
      [[10, 30, 80, 60, C.w, 0], [0, 20, 100, 40, C.w, 0], [30, 30, 60, 60, C.w, 1], [10, 40, 80, 50, C.w, 0]],
      [[10, 22, 80, 16, C.u, 0], [10, 0, 80, 80, C.u, 0], [20, 24, 70, 12, C.u, 0], [10, 30, 80, 14, C.u, 0]],
      [[85, 38, 22, 30, C.g, 1], [86, 30, 16, 20, C.g, 1], [60, 40, 8, 34, C.g, 1], [80, 46, 30, 20, C.g, 1]],
      [[-10, 86, 120, 12, C.s, 1], [-6, 80, 112, 30, C.s, 0], [0, 88, 100, 8, C.s, 1], [-20, 84, 140, 16, C.s, 0]],
    ],
  },
  {
    id: "glass",
    name: "the glass",
    left: 32,
    menu: "wine",
    views: ["front: a tall plane", "from above: two circles", "in profile, the stem a line", "the wine as one red plane"],
    planes: [
      [[20, 0, 60, 70, "rgba(110,127,140,.5)", 0], [0, 10, 100, 60, "rgba(110,127,140,.5)", 0], [30, 0, 40, 70, "rgba(110,127,140,.5)", 1], [20, 6, 60, 64, "rgba(110,127,140,.5)", 0]],
      [[25, 36, 50, 30, "#8A2A22", 0], [20, 25, 60, 40, "#8A2A22", 0], [35, 34, 30, 34, "#8A2A22", 1], [0, 40, 100, 20, "#C8372D", 0]],
      [[46, 70, 8, 22, C.k, 0], [45, 70, 10, 20, C.k, 0], [49, 68, 2, 26, C.k, 0], [44, 72, 12, 20, C.k, 0]],
      [[20, 92, 60, 6, C.k, 0], [10, 86, 80, 14, C.k, 0], [30, 93, 40, 4, C.k, 0], [15, 90, 70, 8, C.k, 0]],
    ],
  },
  {
    id: "bottle",
    name: "the bottle",
    left: 54,
    menu: "late",
    views: ["front, the label facing you", "from above: the neck a ring", "the label edge-on", "the shoulder in profile"],
    planes: [
      [[25, 30, 50, 70, "#3E5A3E", 0], [10, 40, 80, 58, "#3E5A3E", 0], [30, 30, 40, 70, "#3E5A3E", 1], [25, 34, 50, 66, "#3E5A3E", 0]],
      [[38, 0, 24, 32, "#2F402F", 0], [30, 0, 40, 40, "#2F402F", 0], [44, 0, 12, 32, "#2F402F", 1], [34, 4, 30, 30, "#2F402F", 0]],
      [[30, 52, 40, 26, C.w, 0], [20, 60, 60, 16, C.w, 0], [58, 52, 10, 26, C.w, 1], [28, 50, 46, 30, C.w, 0]],
      [[18, 26, 30, 20, C.o, 1], [10, 34, 24, 20, C.o, 1], [22, 28, 20, 24, C.o, 1], [60, 24, 30, 22, C.o, 1]],
    ],
  },
  {
    id: "trumpet",
    name: "the trumpet",
    left: 74,
    menu: "music",
    views: ["the bell from the front: a disc", "from above: the tube a line", "in profile: the bell a cone", "the valves seen flat"],
    planes: [
      [[20, 10, 70, 50, C.o, 0], [40, 30, 40, 30, C.o, 0], [40, 20, 40, 40, C.o, 1], [30, 20, 50, 40, C.o, 0]],
      [[0, 40, 90, 8, C.s, 0], [0, 44, 100, 6, C.s, 0], [0, 36, 60, 10, C.s, 0], [10, 40, 80, 10, C.s, 0]],
      [[30, 52, 10, 24, C.u, 0], [40, 52, 10, 24, C.u, 0], [34, 50, 8, 30, C.u, 1], [30, 48, 12, 30, C.u, 0]],
      [[46, 52, 10, 24, C.u, 1], [56, 52, 10, 24, C.u, 1], [46, 50, 8, 30, C.u, 0], [50, 48, 12, 30, C.u, 1]],
    ],
  },
];

export type Material = "newsprint" | "faux-bois" | "oilcloth" | "wallpaper";
export const menu: { id: string; title: string; material: Material; items: [string, string, string][] }[] = [
  {
    id: "coffee",
    title: "café",
    material: "newsprint",
    items: [
      ["noir", "a short black coffee, standing at the counter", "1,20"],
      ["crème", "with hot milk, sitting down", "2,40"],
      ["chocolat", "thick enough to stand a spoon in", "3,00"],
    ],
  },
  {
    id: "wine",
    title: "vin",
    material: "faux-bois",
    items: [
      ["rouge du patron", "the owner's red, by the glass", "3,50"],
      ["blanc sec", "cold, from the cellar under the stage", "3,50"],
      ["absinthe", "with the spoon and the sugar, slowly", "5,00"],
    ],
  },
  {
    id: "food",
    title: "à manger",
    material: "oilcloth",
    items: [
      ["croque-monsieur", "toasted, with too much cheese", "6,00"],
      ["œufs mayonnaise", "two eggs, one sauce", "4,50"],
      ["tarte du jour", "whatever the oven agreed to", "4,00"],
    ],
  },
  {
    id: "late",
    title: "après minuit",
    material: "wallpaper",
    items: [
      ["soupe à l'oignon", "for the musicians, and anyone still here", "5,50"],
      ["café calva", "a coffee and an apple brandy, side by side", "6,00"],
    ],
  },
];

/** This week's music: one fold a night, each with its own Delaunay pair. */
export const week: { night: string; act: string; style: string; time: string; a: string; b: string }[] = [
  { night: "lundi", act: "closed", style: "the piano is tuned, nobody plays it", time: "", a: "#8E8577", b: "#5C4128" },
  { night: "mardi", act: "Trio Facette", style: "piano, bass, brushes on a snare", time: "21.00", a: "#E07B39", b: "#6B4C9A" },
  { night: "mercredi", act: "Odile & the Fourth Side", style: "a singer and three saxophones", time: "21.30", a: "#3E8E6B", b: "#C8372D" },
  { night: "jeudi", act: "open stage", style: "bring an instrument, get a coffee", time: "20.00", a: "#E5B42A", b: "#2F4FA2" },
  { night: "vendredi", act: "Le Quartet Simultané", style: "two pianos, played at once", time: "22.00", a: "#7FB3D5", b: "#E07B39" },
  { night: "samedi", act: "Bal Musette, sideways", style: "accordion, banjo and a trumpet that wanders", time: "22.30", a: "#C8372D", b: "#3E8E6B" },
  { night: "dimanche", act: "the slow set", style: "one guitar, very late, very quiet", time: "23.00", a: "#6B4C9A", b: "#E5B42A" },
];

/** The room, from three sides. */
export const room: { id: string; title: string; side: string; text: string; planes: string[] }[] = [
  { id: "counter", title: "the counter", side: "seen from the door", text: "Zinc, eleven stools, a coffee machine older than the owner. Stand here for the cheapest coffee in the street.", planes: ["#B8894A", "#8E8577", "#EDE6D3"] },
  { id: "stage", title: "the stage", side: "seen from the counter", text: "A corner raised one step: room for a piano, a bass and whoever brought a trumpet.", planes: ["#2F4FA2", "#5C4128", "#E5B42A"] },
  { id: "window", title: "the window", side: "seen from the stage", text: "Two tables by the glass, the street outside, and the best seat to hear the band without being seen.", planes: ["#E07B39", "#6B4C9A", "#7FB3D5"] },
];

export const NIGHTS = week.filter((w) => w.time).map((w) => w.night);
export const TIMES = ["19.30", "20.30", "21.30", "22.30"];
