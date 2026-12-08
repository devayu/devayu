"use client";

import { audio } from "@/lab/audio/manager";
import { useAudio } from "@/lab/audio/use-audio";
import Link from "next/link";
import Disc from "./Disc";

// The way round, as cut planes along the top: each a stencil label with one hatched side (hover
// moves the light to the other side). The sound is a small Delaunay disc whose rings
// counter-rotate while the music plays.

const CAFE = [
  { href: "#menu", label: "menu" },
  { href: "#week", label: "this week" },
  { href: "#room", label: "the room" },
  { href: "#table", label: "a table" },
];

export default function Nav({ here = "cafe" }: { here?: "cafe" | "how" }) {
  const { enabled, playing } = useAudio();
  const on = enabled && playing === "cubism";
  return (
    <header className="tc-nav">
      <Link href="/" className="tc-plane tc-plane-back">
        <span aria-hidden>←</span> ayush&apos;s portfolio
      </Link>
      <Link href={here === "cafe" ? "#top" : "/lab/tous-cotes"} className="tc-nav-mark">
        tous côtés
      </Link>
      <nav aria-label="Tous Côtés" className="tc-nav-planes">
        {here === "cafe" ? (
          <>
            {CAFE.map((c) => (
              <a key={c.href} href={c.href} className="tc-plane">
                {c.label}
              </a>
            ))}
            <Link href="/lab/tous-cotes/how" className="tc-plane tc-plane-how">
              how it&apos;s made
            </Link>
          </>
        ) : (
          <Link href="/lab/tous-cotes" className="tc-plane tc-plane-how">
            the café →
          </Link>
        )}
      </nav>
      <button type="button" className="tc-sound" aria-pressed={enabled} data-on={on || undefined} onClick={() => audio.toggle()} aria-label={enabled ? "Music on: turn it off" : "Music off: turn it on"}>
        <Disc className="tc-sound-disc" />
        <span className="tc-sound-t">{enabled ? "music on" : "music off"}</span>
      </button>
    </header>
  );
}
