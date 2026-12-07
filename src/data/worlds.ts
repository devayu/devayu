export type WorldSlug = "bauhaus" | "pop";

export interface World {
  slug: WorldSlug;
  name: string;
  years: string;
  /** What this world says about me, in a line. */
  tagline: string;
  href: string;
  /** What the generated theme sounds like, shown while it plays. */
  sound: string;
}

export const worlds: World[] = [
  {
    slug: "bauhaus",
    name: "Bauhaus",
    years: "1919–1933",
    tagline: "form follows function. so do i.",
    href: "/bauhaus",
    sound: "glass, wood and a grid",
  },
  {
    slug: "pop",
    name: "Pop Art",
    years: "1956–1970",
    tagline: "New! Improved! Now with TypeScript.",
    href: "/pop",
    sound: "a jingle on repeat",
  },
];

export const getWorld = (slug: WorldSlug) => worlds.find((w) => w.slug === slug)!;
