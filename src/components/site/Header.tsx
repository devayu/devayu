"use client";

import { nav } from "@/content/site";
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
            <Clock className="site-sheet-clock" />
          </div>
        </div>
      </dialog>
      <HeaderTide />
    </header>
  );
}
