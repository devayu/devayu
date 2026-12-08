"use client";

import { audio } from "@/lab/audio/manager";
import { useAudio } from "@/lab/audio/use-audio";
import Link from "next/link";

// The shop's navigation, printed as price tags. On the left, the way back to the portfolio
// (RoomGate floods it with the site's water). On the right, the jingle.

const TAGS = [
  { href: "#cartons", label: "Cartons", ink: "#FF5FA2" },
  { href: "#flavours", label: "Flavours", ink: "#2EB4E6" },
  { href: "#ads", label: "Ads", ink: "#A6D608" },
  { href: "#build", label: "Build a six", ink: "#FF6A13" },
];

export default function Nav({ here = "shop" }: { here?: "shop" | "how" }) {
  const { enabled, playing } = useAudio();
  const on = enabled && playing === "pop";

  return (
    <header className="pp-nav">
      <nav aria-label="Fizzerama!" className="pp-nav-strip">
        <Link href="/" className="pp-tag pp-tag-home" style={{ ["--t" as string]: "#FFD400" }}>
          <span className="pp-tag-ch" aria-hidden>
            ←
          </span>
          <span className="pp-tag-name">Ayush&apos;s portfolio</span>
        </Link>
        {here === "shop" ? (
          <>
            {TAGS.map((t) => (
              <a key={t.href} href={t.href} className="pp-tag" style={{ ["--t" as string]: t.ink }}>
                <span className="pp-tag-name">{t.label}</span>
              </a>
            ))}
            <Link href="/lab/fizzerama/how" className="pp-tag" style={{ ["--t" as string]: "#F4EEDC" }}>
              <span className="pp-tag-name">How it&apos;s made</span>
            </Link>
          </>
        ) : (
          <Link href="/lab/fizzerama" className="pp-tag" style={{ ["--t" as string]: "#FF5FA2" }}>
            <span className="pp-tag-name">The shop →</span>
          </Link>
        )}
      </nav>
      <button
        type="button"
        className="pp-jingle"
        aria-pressed={enabled}
        aria-label={enabled ? "Sound on: turn the jingle off" : "Sound off: turn the jingle on"}
        onClick={() => audio.toggle()}
        data-on={on || undefined}
      >
        <span className="pp-jingle-bars" aria-hidden>
          <i />
          <i />
          <i />
          <i />
        </span>
        <span className="pp-jingle-text">
          <span className="pp-jingle-state">{enabled ? "Jingle on" : "Jingle off"}</span>
          <span className="pp-jingle-desc">a doo-wop jingle, made live</span>
        </span>
      </button>
    </header>
  );
}
