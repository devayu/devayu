"use client";

import { useEffect } from "react";

// Liquid glass, from liquidglass.dev (MIT, vendored unmodified in /public/vendor/liquidglass).
// The modules are loaded at runtime from the site's own origin, never bundled and never from
// a third-party host. Its custom elements move their children, which React cannot follow, so
// this site uses the library's engine directly: `Surface` (the glass body that refracts what is
// behind an element) on React-owned elements, `createSpring` for the press squish, and
// `renderLensMap` for the lens the water shader draws over screenshots.

type Optics = Partial<{
  refraction: number;
  bezel: number;
  curvature: number;
  ior: number;
  chroma: number;
  blur: number;
  specular: number;
  specularWidth: number;
  lightAngle: number;
}>;

export interface GlassSurface {
  attach(): void;
  detach(): void;
  update(): void;
  setDelta(d: Partial<{ x: number; y: number; w: number; h: number }>): void;
  root: HTMLElement;
}

export interface GlassLib {
  Surface: new (host: HTMLElement, o: { radius?: number; bleed?: number; optics?: Optics; owner?: HTMLElement }) => GlassSurface;
  createSpring: (initial: number, onUpdate: (v: number, vel: number) => void, o?: { stiffness?: number; damping?: number }) => {
    set(v: number, o?: { immediate?: boolean }): void;
  };
  renderLensMap: (o: Record<string, number | boolean>, scale?: number) => { canvas: HTMLCanvasElement; width: number; height: number };
}

let loading: Promise<GlassLib | null> | null = null;

// A module URL the bundler must not try to resolve.
const runtimeImport = (url: string) => import(/* webpackIgnore: true */ /* turbopackIgnore: true */ url);

export function loadGlass(): Promise<GlassLib | null> {
  if (typeof window === "undefined") return Promise.resolve(null);
  loading ??= (async () => {
    try {
      const [core, comps] = await Promise.all([
        runtimeImport("/vendor/liquidglass/liquid-glass.js"),
        runtimeImport("/vendor/liquidglass/components.js"),
      ]);
      // The library injects its stylesheet when its first element connects: connect one, then let it go.
      if (!document.getElementById("liquid-glass-components")) {
        const probe = document.createElement("lg-panel");
        probe.setAttribute("aria-hidden", "true");
        probe.style.cssText = "position:fixed;left:-9999px;top:0;width:1px;height:1px;";
        document.body.appendChild(probe);
        probe.remove();
      }
      return { Surface: comps.Surface, createSpring: core.createSpring, renderLensMap: core.renderLensMap } as GlassLib;
    } catch {
      return null;
    }
  })();
  return loading;
}

/**
 * Put a glass body behind an element's content. The element keeps its own children; the
 * library prepends one decorative layer (aria-hidden) that refracts what lies behind it:
 * the real backdrop in Chromium, a frosted blur in Safari and Firefox.
 * `press`: the body squishes under the pointer like the library's buttons.
 */
export function useGlass(
  ref: React.RefObject<HTMLElement | null>,
  { radius = 16, bleed = 8, optics, press = false, enabled = true }: { radius?: number; bleed?: number; optics?: Optics; press?: boolean; enabled?: boolean } = {}
) {
  const key = JSON.stringify({ radius, bleed, optics, press, enabled });
  useEffect(() => {
    const host = ref.current;
    if (!host || !enabled) return;
    let surface: GlassSurface | null = null;
    let alive = true;
    const offs: (() => void)[] = [];
    loadGlass().then((lib) => {
      if (!lib || !alive || !host.isConnected) return;
      surface = new lib.Surface(host, { radius, bleed, optics });
      surface.attach();
      host.dataset.glass = "on";
      if (press) {
        const s = surface;
        const spring = lib.createSpring(0, (p) => s.setDelta({ x: -5 * p, y: 2 * p, w: 10 * p, h: -4 * p }), { stiffness: 600, damping: 36 });
        const down = () => spring.set(1);
        const up = () => spring.set(0);
        host.addEventListener("pointerdown", down);
        for (const t of ["pointerup", "pointercancel", "pointerleave"]) host.addEventListener(t, up);
        offs.push(() => {
          host.removeEventListener("pointerdown", down);
          for (const t of ["pointerup", "pointercancel", "pointerleave"]) host.removeEventListener(t, up);
        });
      }
    });
    return () => {
      alive = false;
      offs.forEach((f) => f());
      if (surface) {
        surface.detach();
        surface.root.remove();
      }
      delete host.dataset.glass;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ref, key]);
}
