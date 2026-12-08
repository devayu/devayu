"use client";

import { audio } from "@/lab/audio/manager";
import { useAudio } from "@/lab/audio/use-audio";
import Link from "next/link";
import { useCart } from "./cart";

// The shop's header, printed as price tags: the way back to the portfolio first (RoomGate floods
// it with the site's water), then the brand, the shop's sections, the jingle and the cart, as on
// any drinks brand's site.

const TAGS = [
  { href: "#packs", label: "Shop", ink: "#FF5FA2" },
  { href: "#flavours", label: "Flavours", ink: "#2EB4E6" },
  { href: "#find", label: "Find us", ink: "#A6D608" },
];

export default function Nav({ here = "shop" }: { here?: "shop" | "how" }) {
  const { enabled, playing } = useAudio();
  const on = enabled && playing === "pop";
  const cart = useCart();

  return (
    <header className="pp-nav">
      <nav aria-label="Fizzerama!" className="pp-nav-strip">
        <Link href="/" className="pp-tag pp-tag-home" style={{ ["--t" as string]: "#FFD400" }}>
          <span className="pp-tag-ch" aria-hidden>
            ←
          </span>
          <span className="pp-tag-name">
            <span className="pp-tag-long">Ayush&apos;s </span>portfolio
          </span>
        </Link>
        <Link href="/lab/fizzerama" className="pp-nav-logo" aria-label="Fizzerama! shop">
          Fizzerama!
        </Link>
        {here === "shop" ? (
          <>
            {TAGS.map((t) => (
              <a key={t.href} href={t.href} className="pp-tag pp-tag-sec" style={{ ["--t" as string]: t.ink }}>
                <span className="pp-tag-name">{t.label}</span>
              </a>
            ))}
            <Link href="/lab/fizzerama/how" className="pp-tag pp-tag-sec" style={{ ["--t" as string]: "#F4EEDC" }}>
              <span className="pp-tag-name">How it&apos;s made</span>
            </Link>
          </>
        ) : (
          <Link href="/lab/fizzerama" className="pp-tag pp-tag-sec" style={{ ["--t" as string]: "#FF5FA2" }}>
            <span className="pp-tag-name">Visit the shop →</span>
          </Link>
        )}
      </nav>
      <div className="pp-nav-end">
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
        {here === "how" && (
          <Link href="/lab/fizzerama" className="pp-cart-btn pp-nav-shop">
            Shop
          </Link>
        )}
        {cart && (
          <button
            type="button"
            className="pp-cart-btn"
            onClick={() => cart.setOpen(true)}
            aria-label={`Cart, ${cart.count} ${cart.count === 1 ? "pack" : "packs"}`}
            aria-haspopup="dialog"
          >
            <span aria-hidden>Cart</span>
            <span className="pp-cart-count" aria-hidden data-full={cart.count > 0 || undefined}>
              {cart.count}
            </span>
          </button>
        )}
      </div>
    </header>
  );
}
