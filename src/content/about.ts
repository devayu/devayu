// /about copy. Owned by the about page. Every visible word on /about lives here;
// names, dates, numbers and skills come from src/data (work.ts, personal.ts).
// Voice: first person, Ayush talking to the visitor. Facts only: see
// .bunshin/harvest/facts.md.

export const aboutPage = {
  n: "02",
  title: "About",
  intro:
    "I'm a senior full stack engineer with 5+ years of work behind me. I like owning a piece of work the whole way, from figuring out the problem to seeing how it holds up once it's live. I care how things look and feel too, which is why I end up building design systems and designing the sites I make for clients. Right now I'm at Pilot, working remotely on a travel booking product. Before that I spent four years in healthcare software, starting at MphRx and staying on when agilon Health acquired it. I live and work in India.",

  experience: {
    heading: "Experience",
    note: "",
    columns: { no: "No.", from: "When", where: "Company", place: "Place", mark: "Impact" },
    since: "Since",
    time: { "full-time": "Full-time", "part-time": "Part-time" },
    also: "Also built",
    detail: "Everything I did here",
  },

  recognition: {
    heading: "Recognition and education",
    columns: { no: "No.", what: "What", where: "Where", when: "When" },
    awardFor: "For",
  },

  skills: {
    heading: "Skills",
    coreLabel: "What I reach for most",
    columns: { no: "No.", group: "Group", items: "Tools" },
    groupsLabel: "And the rest, by area",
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
