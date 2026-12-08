"use client";

import { previous } from "@/lib/trail";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { rooms } from "./rooms";

// The two ways out of a room, in every room's header: back to the page you came from, and home
// (my portfolio's home page, a house icon). On phones both are icons only. Each room styles them in its own language (classes passed in). Without a
// known previous page (a visitor landed here straight from outside), back goes to my design
// explorations, where every room is listed.

const FALLBACK = "/work/design-explorations";

function nameOf(path: string): string {
  if (path === "/") return "my home page";
  if (path === FALLBACK) return "my design explorations";
  if (path.startsWith("/work")) return "my work";
  if (path === "/about") return "about me";
  if (path === "/contact") return "contact";
  for (const r of rooms) {
    if (path === r.href) return r.brand;
    if (path === `${r.href}/how`) return `how ${r.brand} is made`;
  }
  return "the page before";
}

export default function BackTrail({
  className,
  backClass,
  homeClass,
  longClass,
}: {
  /** the pair's wrapper */
  className: string;
  backClass: string;
  homeClass: string;
  /** hidden on phones: the words "back" and "home" (the arrow and the house stay) */
  longClass: string;
}) {
  const here = usePathname();
  const [to, setTo] = useState(FALLBACK);
  useEffect(() => {
    // read after mount: the trail lives in this tab's storage, not on the server
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setTo(previous(here) ?? FALLBACK);
  }, [here]);
  return (
    <span className={className}>
      <Link href={to} className={backClass} aria-label={`back to ${nameOf(to)}`} title={`back to ${nameOf(to)}`}>
        <span aria-hidden>←</span>
        <span className={longClass} aria-hidden>
          {" "}
          back
        </span>
      </Link>
      <Link href="/" className={homeClass} aria-label="home: my portfolio" title="home: my portfolio">
        <svg viewBox="0 0 16 16" width="1em" height="1em" style={{ flex: "none", verticalAlign: "-0.125em" }} aria-hidden focusable="false">
          <path d="M2 7.2 8 2.2l6 5M3.8 6v7.6h3v-4h2.4v4h3V6" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round" />
        </svg>
        <span className={longClass} aria-hidden>
          {" "}
          home
        </span>
      </Link>
    </span>
  );
}
