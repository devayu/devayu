// /about copy. Owned by the about page. Every visible word on /about lives here;
// names, dates, numbers and skills come from src/data (work.ts, personal.ts).
// Voice: first person, Ayush talking to the visitor. Facts only: see
// .bunshin/harvest/facts.md.

export const aboutPage = {
  n: "02",
  title: "About",
  intro:
    "I'm a senior full stack engineer with 5+ years behind me, and I like owning the whole run: discovery, architecture, the build, and how it holds up in production. Right now I'm at Pilot, working remotely on a travel booking product. Before that I spent four years at agilon Health, and I live and work in India.",

  experience: {
    heading: "Experience",
    note: "Open a row for the full record.",
    columns: { no: "No.", from: "From", where: "Where", place: "Place", mark: "Mark" },
    since: "Since",
    time: { "full-time": "Full-time", "part-time": "Part-time" },
  },

  recognition: {
    heading: "Recognition and education",
    columns: { no: "No.", what: "What", where: "Where", when: "When" },
    awardFor: "For",
  },

  skills: {
    heading: "Skills",
    coreLabel: "What carries most of my work",
    columns: { no: "No.", group: "Group", items: "Tools" },
    groupsLabel: "Everything on the résumé, by group",
  },
};

/**
 * For Ayush: material this page would use but that only you can supply.
 * Nothing here is shown on the page until you write it.
 */
export const todo = [
  "A personal paragraph in your own words (how you work, what you care about, what you're looking for next). The intro above only restates résumé facts.",
  "A photo, if you want one on this page. None exists in the harvest and none will be generated.",
  "The year of the CTO Recognition Award at agilon Health, so its row can carry a date.",
  "Where you are based now (the page says India; Gurugram was agilon Health's office).",
  "Whether A1 Associates was remote, so its row can print a place.",
];
