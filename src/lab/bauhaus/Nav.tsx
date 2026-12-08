"use client";

import { audio } from "@/lab/audio/manager";
import { useAudio } from "@/lab/audio/use-audio";
import Link from "next/link";
import BackTrail from "../BackTrail";
import { useCart } from "./cart";

// The header, as on any furniture shop: the way back (to where you came from, or home), the brand, the catalogue
// by family (each family marked in its own colour), samples and showrooms, the sound and the cart.
// The sound button is a Light Prop disc that turns while the theme plays.

const SHOP = [
  { href: "#catalogue", label: "catalogue" },
  { href: "#chair", label: "build a chair" },
  { href: "#room", label: "one room" },
  { href: "#samples", label: "samples" },
  { href: "#showrooms", label: "showrooms" },
];

function Prop() {
  const holes = Array.from({ length: 8 }, (_, i) => {
    const a = (i / 8) * Math.PI * 2;
    return [32 + Math.cos(a) * 19, 32 + Math.sin(a) * 19, i % 2 ? 2.6 : 3.6] as const;
  });
  return (
    <svg viewBox="0 0 64 64" className="pl-prop" aria-hidden focusable="false">
      <circle cx="32" cy="32" r="29" fill="#D9D6CF" stroke="#161514" strokeWidth="2.5" />
      {holes.map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={r} fill="#161514" />
      ))}
      <rect x="30.5" y="6" width="3" height="20" fill="#161514" />
      <rect x="36" y="36" width="12" height="12" fill="#cf3a24" />
      <circle cx="32" cy="32" r="5" fill="#EDE7D9" stroke="#161514" strokeWidth="2.5" />
    </svg>
  );
}

export default function Nav({ here = "shop" }: { here?: "shop" | "how" }) {
  const { enabled, playing } = useAudio();
  const on = enabled && playing === "bauhaus";
  const cart = useCart();
  return (
    <header className="pl-nav">
      <BackTrail className="pl-trail" backClass="pl-nav-back" homeClass="pl-nav-back" longClass="pl-nav-long" />
      <Link href="/lab/plainly" className="pl-nav-mark" aria-label="plainly shop">
        plainly
      </Link>
      <nav aria-label="plainly" className="pl-nav-links">
        {here === "shop" ? (
          <>
            {SHOP.map((s) => (
              <a key={s.href} href={s.href}>
                {s.label}
              </a>
            ))}
            <Link href="/lab/plainly/how">how it&apos;s made</Link>
          </>
        ) : (
          <Link href="/lab/plainly">visit the shop →</Link>
        )}
      </nav>
      <div className="pl-nav-end">
        <button
          type="button"
          className="pl-sound"
          aria-pressed={enabled}
          aria-label={enabled ? "Sound on: turn it off" : "Sound off: turn it on"}
          data-on={on || undefined}
          onClick={() => audio.toggle()}
        >
          <Prop />
        </button>
        {here === "how" && (
          <Link href="/lab/plainly" className="pl-btn pl-btn-act pl-nav-shop">
            shop
          </Link>
        )}
        {cart && (
          <button type="button" className="pl-btn pl-btn-act pl-cart" onClick={() => cart.setOpen(true)} aria-haspopup="dialog" aria-label={`Cart, ${cart.count} items`}>
            <span aria-hidden>cart</span>
            <span className="pl-cart-n" aria-hidden>
              {cart.count}
            </span>
          </button>
        )}
      </div>
    </header>
  );
}
