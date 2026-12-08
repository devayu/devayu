// Hat Night is a made-up weekly cabaret: the acts, the Fridays, the venue, the tickets, the press
// and the members' club are invented for this design exploration. Nothing is sold. The site says
// so in its footer.

export const NIGHT = {
  name: "Hat Night",
  when: "every friday · doors 20.00 · first act 20.30",
  where: "the old tram depot, shed 3",
  first: { h: 20, m: 30 },
  slot: 25,
};

export type Hat = "bowler" | "top" | "none" | "paper";
export interface Act {
  id: string;
  name: string;
  line: string;
  /** what kind of act, in plain words */
  kind: string;
  brings: string[];
  hat: Hat;
  /** the halftone the portrait is printed in */
  ink: "black" | "red" | "blue";
}

export const acts: Act[] = [
  { id: "brumm", name: "Ilse Brumm", line: "A sound poem for one voice and a typewriter.", kind: "sound poetry", brings: ["1 typewriter", "1 voice, loud", "carbon paper"], hat: "none", ink: "black" },
  { id: "kitchen", name: "The Kitchen Orchestra", line: "Pots, a kettle and a broken metronome.", kind: "noise music", brings: ["4 pots", "1 kettle", "a metronome, wrong"], hat: "paper", ink: "red" },
  { id: "klapp", name: "Otto Klapp", line: "Reads the phone book backwards, with feeling.", kind: "spoken word", brings: ["1 phone book", "a lectern", "tears"], hat: "bowler", ink: "black" },
  { id: "fil", name: "Marguerite Fil", line: "A dance for a paper costume and no music.", kind: "dance", brings: ["1 costume, cardboard", "silence"], hat: "paper", ink: "blue" },
  { id: "zinnober", name: "Trio Zinnober", line: "Three tubas, one note, twenty minutes.", kind: "brass", brings: ["3 tubas", "1 note"], hat: "top", ink: "red" },
  { id: "hutmacher", name: "Hans Hutmacher", line: "Pulls tonight's poems out of a hat, live.", kind: "your host", brings: ["1 top hat", "scissors", "yesterday's paper"], hat: "top", ink: "black" },
  { id: "rattles", name: "Lotte & the Rattles", line: "Noise for children's toys, played very seriously.", kind: "noise music", brings: ["6 rattles", "a drum", "a whistle"], hat: "none", ink: "blue" },
  { id: "choir", name: "The Silent Choir", line: "Sings nothing, very loudly, in four parts.", kind: "choir", brings: ["12 singers", "0 songs"], hat: "bowler", ink: "black" },
];

/** euro */
export const tickets = [
  { id: "low", kind: "pay what you can", note: "if €12 is out of reach, no questions asked", price: 6 },
  { id: "stand", kind: "standing", note: "near the tubas", price: 12 },
  { id: "chair", kind: "a chair", note: "bring your own cushion", price: 16 },
  { id: "front", kind: "the front row", note: "with an umbrella, for the kettle", price: 20 },
] as const;
export type TicketId = (typeof tickets)[number]["id"];

/** a booking fee of 10%, capped; members pay none */
export const fee = (n: number) => Math.min(Math.round(n * 0.1 * 100) / 100, 1.5);
export const eur = (n: number) => `€${Number.isInteger(n) ? n : n.toFixed(2)}`;

/* ——— the coming fridays ——— */

export type Status = "few" | "sold" | "on" | "soon";
export const fridays: { date: string; title: string; series?: string; bill: string[]; status: Status; note?: string }[] = [
  { date: "fri 11 dec", title: "this friday: drawn from the hat", bill: ["all eight regulars", "order drawn on the night"], status: "few" },
  { date: "fri 18 dec", title: "the silent christmas", series: "SPECIAL –", bill: ["the silent choir", "trio zinnober", "+ a tree, undecorated"], status: "sold", note: "returns waiting list" },
  { date: "fri 8 jan", title: "three voices at once", series: "SIMULTANEOUS –", bill: ["ilse brumm / otto klapp / marguerite fil", "all reading together"], status: "on" },
  { date: "fri 15 jan", title: "the kitchen sessions", bill: ["the kitchen orchestra", "+ lotte & the rattles"], status: "on" },
  { date: "fri 22 jan", title: "open hat", series: "OPEN NIGHT –", bill: ["bring a poem, put it in the hat", "we read whatever comes out"], status: "soon", note: "on sale friday 11 dec, 10.00" },
];

/** how a friday goes, for anyone who's never been */
export const EVENING = [
  { t: "20.00", h: "doors open", b: "The bar's open. Find a chair, or stand near the tubas." },
  { t: "20.30", h: "the hat", b: "Our host pulls the first act's name out of a top hat. Whoever comes out goes on. Nobody, not even the acts, knows the order before." },
  { t: "20.30–23.30", h: "eight short acts", b: "About twenty minutes each: sound poems, noise music, a dance, a reading. Between acts, the hat again." },
  { t: "until 24.00", h: "the bar", b: "The last act ends about 23.30. The bar stays open until midnight." },
];

export const MEMBERS = {
  price: 40,
  perks: ["no booking fees, ever", "one free friday every month", "first dibs on special nights", "your name, printed in the friday sheet"],
};

export const VISIT = [
  { h: "getting here", b: "The old tram depot, shed 3. Tram 4 to Depot, then follow the noise. Bus 12 stops outside. There's nowhere to park, sorry." },
  { h: "times", b: "Doors 20.00, first act 20.30, last act ends about 23.30. The bar stays open until midnight. Latecomers get in between acts." },
  { h: "age", b: "18+ on fridays. The first saturday of the month is a 4pm matinee, all ages, children free with an adult." },
  { h: "access", b: "Step-free from the street, an accessible toilet by the bar, and seats kept for anyone who needs one. Carers come free. The first friday of each month is relaxed: house lights low, not off, and it's fine to come and go." },
  { h: "the bar", b: "Opens at 19.00. Beer, wine, something hot, and a kettle that is sometimes part of the act." },
  { h: "refunds", b: "Can't make it? Tell us 48 hours before and we'll refund you, minus the booking fee. Or pass your ticket to a friend." },
];

export const PRESS = [
  { paper: "the evening stamp", quote: "the most useless night out in the city, and the best." },
  { paper: "tram line weekly", quote: "you'll leave humming a poem with no words in it." },
  { paper: "the depot review", quote: "three tubas, one note, and somehow a standing ovation." },
];

export const FAQ = [
  { q: "do the acts really change order?", a: "Yes. The running order is drawn from a hat. Your visit to this page draws one; on the night, Hans Hutmacher draws it again on stage." },
  { q: "is it loud?", a: "Sometimes very. Earplugs are free at the bar. The silent choir is the quietest loud thing you'll hear." },
  { q: "can I bring a poem?", a: "On open nights, yes: put it in the hat at the door. If it comes out, it gets read." },
  { q: "is there food?", a: "Crisps, pretzels and soup from the kettle, when the kettle isn't performing." },
  { q: "is Hat Night real?", a: "No. It's a design exploration by Ayush Maurya: a made-up cabaret with a made-up venue. Nothing here is for sale and nothing is ever charged." },
];
export const time = (i: number) => {
  const total = NIGHT.first.h * 60 + NIGHT.first.m + i * NIGHT.slot;
  return `${Math.floor(total / 60)}.${String(total % 60).padStart(2, "0")}`;
};
