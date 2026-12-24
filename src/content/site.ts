// Copy shared by every page: navigation, the closing contact card, the footer,
// the metadata. Facts (names, links, dates) come from src/data; this file holds
// only words. Voice: first person, Ayush talking to the visitor.

export const nav = [
  { n: "01", label: "Work", href: "/work" },
  { n: "02", label: "AI", href: "/ai" },
  { n: "03", label: "About", href: "/about" },
  // Fragments (/∅) is hidden until it moves off Notion; the page still resolves.
  { n: "04", label: "Contact", href: "/contact" },
] as const;

export const contactCard = {
  heading: "Let's talk about what you're building.",
  body: "Hiring for an engineering team, or building a product or website? Book a quick call or copy my email. A short conversation is the fastest way to see if we should work together.",
  book: "Book a call",
  copy: "Copy",
  copied: "Copied",
};

export const footer = {
  studio: "Creator of [Offspace](https://www.offspace.studio)",
  colophon: "Designed and built by me with Next.js and a custom WebGL2 water shader. Set in Host Grotesk and Caveat.",
  mobileNote: "The water and diagrams respond to a mouse too, if you want to play on a bigger screen.",
};

// phones, first landing: shown in the header's clock slot for a few seconds

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.ayushmaurya.in").replace(/\/+$/, "");

export const meta = {
  siteName: "Ayush Maurya",
  handle: "devayu",
  twitterHandle: "@idntkno_w",
  url: siteUrl,
  title: "Ayush Maurya (devayu) · Senior full stack engineer",
  description:
    "Ayush Maurya, senior full stack engineer in India (5+ years) who also designs. Travel booking systems at Pilot, four years of healthcare software at MphRx and agilon Health, plus client websites and web apps.",
};
