// The flowing UI's water: one full-screen pass that draws every vessel as a rounded shape and
// melts neighbours together (a smooth union of signed distance fields). While the water moves
// the melt widens, so separating vessels pull liquid necks between them and merging ones bridge
// before they join. The edge is the site's tide line: sounding blue, foam just inside, the body
// shaded deeper away from the edge, slow caustic light. The pointer draws the surface toward it.
// No text is ever drawn here: the words live in the DOM above, and only move.

export type VesselShape = { x: number; y: number; w: number; h: number; r: number };

const MAX = 12;

const VERT = `#version 300 es
in vec2 a; void main(){ gl_Position = vec4(a, 0.0, 1.0); }`;

const FRAG = `#version 300 es
precision highp float;
out vec4 o;
uniform vec2 uRes; uniform float uDpr; uniform float uTime; uniform float uK; uniform float uEnergy;
uniform int uCount; uniform vec4 uRect[${MAX}]; uniform float uRad[${MAX}];
uniform vec3 uSea; uniform vec3 uDeep; uniform vec3 uLine;
uniform vec2 uPointer; uniform float uPointerOn;
// landing on the site's water: the edge becomes the engine's own tide line (same swell, clock
// and screen x as engine.ts), so the hand-off to the page's water can't be seen.
// uTide blends it in (0 = the vessel's own tremble, 1 = the tide); uTideAmp is 1 for a sea's
// shore and 0.75 for a divider line, as in the engine.
uniform float uTide; uniform float uTideAmp;
// landing on a sea band: (top, height) of the band in CSS px, so the body takes the engine's own
// sea shading (its colours and depth gradient) and the colour doesn't change at the hand-off
uniform vec2 uSeaBand; uniform vec3 uSeaDeep;
// character, scaled for small vessels (the nav's drop): tremble, the pull toward the pointer,
// and the edge line's strength and width
uniform float uWobble; uniform float uBulge; uniform float uLineAlpha; uniform float uLineW;
// the water engine's field margin (its canvas reaches above the screen): its light pattern is
// laid out in the field's coordinates, so the pool's must be too, to match it at the hand-off
uniform float uOver;
float sdBox(vec2 p, vec2 b, float r){ r = min(r, min(b.x, b.y)); vec2 q = abs(p) - b + r; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r; }
float smin(float a, float b, float k){ float h = max(k - abs(a - b), 0.0) / k; return min(a, b) - h * h * k * 0.25; }
float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p){ vec2 i = floor(p); vec2 f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }
float caustic(vec2 p, float t){
  p = mod(p, 6.28318) - 250.0;
  vec2 i = p; float c = 1.0; float inten = 0.005;
  for (int n = 0; n < 4; n++) {
    float tt = t * (1.0 - (3.5 / float(n + 1)));
    i = p + vec2(cos(tt - i.x) + sin(tt + i.y), sin(tt - i.y) + cos(tt + i.x));
    c += 1.0 / length(vec2(p.x / (sin(i.x + tt) / inten), p.y / (cos(i.y + tt) / inten)));
  }
  c /= 4.0; c = 1.17 - pow(c, 1.4);
  return clamp(pow(abs(c), 8.0), 0.0, 1.0);
}
void main(){
  vec2 p = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y) / uDpr;
  float swell = 3.2 * sin(p.x * 0.011 + uTime * 0.85) + 1.8 * sin(p.x * 0.027 - uTime * 1.25) + 1.1 * sin(p.x * 0.053 + uTime * 0.6);
  vec2 sp = p;
  p.y -= uTide * uTideAmp * swell; // the whole shape rides the swell; its bottom is off screen
  float d = 1e5;
  for (int i = 0; i < ${MAX}; i++) {
    if (i >= uCount) break;
    vec4 r = uRect[i];
    if (r.z < 0.5 || r.w < 0.5) continue;
    d = smin(d, sdBox(p - r.xy, r.zw, uRad[i]), uK);
  }
  // the surface is never still: a slow tremble, stronger while the water is moving
  float wob = (sin(p.x * 0.031 + uTime * 0.9) + sin(p.y * 0.043 - uTime * 1.1) + sin((p.x - p.y) * 0.021 + uTime * 0.6)) * (0.55 + uEnergy * 3.0) * (1.0 - uTide) * uWobble;
  d += wob;
  // the pointer draws the water toward it
  if (uPointerOn > 0.5) { vec2 q = sp - uPointer; d -= 9.0 * uBulge * exp(-dot(q, q) / 2200.0); }
  float body = smoothstep(0.9, -0.9, d);
  float line = smoothstep(1.7 * uLineW, 0.35 * uLineW, abs(d)) * uLineAlpha;
  if (uSeaBand.y > 0.5) {
    // landing on a sea: its far shore is the engine's near-straight drift with no line
    // (engine.ts, swellB), so the bottom of the pool becomes exactly that edge
    float fromBottom = uSeaBand.x + uSeaBand.y - sp.y;
    float swellB = 1.1 * sin(sp.x * 0.009 - uTime * 0.55) + 0.6 * sin(sp.x * 0.023 + uTime * 0.8) + 0.3 * sin(sp.x * 0.047 - uTime * 0.4);
    float shore = smoothstep(9.0 + swellB - 1.0, 9.0 + swellB + 1.5, fromBottom);
    body *= mix(1.0, shore, uTide);
    line *= mix(1.0, step(sp.y, uSeaBand.x + uSeaBand.y * 0.5), uTide); // the line is the top shore's only
  }
  float a = max(body, line);
  if (a < 0.002) { o = vec4(0.0); return; }
  float depth = clamp(-d / 240.0, 0.0, 1.0);
  vec3 c = mix(uSea, uDeep, depth * 0.85);
  c += vec3(caustic(sp / 210.0, uTime * 0.32) * 0.12);
  float foam = smoothstep(16.0, 1.5, -d) * body * (0.35 + 0.65 * noise(vec2(p.x * 0.04 + uTime * 0.4, p.y * 0.04 - uTime * 0.3)));
  c = mix(c, vec3(1.0), foam * 0.32);
  if (uSeaBand.y > 0.5) {
    // exactly the engine's sea (engine.ts, the sea branch, with its lift at 0): depth gradient,
    // caustic light in field coordinates, and its foam under the 9px tide line
    vec3 e = mix(uSea, uSeaDeep, clamp((sp.y - uSeaBand.x) / uSeaBand.y * 0.9, 0.0, 1.0));
    e += vec3(caustic(vec2(sp.x, sp.y + uOver) / 210.0, uTime * 0.32) * 0.13);
    float yPx = sp.y - uSeaBand.x;
    float eFoam = smoothstep(14.0, 0.0, yPx - (9.0 + swell)) * body * (0.45 + 0.55 * noise(vec2(sp.x * 0.035 + uTime * 0.4, uTime * 0.25)));
    e = mix(e, vec3(1.0), eFoam * 0.35);
    c = mix(c, e, uTide);
  }
  c = mix(c, uLine, line);
  o = vec4(c * a, a);
}`;

function hex(v: string): [number, number, number] {
  const n = parseInt(v.replace("#", "").trim(), 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}

export class Liquid {
  private gl: WebGL2RenderingContext;
  private prog: WebGLProgram;
  private u: Record<string, WebGLUniformLocation | null> = {};
  private rects = new Float32Array(MAX * 4);
  private rads = new Float32Array(MAX);
  private dpr = 1;

  static create(canvas: HTMLCanvasElement): Liquid | null {
    const gl = canvas.getContext("webgl2", { premultipliedAlpha: true, antialias: false, alpha: true });
    return gl ? new Liquid(canvas, gl) : null;
  }

  private constructor(
    private canvas: HTMLCanvasElement,
    gl: WebGL2RenderingContext
  ) {
    this.gl = gl;
    const sh = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) ?? "shader");
      return s;
    };
    const p = gl.createProgram()!;
    gl.attachShader(p, sh(gl.VERTEX_SHADER, VERT));
    gl.attachShader(p, sh(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p) ?? "link");
    this.prog = p;
    gl.useProgram(p);
    for (const n of ["uRes", "uDpr", "uTime", "uK", "uEnergy", "uCount", "uRect", "uRad", "uSea", "uDeep", "uLine", "uPointer", "uPointerOn", "uTide", "uTideAmp", "uSeaBand", "uSeaDeep", "uWobble", "uBulge", "uLineAlpha", "uLineW", "uOver"])
      this.u[n] = gl.getUniformLocation(p, n);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(p, "a");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const css = getComputedStyle(document.documentElement);
    gl.uniform3fv(this.u.uSea, hex(css.getPropertyValue("--color-sea") || "#d5e2e8"));
    gl.uniform3fv(this.u.uDeep, hex("#a9c1cf"));
    gl.uniform3fv(this.u.uLine, hex(css.getPropertyValue("--color-water") || "#1f5f8b"));
    gl.uniform3fv(this.u.uSeaDeep, hex(css.getPropertyValue("--sea-deep") || "#b3c9d5"));
    this.resize();
  }

  /** Size the canvas: the window by default, or a given CSS size for a small canvas (the nav). */
  resize(cssW = window.innerWidth, cssH = window.innerHeight, maxDpr = 1.5) {
    this.dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
    const w = Math.round(cssW * this.dpr);
    const h = Math.round(cssH * this.dpr);
    if (this.canvas.width !== w || this.canvas.height !== h) {
      this.canvas.width = w;
      this.canvas.height = h;
    }
    this.gl.viewport(0, 0, w, h);
  }

  render(
    shapes: VesselShape[],
    time: number,
    melt: number,
    energy: number,
    pointer: { x: number; y: number } | null,
    tide: { mix: number; amp: number; band?: { top: number; h: number } } = { mix: 0, amp: 1 },
    look: { wobble?: number; bulge?: number; lineAlpha?: number; lineW?: number; over?: number } = {}
  ) {
    const gl = this.gl;
    const n = Math.min(shapes.length, MAX);
    for (let i = 0; i < n; i++) {
      const s = shapes[i];
      this.rects.set([s.x + s.w / 2, s.y + s.h / 2, Math.max(0, s.w / 2), Math.max(0, s.h / 2)], i * 4);
      this.rads[i] = s.r;
    }
    gl.useProgram(this.prog);
    gl.uniform2f(this.u.uRes, this.canvas.width, this.canvas.height);
    gl.uniform1f(this.u.uDpr, this.dpr);
    gl.uniform1f(this.u.uTime, time);
    gl.uniform1f(this.u.uK, melt);
    gl.uniform1f(this.u.uEnergy, energy);
    gl.uniform1i(this.u.uCount, n);
    gl.uniform4fv(this.u.uRect, this.rects);
    gl.uniform1fv(this.u.uRad, this.rads);
    gl.uniform2f(this.u.uPointer, pointer?.x ?? -1e4, pointer?.y ?? -1e4);
    gl.uniform1f(this.u.uPointerOn, pointer ? 1 : 0);
    gl.uniform1f(this.u.uTide, tide.mix);
    gl.uniform1f(this.u.uTideAmp, tide.amp);
    gl.uniform2f(this.u.uSeaBand, tide.band?.top ?? 0, tide.band?.h ?? 0);
    gl.uniform1f(this.u.uWobble, look.wobble ?? 1);
    gl.uniform1f(this.u.uBulge, look.bulge ?? 1);
    gl.uniform1f(this.u.uLineAlpha, look.lineAlpha ?? 1);
    gl.uniform1f(this.u.uLineW, look.lineW ?? 1);
    gl.uniform1f(this.u.uOver, look.over ?? 0);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  destroy() {
    this.gl.deleteProgram(this.prog);
  }
}
