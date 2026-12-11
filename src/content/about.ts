// /about copy. Owned by the about page. Every visible word on /about lives here;
// names, dates, numbers and skills come from src/data (work.ts, personal.ts).
// Voice: first person, Ayush talking to the visitor. Facts only: see
// .bunshin/harvest/facts.md.

export const aboutPage = {
  n: "03",
  title: "About",
  intro:
    "I'm Ayush, a senior full stack engineer based in India, with 5+ years of building software from the ground up and keeping it running in production. I like owning a problem the whole way through, from the first messy question to watching how it holds up once real people rely on it.\n\nI ~~really~~ care about how things look and feel too, which is why I often end up building design systems or designing the sites I ship for clients. Right now I work remotely at Pilot on a travel booking product; before that, I spent four years in healthcare software at MphRx and agilon Health.",

  experience: {
    heading: "Experience",
    note: "",
    columns: { no: "No.", from: "When", where: "Company", place: "Place", mark: "Impact" },
    since: "Since",
    time: { "full-time": "Full-time", "part-time": "Part-time" },
    also: "Also shipped here",
    detail: "Read the full breakdown",
  },

  recognition: {
    heading: "Recognition and education",
    columns: { no: "No.", what: "What", where: "Where", when: "When" },
    awardFor: "For",
  },

  skills: {
    heading: "Skills",
    coreLabel: "What I reach for most",
    columns: { no: "No.", group: "Area", items: "Tools" },
    groupsLabel: "The rest of my toolkit",
  },
};

/**
 * For Ayush: material this page would use but that only you can supply.
 * Nothing here is shown on the page until you write it.
 */
export const todo = [
  "A personal paragraph in your own words (how you work, what you care about, what you're looking for next). The intro above only restates résumé facts.",
  "A photo, if you want one on this page. None exists in the harvest and none will be generated.",
  "Where you are based now (the page says India; Gurugram was agilon Health's office).",
];
