// Hutnacht is a made-up festival: the acts, the night, the venue and the tickets are invented for
// this design exploration. Nothing is sold. The site says so in its footer.

export const NIGHT = {
  name: "Hutnacht",
  when: "one night only · saturday the 6th · doors at eight",
  where: "the old tram depot, shed 3",
  first: { h: 20, m: 30 },
  slot: 25,
};

export type Hat = "bowler" | "top" | "none" | "paper";
export interface Act {
  id: string;
  name: string;
  line: string;
  brings: string[];
  hat: Hat;
  /** the halftone the portrait is printed in */
  ink: "black" | "red" | "blue";
}

export const acts: Act[] = [
  { id: "brumm", name: "Ilse Brumm", line: "A sound poem for one voice and a typewriter.", brings: ["1 typewriter", "1 voice, loud", "carbon paper"], hat: "none", ink: "black" },
  { id: "kitchen", name: "The Kitchen Orchestra", line: "Pots, a kettle and a broken metronome.", brings: ["4 pots", "1 kettle", "a metronome, wrong"], hat: "paper", ink: "red" },
  { id: "klapp", name: "Otto Klapp", line: "Reads the phone book backwards, with feeling.", brings: ["1 phone book", "a lectern", "tears"], hat: "bowler", ink: "black" },
  { id: "fil", name: "Marguerite Fil", line: "A dance for a paper costume and no music.", brings: ["1 costume, cardboard", "silence"], hat: "paper", ink: "blue" },
  { id: "zinnober", name: "Trio Zinnober", line: "Three tubas, one note, twenty minutes.", brings: ["3 tubas", "1 note"], hat: "top", ink: "red" },
  { id: "hutmacher", name: "Hans Hutmacher", line: "Pulls tonight's poems out of a hat, live.", brings: ["1 top hat", "scissors", "yesterday's paper"], hat: "top", ink: "black" },
  { id: "rattles", name: "Lotte & the Rattles", line: "Noise for children's toys, played very seriously.", brings: ["6 rattles", "a drum", "a whistle"], hat: "none", ink: "blue" },
  { id: "choir", name: "The Silent Choir", line: "Sings nothing, very loudly, in four parts.", brings: ["12 singers", "0 songs"], hat: "bowler", ink: "black" },
];

export const tickets = [
  { id: "stand", kind: "standing", note: "near the tubas", price: "2 Kr." },
  { id: "chair", kind: "a chair", note: "bring your own cushion", price: "4 Kr." },
  { id: "front", kind: "the front row", note: "with an umbrella, for the kettle", price: "6 Kr." },
] as const;

export const time = (i: number) => {
  const total = NIGHT.first.h * 60 + NIGHT.first.m + i * NIGHT.slot;
  return `${Math.floor(total / 60)}.${String(total % 60).padStart(2, "0")}`;
};
