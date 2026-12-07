// /contact copy. Owned by the contact page. Facts (names, links, dates) come
// from src/data/personal.ts and src/data/work.ts; this file holds only words.
// Voice: first person, Ayush talking to the visitor.

export const contactPage = {
  n: "04",
  title: "Contact",
  intro: "Tell me what you're building and I'll tell you how I'd approach it. Pick the door that fits you.",

  hiring: {
    n: "01",
    heading: "Hiring?",
    body: "If you're filling a role, here's where I am now and where to read the rest.",
    nowLabel: "Now",
    /** Joined with the role and company from src/data/work.ts: "<role> at <company>, since <from>". */
    nowAt: "at",
    nowSince: "since",
    historyLabel: "History",
    historyLink: "My full work history is on LinkedIn",
    emailLabel: "Email",
  },

  project: {
    n: "02",
    heading: "Have a project?",
    body: "Bring the idea, the problem or the half-built thing. A short call is the quickest way for me to understand it.",
    callLabel: "Call",
    emailLabel: "Email",
    codeLabel: "Code",
    codeLink: "See how I write code on GitHub",
  },

  channels: {
    n: "03",
    heading: "Every channel",
    columns: { no: "No.", name: "Channel", what: "For", at: "Address" },
    /** Notes for the two channels socialLinks does not carry. The others use socialLinks' notes. */
    email: { name: "Email", note: "A role, a project, or a question" },
    call: { name: "Book a call", note: "A short video call, booked on cal.com" },
    whereLabel: "Where I am",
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
