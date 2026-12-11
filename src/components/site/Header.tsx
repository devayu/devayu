"use client";

import { footer, headerNote, nav } from "@/content/site";
import { personalInfo } from "@/data/personal";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Clock from "./Clock";
import HeaderTide from "./HeaderTide";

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
  // Phones, first landing on home: a short note holds the right of the header for a
  // few seconds, then flips over to the clock and Menu. Once a session; the header persists
  // across client navigation, so this only re-runs on a full reload.
  const [note, setNote] = useState(path === "/");
  // The bar is frosted (a cheap blur), not liquid glass: a full-width displacement filter is
  // recomputed on every scroll frame and lags on large, sharp screens. The pill keeps the glass.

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

  useEffect(() => {
    if (!note) return;
    const phone = window.matchMedia("(max-width: 760px)").matches;
    let seen = false;
    try {
      seen = sessionStorage.getItem("head-note") === "1";
    } catch {
      // storage blocked: show it anyway
    }
    if (!phone || seen || path !== "/") {
      const id = window.setTimeout(() => setNote(false), 0);
      return () => window.clearTimeout(id);
    }
    // hold the note until the opening water has landed, give it time to be read, then flip.
    // It only counts as seen once it has flipped (dev runs effects twice; a reload mid-way
    // shows it again).
    let hold = 0;
    const flip = () => {
      try {
        sessionStorage.setItem("head-note", "1");
      } catch {
        // storage blocked
      }
      setNote(false);
    };
    const start = () => {
      if (!hold) hold = window.setTimeout(flip, 3000);
    };
    if (document.documentElement.dataset.landed !== undefined) start();
    window.addEventListener("water:landed", start, { once: true });
    const fallback = window.setTimeout(start, 7000); // the loader never reported: don't hang
    return () => {
      window.removeEventListener("water:landed", start);
      window.clearTimeout(hold);
      window.clearTimeout(fallback);
    };
  }, [note, path]);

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
      <div className="site-head-line" data-note={note || undefined}>
        <Link href="/" className="site-name" aria-current={path === "/" ? "page" : undefined}>
          {personalInfo.name}
          <span className="site-handle"> · {personalInfo.handle}</span>
        </Link>
        <Clock className="site-clock" />
        <p className="site-head-note voice" aria-hidden={!note}>
          {headerNote}
        </p>
        <nav aria-label="Main" className="site-nav">
          <NavList current={current} />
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
          <div className="site-sheet-foot">
            <p className="site-sheet-note">{footer.mobileNote}</p>
            <Clock className="site-sheet-clock" />
          </div>
        </div>
      </dialog>
      <HeaderTide />
    </header>
  );
}
