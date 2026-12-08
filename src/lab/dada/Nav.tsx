"use client";

import { audio } from "@/lab/audio/manager";
import { useAudio } from "@/lab/audio/use-audio";
import Link from "next/link";

// The navigation is a strip of tram tickets, each a little off straight; the sound is a luggage
// tag ("sound poem: on / off").

const SHOP = [
  { href: "#order", label: "running order" },
  { href: "#acts", label: "the acts" },
  { href: "#tickets", label: "tickets" },
  { href: "#telegram", label: "telegram" },
];

export default function Nav({ here = "night" }: { here?: "night" | "how" }) {
  const { enabled } = useAudio();
  return (
    <header className="hn-nav">
      <Link href="/" className="hn-ticket hn-ticket-home">
        <span aria-hidden>←</span> ayush&apos;s portfolio
      </Link>
      <Link href={here === "night" ? "#top" : "/lab/hutnacht"} className="hn-nav-mark">
        Hutnacht
      </Link>
      <nav aria-label="Hutnacht" className="hn-nav-strip">
        {here === "night" ? (
          <>
            {SHOP.map((s, i) => (
              <a key={s.href} href={s.href} className="hn-ticket" style={{ ["--r" as string]: `${[-2, 1.5, -1, 2][i]}deg` }}>
                {s.label}
              </a>
            ))}
            <Link href="/lab/hutnacht/how" className="hn-ticket hn-ticket-how" style={{ ["--r" as string]: "-1.5deg" }}>
              how it&apos;s made
            </Link>
          </>
        ) : (
          <Link href="/lab/hutnacht" className="hn-ticket hn-ticket-how">
            the night →
          </Link>
        )}
      </nav>
      <button type="button" className="hn-tag" aria-pressed={enabled} onClick={() => audio.toggle()}>
        <span className="hn-tag-hole" aria-hidden />
        <span>sound poem: {enabled ? "on" : "off"}</span>
      </button>
    </header>
  );
}
