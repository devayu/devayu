"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

// Two quiet pieces of the room's machinery, mounted once in the layout:
// - the tide gauge on the right edge, filled by how far down the page you are
//   (read straight off the scroll, linear; hidden with reduced motion);
// - the rise observer: every [data-rise-scope] still below the fold is armed
//   (its .rise lines held under their hairline) and released once, on entering.
//   Content is at rest in the HTML; nothing is armed above the fold or without JS.
export default function Tide() {
  const fill = useRef<HTMLSpanElement>(null);
  const path = usePathname();

  useEffect(() => {
    const el = fill.current;
    if (!el) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      el.style.transform = `scaleY(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [path]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const scopes = Array.from(document.querySelectorAll<HTMLElement>("[data-rise-scope]")).filter(
      (s) => s.getBoundingClientRect().top > window.innerHeight * 0.92
    );
    if (!scopes.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          (e.target as HTMLElement).dataset.rise = "in";
          io.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -12% 0px" }
    );
    for (const s of scopes) {
      s.dataset.rise = "armed";
      io.observe(s);
    }
    return () => io.disconnect();
  }, [path]);

  return (
    <span className="tide-gauge" aria-hidden>
      <span ref={fill} className="tide-gauge-fill" />
    </span>
  );
}
