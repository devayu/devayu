"use client";

import { useEffect, useRef } from "react";
import { useWaterSurface } from "../water/Water";
import { H, mountain as m, TOP, W } from "./mountain";

// the drawing's box: the mountain and its far range, from the peak's tip down to the sea
const X0 = 300;

// The end of the site is the source: a pen-and-ink mountain, a spring under the peak, and the
// stream running down into the sea (a real band of the water engine, with its tide line).
//
// Scroll is the motor. As the footer comes up, the pen draws the far range, the ridge, the
// shadow's hatching; then a droplet leaves the spring and runs down the slope, filling the
// stream bed behind it, over the fall and into the sea, where it lands as a splash of rings.
// Only then does the current start to flow (with a shimmer over it and spray at the fall),
// and the stream keeps dripping rings into the sea while the footer is on screen.
// The drawing spreads over the whole approach and completes exactly at the bottom of the page. Without JavaScript, or with
// reduced motion, it is simply there, and still.

// Each sketched line draws across its own stretch of the scroll, [start, end] in 0..1.
const SPAN = {
  far: [0, 0.3],
  ridge: [0.04, 0.38],
  ridge2: [0.14, 0.48],
  spine: [0.2, 0.46],
  gullies: [0.3, 0.55],
  hatch: [0.32, 0.72],
  foot: [0.42, 0.7],
  cross: [0.5, 0.78],
  birds: [0.58, 0.68],
  stream: [0.55, 0.82],
  tribs: [0.5, 0.8],
  fall: [0.82, 0.86],
  lower: [0.86, 0.95],
} as const;
type Span = keyof typeof SPAN;

const local = (p: number, [a, b]: readonly [number, number]) => Math.min(1, Math.max(0, (p - a) / (b - a)));

export default function FooterScene({ who, children }: { who: React.ReactNode; children: React.ReactNode }) {
  const scene = useRef<HTMLDivElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const drop = useRef<SVGCircleElement>(null);
  const sea = useRef<HTMLDivElement>(null);
  const water = useWaterSurface(sea, "sea");

  useEffect(() => {
    const el = scene.current;
    const art = svg.current;
    const head = drop.current;
    if (!el || !art || !head) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lines = [...art.querySelectorAll<SVGPathElement>("[data-span]")].map((path) => ({
      path,
      span: SPAN[path.dataset.span as Span],
    }));
    // the droplet's route: the stream, the fall, the main lower channel
    const route = (["stream", "fall", "lower"] as const).map((k) => {
      const path = art.querySelector<SVGPathElement>(`[data-route="${k}"]`)!;
      return { path, len: path.getTotalLength(), span: SPAN[k] };
    });

    const mouth = () => {
      const ctm = art.getScreenCTM();
      return ctm ? new DOMPoint(m.mouth[0], m.mouth[1]).matrixTransform(ctm) : null;
    };
    const ripple = (dx = 0, dy = 14) => {
      const p = mouth();
      if (p) water.current.drip(p.x + dx, p.y + dy);
    };

    let landed = false;
    let inView = false;
    let drip = 0;
    let splash: number[] = [];
    const clearDrips = () => {
      window.clearTimeout(drip);
      drip = 0;
      splash.forEach((t) => window.clearTimeout(t));
      splash = [];
    };
    const keepDripping = () => {
      drip = 0;
      if (!inView || !landed || document.hidden) return;
      ripple();
      drip = window.setTimeout(keepDripping, 1500 + Math.random() * 1500);
    };

    const progress = () => {
      // 0 when the scene's top meets the bottom of the screen, 1 at the bottom of the page:
      // the drawing spreads over the whole approach and completes as the page ends
      const vh = window.innerHeight;
      const top = el.getBoundingClientRect().top + window.scrollY;
      const start = top - vh;
      const end = document.documentElement.scrollHeight - vh;
      if (end - start < 40) return 1; // the footer is already in view: nothing to scroll
      return Math.min(1, Math.max(0, (window.scrollY - start) / (end - start)));
    };

    let raf = 0;
    const draw = () => {
      raf = 0;
      const p = progress();
      for (const { path, span } of lines) path.style.strokeDashoffset = String(1 - local(p, span));

      // the droplet runs ahead of the water it fills in
      let shown = false;
      for (const seg of route) {
        const t = local(p, seg.span);
        if (t > 0 && t < 1) {
          const pt = seg.path.getPointAtLength(seg.len * t);
          head.setAttribute("cx", String(pt.x));
          head.setAttribute("cy", String(pt.y));
          shown = true;
        }
      }
      head.style.opacity = shown ? "1" : "0";

      // landing: a splash of rings, then the current flows and the stream keeps dripping
      const nowLanded = p >= SPAN.lower[1];
      if (nowLanded && !landed) {
        landed = true;
        if (inView && !document.hidden) {
          splash = [0, 140, 300].map((ms, i) => window.setTimeout(() => ripple((i - 1) * 10, 12 + i * 4), ms));
          drip = window.setTimeout(keepDripping, 1600);
        }
        el.dataset.flowing = "";
      } else if (!nowLanded && landed) {
        landed = false;
        delete el.dataset.flowing;
        clearDrips();
      }
    };
    const queue = () => {
      if (!raf) raf = requestAnimationFrame(draw);
    };
    const onVisibility = () => {
      if (document.hidden) clearDrips();
      else if (inView && landed && !drip) drip = window.setTimeout(keepDripping, 1200);
    };

    el.dataset.scrub = "";
    draw();
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        inView = true;
        el.dataset.inview = "";
        window.addEventListener("scroll", queue, { passive: true });
        window.addEventListener("resize", queue);
        queue();
        if (landed && !drip && !document.hidden) drip = window.setTimeout(keepDripping, 1200);
      } else {
        inView = false;
        delete el.dataset.inview;
        window.removeEventListener("scroll", queue);
        window.removeEventListener("resize", queue);
        clearDrips();
      }
    });
    io.observe(el);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
      cancelAnimationFrame(raf);
      clearDrips();
      delete el.dataset.scrub;
      delete el.dataset.flowing;
    };
  }, [water]);

  const sk = (span: Span, d: string, className = "sk") => <path className={className} pathLength={1} d={d} data-span={span} />;

  return (
    <div ref={scene} className="foot-scene">
      {/* who made this on the left; the mountain on the right, its peak level with the name's top */}
      <div className="foot-land">
      <div className="foot-who">{who}</div>
      <svg ref={svg} className="foot-art" viewBox={`${X0} ${TOP} ${W - X0} ${H - TOP}`} aria-hidden>
        <defs>
          <clipPath id="foot-shadow">
            <path d={m.shadowClip} />
          </clipPath>
          <clipPath id="foot-body">
            <path d={m.bodyClip} />
          </clipPath>
          <clipPath id="foot-low">
            <rect x="0" y="250" width={W} height={H} />
          </clipPath>
        </defs>
        <g className="sk-far">{sk("far", m.far)}</g>
        {/* the mountain is solid paper: the far range goes behind it */}
        <path className="foot-body" d={m.bodyClip} />
        <g className="sk-tone" clipPath="url(#foot-body)">
          <g clipPath="url(#foot-shadow)">{sk("hatch", m.hatch, "sk sk-hatch")}</g>
          <g clipPath="url(#foot-low)">
            <g clipPath="url(#foot-shadow)">{sk("cross", m.cross, "sk sk-cross")}</g>
          </g>
          {sk("foot", m.foot, "sk sk-foot")}
        </g>
        <g className="sk-ink">
          {sk("ridge", m.ridge)}
          {sk("ridge2", m.ridge2, "sk sk-loose")}
          {sk("spine", m.spine)}
          {sk("gullies", m.gullies, "sk sk-loose")}
          {sk("birds", m.birds, "sk sk-loose")}
        </g>
        <g className="foot-water">
          {/* a paper gap under every stream, so the water cuts a clean channel through the hatching */}
          <g className="foot-gap">
            {sk("stream", m.stream)}
            {m.tribs.map((d, i) => (
              <path key={`g${i}`} className="sk" pathLength={1} d={d} data-span="tribs" />
            ))}
          </g>
          {/* the bed: filled in behind the droplet */}
          {sk("stream", m.stream, "sk foot-bed")}
          {sk("fall", m.fall, "sk foot-bed")}
          {/* the other streams, each coming down to the same pool */}
          {m.tribs.map((d, i) => (
            <path key={`t${i}`} className="sk foot-bed foot-trib" pathLength={1} d={d} data-span="tribs" />
          ))}
          {/* the river from the pool to the sea: a pale band between two banks */}
          <path className="foot-river" d={m.riverFill} />
          {m.riverBanks.map((d, i) => (
            <path key={`b${i}`} className="sk foot-bank" pathLength={1} d={d} data-span="lower" />
          ))}
          {/* the droplet's route (invisible) */}
          <path d={m.stream} data-route="stream" className="foot-route" />
          <path d={m.fall} data-route="fall" className="foot-route" />
          <path d={m.river} data-route="lower" className="foot-route" />
          {/* the current, once the water has reached the sea */}
          <g className="foot-current">
            <path className="flow" d={m.stream} />
            {m.strands.map((d, i) => (
              <path key={`s${i}`} className="flow flow-thin" d={d} style={{ animationDelay: `${-i * 0.4}s` }} />
            ))}
            {m.falls.map((d, i) => (
              <path key={`f${i}`} className="flow flow-fall" d={d} style={{ animationDelay: `${-i * 0.17}s` }} />
            ))}
            {m.tribs.map((d, i) => (
              <path key={`tf${i}`} className="flow flow-thin" d={d} style={{ animationDelay: `${-i * 0.35}s` }} />
            ))}
            <path className="foot-pool" d={m.poolRing} />
            <path className="flow" d={m.river} />
            {/* light running over the water */}
            <path className="glint" d={m.stream} />
            <path className="glint" d={m.river} style={{ animationDelay: "-0.35s" }} />
            {/* spray where the fall hits the pool */}
            {[-6, -2, 2, 6, 0].map((dx, i) => (
              <circle
                key={`p${i}`}
                className="spray"
                cx={m.pool[0] + dx}
                cy={m.pool[1]}
                r={0.9 + (i % 2) * 0.5}
                style={{ animationDelay: `${-i * 0.23}s`, "--dx": `${dx * 0.8}px` } as React.CSSProperties}
              />
            ))}
          </g>
          <circle ref={drop} className="foot-drop" cx={m.spring[0]} cy={m.spring[1]} r={3.2} />
        </g>
      </svg>
      </div>
      <div ref={sea} className="foot-sea" data-water-surface data-shore="top">
        {children}
      </div>
    </div>
  );
}
