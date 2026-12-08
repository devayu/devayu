"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

// Back and forward land where you were. The browser's own scroll restoration runs the moment
// history changes, before the app has drawn the page you're going back to, so it can land on the
// wrong page's height (home → /about#pilot → back opened home part-way down). Instead: remember
// each page's scroll as you go, and on back/forward put it back once the page is drawn, trying a
// few times while late content (images, water, fonts) settles, unless you scroll first.

const KEY = "devayu-scroll";

function load(): Record<string, number> {
  try {
    return JSON.parse(sessionStorage.getItem(KEY) || "{}") ?? {};
  } catch {
    return {};
  }
}

export default function ScrollKeeper() {
  const pathname = usePathname();
  const popped = useRef(false);
  const saved = useRef<Record<string, number>>({});

  useEffect(() => {
    saved.current = load();
    try {
      history.scrollRestoration = "manual";
    } catch {
      /* older browsers: they keep their own */
    }
    let t = 0;
    const onScroll = () => {
      // location is already the new page by the time a navigation scrolls, so this never files
      // one page's scroll under another
      saved.current[location.pathname] = Math.round(window.scrollY);
      clearTimeout(t);
      t = window.setTimeout(() => {
        try {
          sessionStorage.setItem(KEY, JSON.stringify(saved.current));
        } catch {
          /* private mode: back still works within this page's memory */
        }
      }, 150);
    };
    const onPop = () => (popped.current = true);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("popstate", onPop);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("popstate", onPop);
      clearTimeout(t);
    };
  }, []);

  useEffect(() => {
    if (!popped.current) return;
    popped.current = false;
    const y = saved.current[pathname] ?? 0;
    let gaveUp = false;
    const stop = () => (gaveUp = true);
    const opts = { passive: true, once: true } as const;
    window.addEventListener("wheel", stop, opts);
    window.addEventListener("touchstart", stop, opts);
    window.addEventListener("keydown", stop, opts);
    const put = () => {
      if (!gaveUp && Math.abs(window.scrollY - y) > 2) window.scrollTo({ top: y, behavior: "instant" });
    };
    const raf = requestAnimationFrame(() => requestAnimationFrame(put));
    const timers = [120, 350, 800, 1500].map((ms) => window.setTimeout(put, ms));
    const end = window.setTimeout(stop, 1600);
    return () => {
      cancelAnimationFrame(raf);
      timers.forEach(clearTimeout);
      clearTimeout(end);
      window.removeEventListener("wheel", stop);
      window.removeEventListener("touchstart", stop);
      window.removeEventListener("keydown", stop);
    };
  }, [pathname]);

  return null;
}
