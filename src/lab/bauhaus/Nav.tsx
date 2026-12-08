"use client";

import { audio } from "@/lab/audio/manager";
import { useAudio } from "@/lab/audio/use-audio";
import Link from "next/link";

// The navigation: one heavy black bar down the left edge (along the bottom on a phone), with the
// wordmark set vertically, the sections, the way back to the portfolio and the sound, which is a
// Light Prop disc that turns while the theme plays.

const SHOP = [
  { href: "#kit", label: "the kit" },
  { href: "#build", label: "build" },
  { href: "#rooms", label: "rooms" },
  { href: "#sample", label: "sample" },
];

function Prop() {
  const holes = Array.from({ length: 8 }, (_, i) => {
    const a = (i / 8) * Math.PI * 2;
    return [32 + Math.cos(a) * 19, 32 + Math.sin(a) * 19, i % 2 ? 2.6 : 3.6] as const;
  });
  return (
    <svg viewBox="0 0 64 64" className="tb-prop" aria-hidden focusable="false">
      <circle cx="32" cy="32" r="29" fill="#D9D6CF" stroke="#161514" strokeWidth="2.5" />
      {holes.map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={r} fill="#161514" />
      ))}
      <rect x="30.5" y="6" width="3" height="20" fill="#161514" />
      <rect x="36" y="36" width="12" height="12" fill="#D0331F" />
      <circle cx="32" cy="32" r="5" fill="#EDE7D9" stroke="#161514" strokeWidth="2.5" />
    </svg>
  );
}

export default function Nav({ here = "shop" }: { here?: "shop" | "how" }) {
  const { enabled, playing } = useAudio();
  const on = enabled && playing === "bauhaus";
  return (
    <header className="tb-rail">
      <Link href="/" className="tb-rail-back">
        <span aria-hidden>←</span> <span className="tb-rail-back-t">ayush&apos;s portfolio</span>
      </Link>
      <Link href={here === "shop" ? "#top" : "/lab/teilbar"} className="tb-rail-mark">
        teilbar
      </Link>
      <nav aria-label="teilbar" className="tb-rail-nav">
        {here === "shop" ? (
          <>
            {SHOP.map((s) => (
              <a key={s.href} href={s.href}>
                {s.label}
              </a>
            ))}
            <Link href="/lab/teilbar/how">how it&apos;s made</Link>
          </>
        ) : (
          <Link href="/lab/teilbar">the shop →</Link>
        )}
      </nav>
      <button
        type="button"
        className="tb-sound"
        aria-pressed={enabled}
        aria-label={enabled ? "Sound on: turn it off" : "Sound off: turn it on"}
        data-on={on || undefined}
        onClick={() => audio.toggle()}
      >
        <Prop />
        <span className="tb-sound-t">{enabled ? "sound on" : "sound off"}</span>
      </button>
    </header>
  );
}
