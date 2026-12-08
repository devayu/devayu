"use client";

import { audio } from "@/lab/audio/manager";
import { useAudio } from "@/lab/audio/use-audio";
import Link from "next/link";
import BackTrail from "../BackTrail";

// The header, as on any venue's site: the way back (to where you came from, or home), the name, the programme,
// tickets, your visit and the club, then the sound (a luggage tag: "sound poem: on / off") and a
// red tickets button. The links are tram tickets, each a little off straight.

const SHOP = [
  { href: "#programme", label: "what's on" },
  { href: "#order", label: "line-up" },
  { href: "#visit", label: "visit" },
  { href: "#members", label: "members" },
];

export default function Nav({ here = "night" }: { here?: "night" | "how" }) {
  const { enabled } = useAudio();
  return (
    <header className="hn-nav">
      <BackTrail className="hn-trail" backClass="hn-ticket hn-ticket-home" homeClass="hn-ticket hn-ticket-home" longClass="hn-nav-long" />
      <Link href="/lab/hat-night" className="hn-nav-mark" aria-label="Hat Night">
        Hat Night
      </Link>
      <nav aria-label="Hat Night" className={here === "night" ? "hn-nav-strip hn-nav-strip-many" : "hn-nav-strip"}>
        {here === "night" ? (
          <>
            {SHOP.map((s, i) => (
              <a key={s.href} href={s.href} className="hn-ticket" style={{ ["--r" as string]: `${[-2, 1.5, -1, 2][i]}deg` }}>
                {s.label}
              </a>
            ))}
            <Link href="/lab/hat-night/how" className="hn-ticket hn-ticket-how" style={{ ["--r" as string]: "-1.5deg" }}>
              how it&apos;s made
            </Link>
          </>
        ) : (
          <Link href="/lab/hat-night" className="hn-ticket hn-ticket-how">
            the cabaret →
          </Link>
        )}
      </nav>
      <div className="hn-nav-end">
        <button type="button" className="hn-tag" aria-pressed={enabled} onClick={() => audio.toggle()} aria-label={enabled ? "Sound poem on: turn it off" : "Sound poem off: turn it on"}>
          <span className="hn-tag-hole" aria-hidden />
          <span aria-hidden>
            <span className="hn-nav-long">sound poem: </span>
            {enabled ? "on" : "off"}
          </span>
        </button>
        <Link href={here === "night" ? "#tickets" : "/lab/hat-night#tickets"} className="hn-btn hn-btn-red hn-nav-buy">
          tickets
        </Link>
      </div>
    </header>
  );
}
