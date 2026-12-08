"use client";

import Link from "next/link";
import BackTrail from "../BackTrail";
import { WordsSwitch, useWords } from "./words";

// The header, as on any new building's sales site: the way back (to where you came from, or home), the name, the
// homes, the building, living there and visiting, then the words switch (small words or building
// words) and the one button such sites pin: ask about a home.

export default function Nav({ here = "set" }: { here?: "set" | "how" }) {
  const { w } = useWords();
  const LINKS = [
    { href: "#homes", label: w("homes", "residences") },
    { href: "#building", label: w("the building", "the building") },
    { href: "#living", label: w("living here", "amenities") },
    { href: "#area", label: w("around it", "location") },
  ];
  return (
    <header className="st-nav">
      <BackTrail className="st-trail" backClass="st-nav-back" homeClass="st-nav-back" longClass="st-nav-back-t" />
      <Link href="/lab/slow-turn" className="st-nav-mark">
        the Slow Turn
      </Link>
      <nav aria-label="the Slow Turn" className={here === "set" ? "st-nav-sheets st-nav-many" : "st-nav-sheets"}>
        {here === "set" ? (
          <>
            {LINKS.map((s) => (
              <a key={s.href} href={s.href}>
                {s.label}
              </a>
            ))}
            <Link href="/lab/slow-turn/how" className="st-nav-how">
              how it&apos;s made
            </Link>
          </>
        ) : (
          <Link href="/lab/slow-turn" className="st-nav-how">
            the building →
          </Link>
        )}
      </nav>
      <div className="st-nav-end">
        <WordsSwitch />
        <Link href={here === "set" ? "#visit" : "/lab/slow-turn#visit"} className="st-nav-cta">
          {w("ask about a home", "enquire")}
        </Link>
      </div>
    </header>
  );
}
