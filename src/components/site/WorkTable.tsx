"use client";

import Highlight from "@/components/Highlight";
import { home } from "@/content/home";
import { projectHref, statusLabel } from "@/data/projects";
import type { Project } from "@/types";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useGlass } from "../glass/glass";
import { useWaterSurface } from "../water/Water";

// Projects as numbered rows, each with its own screenshot floating on the water.
// At rest: number, name, what it is, and the screenshot. On hover (one light at a time):
// the row tints, the others go quiet, the name lifts to show its one-line description,
// the screenshot grows, and a glass "View project" bubble follows the pointer.
// Everything moves by transform or opacity; nothing changes the layout.

export function Thumb({ p, lit }: { p: Project; lit: boolean }) {
  const slot = useRef<HTMLDivElement>(null);
  // Thumbnails render at ~300px wide: cap WebGL upload to 720px (2x retina crisp, ~4x less VRAM).
  const handle = useWaterSurface(slot, p.images ? "image" : "sea", p.images?.desktop, undefined, 720);

  // the screenshot surfaces once, when the row first comes into view
  useEffect(() => {
    const el = slot.current;
    if (!el || !p.images) return;
    const h = handle.current;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      h.reveal(0);
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        h.reveal(0.6);
      },
      { rootMargin: "0px 0px -10% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [handle, p.images]);

  return (
    <div ref={slot} className="work-thumb" data-water-surface data-lit={lit || undefined} aria-hidden>
      {p.images ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={p.images.desktop} alt="" width={1440} height={900} loading="lazy" decoding="async" />
      ) : (
        <span className="work-thumb-empty">{statusLabel(p.status)}</span>
      )}
    </div>
  );
}

// The glass bubble that follows the pointer over a lit row (fine pointers only).
export function Bubble({
  show,
  armed = show,
  table,
  label = home.viewProject,
}: {
  show: boolean;
  armed?: boolean;
  table: React.RefObject<HTMLDivElement | null>;
  label?: string;
}) {
  const el = useRef<HTMLSpanElement>(null);
  // Only attach the liquid-glass backdrop filter once the user actually interacts with a row.
  useGlass(el, {
    enabled: armed,
    radius: 999,
    bleed: 10,
    optics: { refraction: 22, bezel: 0.7, curvature: 3, chroma: 0.12, blur: 0.5, specular: 0.6, specularWidth: 1.5 },
  });

  useEffect(() => {
    const host = table.current;
    const b = el.current;
    if (!host || !b || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let x = 0;
    let y = 0;
    let tx = 0;
    let ty = 0;
    let raf = 0;
    let rect: DOMRect | null = null;
    const invalidate = () => {
      rect = null;
    };
    const tick = () => {
      x += (tx - x) * (calm ? 1 : 0.2);
      y += (ty - y) * (calm ? 1 : 0.2);
      b.style.translate = `${x}px ${y}px`;
      raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.3 ? requestAnimationFrame(tick) : 0;
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      if ((e.target as Element).closest?.(".work-thumb")) b.dataset.overThumb = "";
      else delete b.dataset.overThumb;
      rect ??= host.getBoundingClientRect();
      tx = e.clientX - rect.left;
      ty = e.clientY - rect.top;
      if (!b.dataset.placed) {
        x = tx;
        y = ty;
        b.dataset.placed = "";
      }
      if (!raf) raf = requestAnimationFrame(tick);
    };
    host.addEventListener("pointerenter", invalidate, { passive: true });
    host.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("scroll", invalidate, { passive: true });
    window.addEventListener("resize", invalidate);
    return () => {
      host.removeEventListener("pointerenter", invalidate);
      host.removeEventListener("pointermove", move);
      window.removeEventListener("scroll", invalidate);
      window.removeEventListener("resize", invalidate);
      cancelAnimationFrame(raf);
    };
  }, [table]);

  return (
    <span ref={el} className="work-bubble" data-on={show || undefined} aria-hidden>
      <svg viewBox="0 0 24 24" className="work-bubble-arrow">
        <path d="M6 18 18 6M8 6h10v10" fill="none" stroke="currentColor" strokeWidth="1.6" />
      </svg>
      <span className="work-bubble-label">{label}</span>
    </span>
  );
}

// The description waits under the row's bottom line and slides up from behind it. Lit, the name
// and the description sit centred in the row as one block, however many lines it runs to.
function settle(row: HTMLElement) {
  const name = row.querySelector<HTMLElement>(".work-text");
  const desc = row.querySelector<HTMLElement>(".work-desc-text");
  if (!name || !desc) return;
  const gap = 10;
  const top = (row.offsetHeight - name.offsetHeight - gap - desc.offsetHeight) / 2;
  row.style.setProperty("--name-lift", `${top - name.offsetTop}px`);
  row.style.setProperty("--desc-rise", `${top + name.offsetHeight + gap - row.offsetHeight + 1}px`);
}

function Row({ p, n, lit, setLit }: { p: Project; n: number; lit: string | null; setLit: (id: string | null) => void }) {
  return (
    <li>
      <Link
        href={projectHref(p)}
        className="work-row"
        data-lit={lit === p.id || undefined}
        onPointerEnter={(e) => {
          if (e.pointerType !== "mouse") return;
          settle(e.currentTarget);
          setLit(p.id);
        }}
        onFocus={(e) => {
          settle(e.currentTarget);
          setLit(p.id);
        }}
        onBlur={() => setLit(null)}
      >
        <span className="work-no">{String(n).padStart(2, "0")}</span>
        <span className="work-tick" aria-hidden />
        <span className="work-text">
          <span className="work-name">{p.title}</span>
        </span>
        <span className="work-desc">
          <span className="work-desc-text">
            <Highlight text={p.description} />
          </span>
        </span>
        <span className="work-meta">
          <span className="work-kind">{p.status === "in-progress" ? `${p.kind}, in progress` : p.kind}</span>
          <span className="work-stack">
            {p.year}, {p.techStack.slice(0, 3).join(", ")}
          </span>
        </span>
        <Thumb p={p} lit={lit === p.id} />
      </Link>
    </li>
  );
}

// A category's projects as numbered rows, each with its screenshot floating on the water.
export default function WorkTable({ projects, start = 1 }: { projects: Project[]; start?: number }) {
  const [lit, setLit] = useState<string | null>(null);
  const [armed, setArmed] = useState(false);
  const table = useRef<HTMLDivElement>(null);
  const light = (id: string | null) => {
    if (id && !armed) setArmed(true);
    setLit(id);
  };

  return (
    <div ref={table} className="work-table" data-lit={lit ?? undefined} onPointerLeave={() => light(null)}>
      <ol className="work-rows">
        {projects.map((p, i) => (
          <Row key={p.id} p={p} n={start + i} lit={lit} setLit={light} />
        ))}
      </ol>
      <Bubble show={lit !== null} armed={armed} table={table} />
    </div>
  );
}
