// /contact copy. Owned by the contact page. Facts (names, links, dates) come
// from src/data/personal.ts and src/data/work.ts; this file holds only words.
// Voice: first person, Ayush talking to the visitor.

export const contactPage = {
  n: "04",
  title: "Contact",
  intro:
    "Tell me what you're working on, from an open engineering role to a product or ~~half-formed~~ site idea, and I'll tell you honestly how I'd approach it.",

  /** After the intro; the company comes from src/data/work.ts (the current job). */
  now: (company: string) => `Right now I'm working as a senior full stack engineer at ${company}.`,

  channels: {
    n: "01",
    heading: "Find me elsewhere",
    columns: { no: "No.", name: "Channel", what: "What's there", at: "Address" },
    whereLabel: "My local time",
  },

  /** Opens in a new tab: said to screen readers after each outside link. */
  newTab: "(opens in a new tab)",
};

// For Ayush (never shown on the page):
export const todo = [
  "Availability: if you are open to full-time roles or freelance work (and from when), say so and it can go in the two doors. Until then the page claims neither.",
  "Reply time: no promise is made. Add one only if you want to keep it.",
  "Call length: the cal.com event is 'quick-chat'; the page does not state a duration. Confirm one (the home page sketch said 20 min) if it should appear here.",
  "Email: the page shows personalInfo.email (ayushmaurya.work@gmail.com, from the résumé). Change it in src/data/personal.ts if ayushmaurya36@gmail.com should be public instead.",
  "What you take on for clients (services, kinds of projects): not stated anywhere, so the project door stays open-ended.",
];
