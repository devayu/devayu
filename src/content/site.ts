// Copy shared by every page: navigation, the closing contact card, the footer,
// the metadata. Facts (names, links, dates) come from src/data; this file holds
// only words. Voice: first person, Ayush talking to the visitor.

export const nav = [
  { n: "01", label: "Work", href: "/work" },
  { n: "02", label: "About", href: "/about" },
  { n: "03", label: "Fragments", href: "/%E2%88%85" },
  { n: "04", label: "Contact", href: "/contact" },
] as const;

export const contactCard = {
  heading: "Let's talk about what you're building.",
  body: "A role on your team or a project of your own: either way, a short call is the fastest way to see if I'm the right person for it.",
  book: "Book a call",
  copy: "Copy",
  copied: "Copied",
};

export const footer = {
  colophon: "Built with Next.js, GSAP and a hand-written WebGL fluid shader. Set in Host Grotesk.",
  updated: "Updated December 2026",
};

export const meta = {
  siteName: "Ayush Maurya",
  url: "https://devayu.vercel.app",
  title: "Ayush Maurya (devayu) · Senior full stack engineer",
  description:
    "Senior full stack engineer in India, 5+ years. Fraud prevention, authorization and a hotel booking engine at Pilot; four years of healthcare software at agilon Health. React, Next.js, Node.js, Spring Boot.",
};
