"use client";

import { home } from "@/content/home";
import { projectHref, statusLabel } from "@/data/projects";
import type { Project } from "@/types";
import gsap from "gsap";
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
  const handle = useWaterSurface(slot, p.images ? "image" : "sea", p.images?.desktop);
  const state = useRef({ progress: 0 });

  // the screenshot surfaces once, when the row first comes into view
  useEffect(() => {
    const el = slot.current;
    if (!el || !p.images) return;
    const h = handle.current;
    const s = state.current;
    let tween: gsap.core.Tween | null = null;
    const show = (now: boolean) => {
      tween = gsap.to(s, {
        progress: 1,
        duration: now ? 0 : 0.6,
        ease: "power3.out",
        onUpdate() {
          if (h.surface) h.surface.progress = s.progress;
          h.wake();
        },
      });
    };
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      show(true);
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        show(false);
      },
      { rootMargin: "0px 0px -10% 0px" }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      tween?.kill();
    };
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
export function Bubble({ show, table, label = home.viewProject }: { show: boolean; table: React.RefObject<HTMLDivElement | null>; label?: string }) {
  const el = useRef<HTMLSpanElement>(null);
  useGlass(el, { radius: 999, bleed: 10, optics: { refraction: 22, bezel: 0.7, curvature: 3, chroma: 0.12, blur: 0.5, specular: 0.6, specularWidth: 1.5 } });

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
      const r = host.getBoundingClientRect();
      tx = e.clientX - r.left;
      ty = e.clientY - r.top;
      if (!b.dataset.placed) {
        x = tx;
        y = ty;
        b.dataset.placed = "";
      }
      if (!raf) raf = requestAnimationFrame(tick);
    };
    host.addEventListener("pointermove", move);
    return () => {
      host.removeEventListener("pointermove", move);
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

function Row({ p, n, lit, setLit }: { p: Project; n: number; lit: string | null; setLit: (id: string | null) => void }) {
  return (
    <li>
      <Link
        href={projectHref(p)}
        className="work-row"
        data-lit={lit === p.id || undefined}
        onPointerEnter={(e) => e.pointerType === "mouse" && setLit(p.id)}
        onFocus={() => setLit(p.id)}
        onBlur={() => setLit(null)}
      >
        <span className="work-no">{String(n).padStart(2, "0")}</span>
        <span className="work-tick" aria-hidden />
        <span className="work-text">
          <span className="work-name">{p.title}</span>
          <span className="work-desc">{p.description}</span>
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
  const table = useRef<HTMLDivElement>(null);

  return (
    <div ref={table} className="work-table" data-lit={lit ?? undefined} onPointerLeave={() => setLit(null)}>
      <ol className="work-rows">
        {projects.map((p, i) => (
          <Row key={p.id} p={p} n={start + i} lit={lit} setLit={setLit} />
        ))}
      </ol>
      <Bubble show={lit !== null} table={table} />
    </div>
  );
}
