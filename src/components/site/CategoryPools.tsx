"use client";

import Highlight from "@/components/Highlight";
import { categories, getProjectById, inCategory } from "@/data/projects";
import Link from "next/link";
import { useState } from "react";

// The work's front door: three dry pools on the white ground, outlined by the tide line and
// sharing one width. Point at one and it swells while the others give way (attention is
// conserved, as in Flow), the sea pours in from below, and its screenshots fan up out of the
// water. The section stays white between the page's two water sections until you touch it.
// Phones have no pointer to point with: the pools stack, each half full.

// where each card rests and where it fans to, by how many cards the pool holds
const FAN: Record<number, { r0: number; r1: number; x1: number; y1: number }[]> = {
  1: [{ r0: 1, r1: 0, x1: 0, y1: -28 }],
  2: [
    { r0: -3, r1: -8, x1: -18, y1: -16 },
    { r0: 2, r1: 7, x1: 18, y1: -16 },
  ],
  3: [
    { r0: -3, r1: -9, x1: -22, y1: -14 },
    { r0: 2, r1: 0, x1: 0, y1: -30 },
    { r0: -1, r1: 9, x1: 22, y1: -14 },
  ],
  4: [
    { r0: -4, r1: -11, x1: -27, y1: -8 },
    { r0: 3, r1: -4, x1: -9, y1: -26 },
    { r0: -2, r1: 4, x1: 9, y1: -26 },
    { r0: 1, r1: 11, x1: 27, y1: -8 },
  ],
};

export default function CategoryPools() {
  const [lit, setLit] = useState<number | null>(null);
  const cols = categories.map((_, i) => (lit === null ? "1fr" : i === lit ? "1.7fr" : "0.65fr")).join(" ");

  return (
    <ol
      className="pools"
      style={{ gridTemplateColumns: cols }}
      data-lit={lit ?? undefined}
      onPointerLeave={() => setLit(null)}
    >
      {categories.map((c, i) => {
        const items = inCategory(c.id);
        // listed front to back, dealt back to front, so the first lies on top of the stack
        const deck = c.deck.map((id) => getProjectById(id)!).reverse();
        const fan = FAN[deck.length];
        return (
          <li key={c.id} className="pool" data-on={lit === i || undefined}>
            <Link
              href={`/work/${c.slug}`}
              className="pool-link"
              onPointerEnter={(e) => e.pointerType === "mouse" && setLit(i)}
              onFocus={() => setLit(i)}
              onBlur={() => setLit(null)}
            >
              <span className="pool-sea" aria-hidden>
                {/* the sea's surface: a gentle swell at a fixed length, so every pool shows the
                    same curve whatever its width; it drifts slowly */}
                <span className="pool-tide" />
              </span>
              <span className="pool-top">
                <span className="pool-n">
                  {String(i + 1).padStart(2, "0")} · {items.length} {items.length === 1 ? "project" : "projects"}
                </span>
                <span className="pool-name">{c.label}</span>
                <span className="pool-line">
                  <Highlight text={c.line} />
                </span>
              </span>
              <span className="pool-deck" aria-hidden>
                {deck.map((p, k) => {
                  const f = fan[k];
                  const shot = p.images;
                  return (
                    <span
                      key={p.id}
                      className="pool-card"
                      style={{
                        ["--r0" as string]: `${f.r0}deg`,
                        ["--r1" as string]: `${f.r1}deg`,
                        ["--x1" as string]: `${f.x1}%`,
                        ["--y1" as string]: `${f.y1}px`,
                      }}
                    >
                      {shot ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={shot.desktop} alt="" width={1440} height={900} loading="lazy" decoding="async" />
                      ) : (
                        <span className="pool-card-wip">{p.status === "in-progress" ? "In progress" : p.title}</span>
                      )}
                    </span>
                  );
                })}
              </span>
            </Link>
          </li>
        );
      })}
    </ol>
  );
}
