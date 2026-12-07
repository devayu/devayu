"use client";

import { nav } from "@/content/site";
import { personalInfo } from "@/data/personal";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useGlass } from "../glass/glass";
import Clock from "./Clock";
import HeaderTide from "./HeaderTide";

// The desktop nav: a glass pill glides under the item you point at and settles back on the
// current page when you leave. It moves by translate, so the glass stays aligned.
function GlassNav({ current }: { current: (href: string) => boolean }) {
  const wrap = useRef<HTMLDivElement>(null);
  const pill = useRef<HTMLSpanElement>(null);
  const [at, setAt] = useState<{ x: number; w: number } | null>(null);
  useGlass(pill, { radius: 999, bleed: 6, optics: { refraction: 10, bezel: 0.8, curvature: 3, chroma: 0.05, blur: 0.5, specular: 0.7, specularWidth: 1.5 } });
  const path = usePathname();

  const measure = (a: Element | null) => {
    const w = wrap.current;
    if (!a || !w) return setAt(null);
    const r = a.getBoundingClientRect();
    const wr = w.getBoundingClientRect();
    setAt({ x: r.left - wr.left - 12, w: r.width + 24 });
  };

  useEffect(() => {
    const home = () => {
      const w = wrap.current;
      const a = w?.querySelector('a[aria-current="page"]') ?? null;
      if (!a || !w) return setAt(null);
      const r = a.getBoundingClientRect();
      const wr = w.getBoundingClientRect();
      setAt({ x: r.left - wr.left - 12, w: r.width + 24 });
    };
    const id = requestAnimationFrame(home);
    const w = wrap.current;
    window.addEventListener("resize", home);
    w?.addEventListener("pointerleave", home);
    w?.addEventListener("focusout", home);
    return () => {
      cancelAnimationFrame(id);
      window.removeEventListener("resize", home);
      w?.removeEventListener("pointerleave", home);
      w?.removeEventListener("focusout", home);
    };
  }, [path]);

  return (
    <div
      ref={wrap}
      className="nav-glass-wrap"
      onPointerOver={(e) => measure((e.target as HTMLElement).closest("a"))}
      onFocus={(e) => measure((e.target as HTMLElement).closest("a"))}
    >
      <span
        ref={pill}
        className="nav-pill"
        aria-hidden
        data-on={at ? "" : undefined}
        style={at ? ({ translate: `${at.x}px 0`, width: `${at.w}px` } as React.CSSProperties) : undefined}
      />
      <ol className="site-nav-list">
        {nav.map((item) => (
          <li key={item.href}>
            <Link href={item.href} aria-current={current(item.href) ? "page" : undefined}>
              <span className="site-nav-n">{item.n}</span>
              {item.label}
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}

function NavList({ current, onPick }: { current: (href: string) => boolean; onPick?: () => void }) {
  return (
    <ol className="site-nav-list">
      {nav.map((item) => (
        <li key={item.href}>
          <Link href={item.href} aria-current={current(item.href) ? "page" : undefined} onClick={onPick}>
            <span className="site-nav-n">{item.n}</span>
            {item.label}
          </Link>
        </li>
      ))}
    </ol>
  );
}

// The header line: name, local time, numbered navigation. On a phone the
// navigation moves into a sheet that drops from the header line.
export default function Header() {
  const path = usePathname();
  const sheet = useRef<HTMLDialogElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const bar = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);
  useGlass(bar, { radius: 0, bleed: 0, optics: { refraction: 18, bezel: 0.9, curvature: 2.5, chroma: 0.08, blur: 2, specular: 0.35 } });

  const current = (href: string) => {
    const p = decodeURIComponent(path ?? "/");
    const h = decodeURIComponent(href);
    return p === h || p.startsWith(`${h}/`);
  };

  const close = () => {
    const d = sheet.current;
    if (!d?.open) return;
    d.dataset.closing = "";
    const done = () => {
      delete d.dataset.closing;
      d.close();
      setOpen(false);
      toggle.current?.focus();
    };
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) done();
    else window.setTimeout(done, 240);
  };

  const show = () => {
    sheet.current?.showModal();
    setOpen(true);
  };

  // a navigation closes the sheet
  useEffect(() => {
    const d = sheet.current;
    if (d?.open) {
      d.close();
      setOpen(false);
    }
  }, [path]);

  return (
    <header ref={bar} className="site-head">
      <div className="site-head-line">
        <Link href="/" className="site-name" aria-current={path === "/" ? "page" : undefined}>
          {personalInfo.name}
          <span className="site-handle"> · {personalInfo.handle}</span>
        </Link>
        <Clock className="site-clock" />
        <nav aria-label="Main" className="site-nav">
          <GlassNav current={current} />
        </nav>
        <button
          ref={toggle}
          type="button"
          className="site-menu-btn"
          aria-haspopup="dialog"
          aria-expanded={open}
          onClick={show}
        >
          Menu
        </button>
      </div>
      <dialog
        ref={sheet}
        className="site-sheet"
        aria-label="Menu"
        onCancel={(e) => {
          e.preventDefault();
          close();
        }}
        onClick={(e) => e.target === e.currentTarget && close()}
      >
        <div className="site-sheet-inner">
          <div className="site-sheet-top">
            <span className="site-name">{personalInfo.name}</span>
            <button type="button" className="site-menu-btn site-menu-close" onClick={close} autoFocus>
              Close
            </button>
          </div>
          <nav aria-label="Main"><NavList current={current} onPick={close} /></nav>
          <Clock className="site-sheet-clock" />
        </div>
      </dialog>
      <HeaderTide />
    </header>
  );
}
