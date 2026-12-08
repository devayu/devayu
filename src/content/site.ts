// Copy shared by every page: navigation, the closing contact card, the footer,
// the metadata. Facts (names, links, dates) come from src/data; this file holds
// only words. Voice: first person, Ayush talking to the visitor.

export const nav = [
  { n: "01", label: "Work", href: "/work" },
  { n: "02", label: "AI", href: "/ai" },
  { n: "03", label: "About", href: "/about" },
  { n: "04", label: "Fragments", href: "/%E2%88%85" },
  { n: "05", label: "Contact", href: "/contact" },
] as const;

export const contactCard = {
  heading: "Let's talk about what you're building.",
  body: "Hiring for a role, or building something of your own? A short call is the fastest way to find out if I'm the right fit.",
  book: "Book a call",
  copy: "Copy",
  copied: "Copied",
};

export const footer = {
  colophon: "Designed and built by me, with Next.js, GSAP and a WebGL water shader. Set in Host Grotesk.",
};

export const meta = {
  siteName: "Ayush Maurya",
  url: "https://devayu.vercel.app",
  title: "Ayush Maurya (devayu) · Senior full stack engineer",
  description:
    "Senior full stack engineer in India who also designs, 5+ years. Fraud prevention, permissions and a hotel booking engine at Pilot; four years of healthcare software at MphRx and agilon Health. React, Next.js, Node.js, Spring Boot.",
};
