"use client";

import { isLab, roomFor, type RoomSlug } from "@/lab/rooms";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState, type ComponentType } from "react";
import "./gate.css";

// The doorway between the portfolio and its lab rooms. It lives above both, in the root layout.
//
// In: the site's own page pour (LiquidPour) swells the clicked link into water over the page and
// then hands over here ("lab:enter"). The room's cover takes the water and turns it into the room
// (Pop: the water breaks into halftone dots, then the inks are pulled), the room loads behind it,
// and the cover gets out of the way in the room's own manner. Without the pour (no WebGL), the
// cover runs over the page as it is.
// Out: any link from a room back into the site. The sea rises over the room, the site loads
// under it and opens under water, as a fresh visit does, and pours into the page.
// Each room's cover is its own chunk, fetched when a room link is first pointed at.
// Reduced motion: no gate at all, plain navigation.

type CoverModule = { default: ComponentType<{ phase: "cover" | "reveal" }>; timing: { cover: number; reveal: number } };

const covers: Record<RoomSlug, () => Promise<CoverModule>> = {
  pop: () => import("@/lab/pop/Cover"),
  bauhaus: () => import("@/lab/bauhaus/Cover"),
  dada: () => import("@/lab/dada/Cover"),
  cubism: () => import("@/lab/cubism/Cover"),
  blueprint: () => import("@/lab/blueprint/Cover"),
};

type State =
  | { kind: "in"; slug: RoomSlug; href: string; phase: "cover" | "reveal"; Cover: CoverModule["default"]; timing: CoverModule["timing"] }
  | { kind: "out"; href: string; phase: "rise" | "arrived" }
  | null;

const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Where a click is going, if it's a plain left click on a same-site link. */
function target(e: MouseEvent): URL | null {
  if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return null;
  const a = (e.target as Element | null)?.closest?.("a");
  if (!a || !a.href || a.target === "_blank" || a.hasAttribute("download")) return null;
  const url = new URL(a.href, window.location.href);
  if (url.origin !== window.location.origin) return null;
  return url;
}

export default function RoomGate() {
  const router = useRouter();
  const pathname = usePathname();
  const [state, setState] = useState<State>(null);
  const busy = useRef(false);

  useEffect(() => {
    const enter = async (href: string) => {
      const room = roomFor(new URL(href, window.location.href).pathname);
      if (!room || busy.current) return;
      busy.current = true;
      router.prefetch(href);
      let mod: CoverModule;
      try {
        mod = await covers[room.slug]();
      } catch {
        busy.current = false;
        router.push(href);
        return;
      }
      setState({ kind: "in", slug: room.slug, href, phase: "cover", Cover: mod.default, timing: mod.timing });
      window.setTimeout(() => router.push(href), mod.timing.cover);
    };

    const leave = (href: string) => {
      if (busy.current) return;
      busy.current = true;
      router.prefetch(href);
      setState({ kind: "out", href, phase: "rise" });
      window.setTimeout(() => router.push(href), 620);
    };

    const onEnter = (e: Event) => enter((e as CustomEvent<{ href: string }>).detail.href);

    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || reduced()) return;
      const url = target(e);
      if (!url) return;
      const here = window.location.pathname;
      const to = url.pathname;
      if (to === here) return;
      const href = url.pathname + url.search + url.hash;
      if (isLab(here) && !isLab(to)) {
        e.preventDefault();
        e.stopPropagation();
        leave(href);
      } else if (roomFor(to) && !roomFor(here)) {
        // the site's own pour takes it when it can (it hands over with "lab:enter")
        if (document.querySelector(".liquid-pour[data-live]")) return;
        // no pour (no WebGL): cover straight over the page
        e.preventDefault();
        e.stopPropagation();
        enter(href);
      }
    };

    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape" || e.defaultPrevented || !roomFor(window.location.pathname)) return;
      if (reduced()) router.push("/");
      else leave("/");
    };

    // fetch a room's cover while the pointer is on its way to the link
    const onOver = (e: PointerEvent) => {
      const a = (e.target as Element | null)?.closest?.("a");
      if (!a?.href) return;
      const room = roomFor(new URL(a.href, window.location.href).pathname);
      if (room) covers[room.slug]().catch(() => {});
    };

    window.addEventListener("lab:enter", onEnter);
    // window, capturing: ahead of React (a <Link> would navigate first) and of the page pour
    window.addEventListener("click", onClick, true);
    document.addEventListener("pointerover", onOver, { passive: true });
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("lab:enter", onEnter);
      window.removeEventListener("click", onClick, true);
      document.removeEventListener("pointerover", onOver);
      window.removeEventListener("keydown", onKey);
    };
  }, [router]);

  // arrivals: the room (or the site) is in; let it show
  useEffect(() => {
    if (!state) return;
    const arrived = pathname === new URL(state.href, window.location.href).pathname;
    if (!arrived) return;
    const done = () => {
      setState(null);
      busy.current = false;
    };
    if (state.kind === "in" && state.phase === "reveal") {
      const t = window.setTimeout(done, state.timing.reveal);
      return () => window.clearTimeout(t);
    }
    // two frames: the new page has laid out and painted under the cover
    let r2 = 0;
    const r1 = requestAnimationFrame(() => {
      r2 = requestAnimationFrame(() => {
        if (state.kind === "in") setState({ ...state, phase: "reveal" });
        // the site opens under its own first-paint water, the same sea as this one: hand over
        else done();
      });
    });
    return () => {
      cancelAnimationFrame(r1);
      cancelAnimationFrame(r2);
    };
  }, [pathname, state]);

  if (!state) return null;
  if (state.kind === "in") {
    const { Cover } = state;
    return (
      <div className="room-gate" data-room={state.slug}>
        <Cover phase={state.phase} />
      </div>
    );
  }
  return (
    <div className="room-gate room-gate-out" aria-hidden>
      <div className="room-gate-sea">
        <svg className="room-gate-wave" viewBox="0 0 1200 40" preserveAspectRatio="none">
          <path d="M0 22 C150 6 300 6 450 20 S750 38 900 22 S1100 6 1200 18 V40 H0 Z" />
        </svg>
      </div>
    </div>
  );
}
