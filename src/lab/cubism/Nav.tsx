"use client";

import { audio } from "@/lab/audio/manager";
import { useAudio } from "@/lab/audio/use-audio";
import Link from "next/link";
import BackTrail from "../BackTrail";
import Disc from "./Disc";

// The header, as on any café's site: the way back (to where you came from, or home), the name, the menu, tonight's
// music, your visit, then the sound (a small Delaunay disc whose rings turn while the music plays)
// and the one button every café pins: book a table. The links are cut planes, hatched on one side.

const CAFE = [
  { href: "#menu", label: "menu" },
  { href: "#week", label: "music" },
  { href: "#visit", label: "visit" },
  { href: "#story", label: "our story" },
];

export default function Nav({ here = "cafe" }: { here?: "cafe" | "how" }) {
  const { enabled, playing } = useAudio();
  const on = enabled && playing === "cubism";
  return (
    <header className="tc-nav">
      <BackTrail className="tc-trail" backClass="tc-plane tc-plane-back" homeClass="tc-plane tc-plane-back" longClass="tc-nav-long" />
      <Link href="/lab/side-by-side" className="tc-nav-mark">
        side by side
      </Link>
      <nav aria-label="Side by Side" className={here === "cafe" ? "tc-nav-planes tc-nav-many" : "tc-nav-planes"}>
        {here === "cafe" ? (
          <>
            {CAFE.map((c) => (
              <a key={c.href} href={c.href} className="tc-plane">
                {c.label}
              </a>
            ))}
            <Link href="/lab/side-by-side/how" className="tc-plane tc-plane-how">
              how it&apos;s made
            </Link>
          </>
        ) : (
          <Link href="/lab/side-by-side" className="tc-plane tc-plane-how">
            the café →
          </Link>
        )}
      </nav>
      <div className="tc-nav-end">
        <button type="button" className="tc-sound" aria-pressed={enabled} data-on={on || undefined} onClick={() => audio.toggle()} aria-label={enabled ? "Music on: turn it off" : "Music off: turn it on"}>
          <Disc className="tc-sound-disc" />
          <span className="tc-sound-t">{enabled ? "music on" : "music off"}</span>
        </button>
        <Link href={here === "cafe" ? "#table" : "/lab/side-by-side#table"} className="tc-book-btn">
          book<span className="tc-book-long"> a table</span>
        </Link>
      </div>
    </header>
  );
}
