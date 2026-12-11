// The flowing UI's water: one full-screen pass that draws every vessel as a rounded shape and
// melts neighbours together (a smooth union of signed distance fields). Caustic light is
// pre-rendered once per frame into a 128x128 tileable R8 texture (matching WaterEngine),
// avoiding expensive per-pixel trig loops across millions of fragments.
// No text is ever drawn here: the words live in the DOM above, and only move.

export type VesselShape = { x: number; y: number; w: number; h: number; r: number };

const MAX = 12;
const CAUSTIC_RES = 128;

const VERT = `#version 300 es
in vec2 a;
out vec2 vUv;
void main(){
  vUv = a * 0.5 + 0.5;
  gl_Position = vec4(a, 0.0, 1.0);
}`;

const CAUSTIC_FS = `#version 300 es
precision highp float;
in vec2 vUv; out vec4 o;
uniform float uTime;
void main(){
  vec2 p = vUv * 6.2831853 - 250.0;
  vec2 i = p;
  float c = 1.0;
  float inten = 0.005;
  float t = uTime * 0.32;
  for (int n = 0; n < 4; n++) {
    float tt = t * (1.0 - (3.5 / float(n + 1)));
    i = p + vec2(cos(tt - i.x) + sin(tt + i.y), sin(tt - i.y) + cos(tt + i.x));
    c += 1.0 / length(vec2(p.x / (sin(i.x + tt) / inten), p.y / (cos(i.y + tt) / inten)));
  }
  c /= 4.0;
  c = 1.17 - pow(c, 1.4);
  float c2 = c * c;
  float c4 = c2 * c2;
  o = vec4(clamp(c4 * c4, 0.0, 1.0), 0.0, 0.0, 1.0);
}`;

const FRAG = `#version 300 es
precision highp float;
out vec4 o;
uniform sampler2D uCaustic;
uniform vec2 uRes; uniform float uDpr; uniform float uTime; uniform float uK; uniform float uEnergy;
uniform int uCount; uniform vec4 uRect[${MAX}]; uniform float uRad[${MAX}];
uniform vec3 uSea; uniform vec3 uDeep; uniform vec3 uLine;
uniform vec2 uPointer; uniform float uPointerOn;
// landing on the site's water: the edge becomes the engine's own tide line (same swell, clock
// and screen x as engine.ts), so the hand-off to the page's water can't be seen.
uniform float uTide; uniform float uTideAmp;
uniform vec2 uSeaBand; uniform vec3 uSeaDeep;
uniform float uWobble; uniform float uBulge; uniform float uLineAlpha; uniform float uLineW;
uniform float uOver;
const float INV_TAU = 0.15915494;
float sdBox(vec2 p, vec2 b, float r){ r = min(r, min(b.x, b.y)); vec2 q = abs(p) - b + r; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r; }
float smin(float a, float b, float k){ float h = max(k - abs(a - b), 0.0) / k; return min(a, b) - h * h * k * 0.25; }
float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p){
  vec2 i = floor(p); vec2 f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}
void main(){
  vec2 p = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y) / uDpr;
  float swell = 3.2 * sin(p.x * 0.011 + uTime * 0.85) + 1.8 * sin(p.x * 0.027 - uTime * 1.25) + 1.1 * sin(p.x * 0.053 + uTime * 0.6);
  vec2 sp = p;
  p.y -= uTide * uTideAmp * swell;
  float d = 1e5;
  for (int i = 0; i < ${MAX}; i++) {
    if (i >= uCount) break;
    vec4 r = uRect[i];
    if (r.z < 0.5 || r.w < 0.5) continue;
    d = smin(d, sdBox(p - r.xy, r.zw, uRad[i]), uK);
  }
  float wob = (sin(p.x * 0.031 + uTime * 0.9) + sin(p.y * 0.043 - uTime * 1.1) + sin((p.x - p.y) * 0.021 + uTime * 0.6)) * (0.55 + uEnergy * 3.0) * (1.0 - uTide) * uWobble;
  d += wob;
  if (uPointerOn > 0.5) { vec2 q = sp - uPointer; d -= 9.0 * uBulge * exp(-dot(q, q) / 2200.0); }
  float body = smoothstep(0.9, -0.9, d);
  float line = smoothstep(1.7 * uLineW, 0.35 * uLineW, abs(d)) * uLineAlpha;
  if (uSeaBand.y > 0.5) {
    float fromBottom = uSeaBand.x + uSeaBand.y - sp.y;
    if (fromBottom < 16.0) {
      float swellB = 1.1 * sin(sp.x * 0.009 - uTime * 0.55) + 0.6 * sin(sp.x * 0.023 + uTime * 0.8) + 0.3 * sin(sp.x * 0.047 - uTime * 0.4);
      float shore = smoothstep(9.0 + swellB - 1.0, 9.0 + swellB + 1.5, fromBottom);
      body *= mix(1.0, shore, uTide);
    }
    line *= mix(1.0, step(sp.y, uSeaBand.x + uSeaBand.y * 0.5), uTide);
  }
  float a = max(body, line);
  if (a < 0.002) { o = vec4(0.0); return; }

  vec3 c = vec3(0.0);
  if (uSeaBand.y <= 0.5 || uTide < 0.999) {
    float depth = clamp(-d / 240.0, 0.0, 1.0);
    c = mix(uSea, uDeep, depth * 0.85);
    c += vec3(texture(uCaustic, (sp / 210.0) * INV_TAU).r * 0.12);
    if (-d < 16.0 && body > 0.001) {
      float foam = smoothstep(16.0, 1.5, -d) * body * (0.35 + 0.65 * noise(vec2(p.x * 0.04 + uTime * 0.4, p.y * 0.04 - uTime * 0.3)));
      c = mix(c, vec3(1.0), foam * 0.32);
    }
  }
  if (uSeaBand.y > 0.5 && uTide > 0.001) {
    vec3 e = mix(uSea, uSeaDeep, clamp((sp.y - uSeaBand.x) / uSeaBand.y * 0.9, 0.0, 1.0));
    e += vec3(texture(uCaustic, (vec2(sp.x, sp.y + uOver) / 210.0) * INV_TAU).r * 0.13);
    float yPx = sp.y - uSeaBand.x;
    float belowLine = yPx - (9.0 + swell);
    if (belowLine > -1.0 && belowLine < 14.0 && body > 0.001) {
      float eFoam = smoothstep(14.0, 0.0, belowLine) * body * (0.45 + 0.55 * noise(vec2(sp.x * 0.035 + uTime * 0.4, uTime * 0.25)));
      e = mix(e, vec3(1.0), eFoam * 0.35);
    }
    c = uTide >= 0.999 ? e : mix(c, e, uTide);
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
  private causticProg: WebGLProgram;
  private causticTimeLoc: WebGLUniformLocation | null;
  private causticTex: WebGLTexture;
  private causticFbo: WebGLFramebuffer;
  private lastCausticTime = -1;
  private vao: WebGLVertexArrayObject;
  private buf: WebGLBuffer;
  private u: Record<string, WebGLUniformLocation | null> = {};
  private rects = new Float32Array(MAX * 4);
  private rads = new Float32Array(MAX);
  private dpr = 1;

  static create(canvas: HTMLCanvasElement): Liquid | null {
    const gl = canvas.getContext("webgl2", { premultipliedAlpha: true, antialias: false, alpha: true, depth: false, stencil: false });
    return gl ? new Liquid(canvas, gl) : null;
  }

  private compileProgram(vsSrc: string, fsSrc: string): WebGLProgram {
    const gl = this.gl;
    const sh = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) ?? "shader");
      return s;
    };
    const v = sh(gl.VERTEX_SHADER, vsSrc);
    const f = sh(gl.FRAGMENT_SHADER, fsSrc);
    const p = gl.createProgram()!;
    gl.attachShader(p, v);
    gl.attachShader(p, f);
    gl.bindAttribLocation(p, 0, "a");
    gl.linkProgram(p);
    gl.detachShader(p, v);
    gl.detachShader(p, f);
    gl.deleteShader(v);
    gl.deleteShader(f);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p) ?? "link");
    return p;
  }

  private constructor(
    private canvas: HTMLCanvasElement,
    gl: WebGL2RenderingContext
  ) {
    this.gl = gl;
    this.causticProg = this.compileProgram(VERT, CAUSTIC_FS);
    this.causticTimeLoc = gl.getUniformLocation(this.causticProg, "uTime");

    this.prog = this.compileProgram(VERT, FRAG);
    gl.useProgram(this.prog);
    for (const n of [
      "uCaustic",
      "uRes",
      "uDpr",
      "uTime",
      "uK",
      "uEnergy",
      "uCount",
      "uRect",
      "uRad",
      "uSea",
      "uDeep",
      "uLine",
      "uPointer",
      "uPointerOn",
      "uTide",
      "uTideAmp",
      "uSeaBand",
      "uSeaDeep",
      "uWobble",
      "uBulge",
      "uLineAlpha",
      "uLineW",
      "uOver",
    ])
      this.u[n] = gl.getUniformLocation(this.prog, n);

    this.vao = gl.createVertexArray()!;
    gl.bindVertexArray(this.vao);
    this.buf = gl.createBuffer()!;
    gl.bindBuffer(gl.ARRAY_BUFFER, this.buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

    // Tileable 128x128 R8 caustic texture
    this.causticTex = gl.createTexture()!;
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, this.causticTex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.REPEAT);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, CAUSTIC_RES, CAUSTIC_RES, 0, gl.RED, gl.UNSIGNED_BYTE, null);
    this.causticFbo = gl.createFramebuffer()!;
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.causticFbo);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, this.causticTex, 0);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);

    const css = getComputedStyle(document.documentElement);
    gl.uniform1i(this.u.uCaustic, 0);
    gl.uniform3fv(this.u.uSea, hex(css.getPropertyValue("--color-sea") || "#d5e2e8"));
    gl.uniform3fv(this.u.uDeep, hex("#a9c1cf"));
    gl.uniform3fv(this.u.uLine, hex(css.getPropertyValue("--color-water") || "#1f5f8b"));
    gl.uniform3fv(this.u.uSeaDeep, hex(css.getPropertyValue("--sea-deep") || "#b3c9d5"));
    this.resize();
  }

  /** Size the canvas: the window by default, or a given CSS size for a small canvas (the nav). */
  resize(cssW = window.innerWidth, cssH = window.innerHeight, maxDpr = 1.5) {
    this.dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
    const w = Math.max(1, Math.round(cssW * this.dpr));
    const h = Math.max(1, Math.round(cssH * this.dpr));
    if (this.canvas.width !== w || this.canvas.height !== h) {
      this.canvas.width = w;
      this.canvas.height = h;
    }
    this.gl.viewport(0, 0, w, h);
  }

  /** Shrink backbuffer to 1x1 while hidden so an idle transition canvas doesn't hold VRAM. */
  shrink() {
    if (this.canvas.width !== 1 || this.canvas.height !== 1) {
      this.canvas.width = 1;
      this.canvas.height = 1;
    }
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
    if (time !== this.lastCausticTime) {
      this.lastCausticTime = time;
      gl.bindFramebuffer(gl.FRAMEBUFFER, this.causticFbo);
      gl.viewport(0, 0, CAUSTIC_RES, CAUSTIC_RES);
      gl.useProgram(this.causticProg);
      gl.uniform1f(this.causticTimeLoc, time);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }

    const n = Math.min(shapes.length, MAX);
    for (let i = 0; i < n; i++) {
      const s = shapes[i];
      const o = i * 4;
      this.rects[o] = s.x + s.w * 0.5;
      this.rects[o + 1] = s.y + s.h * 0.5;
      this.rects[o + 2] = Math.max(0, s.w * 0.5);
      this.rects[o + 3] = Math.max(0, s.h * 0.5);
      this.rads[i] = s.r;
    }
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, this.canvas.width, this.canvas.height);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, this.causticTex);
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
    const gl = this.gl;
    gl.deleteFramebuffer(this.causticFbo);
    gl.deleteTexture(this.causticTex);
    gl.deleteBuffer(this.buf);
    gl.deleteVertexArray(this.vao);
    gl.deleteProgram(this.causticProg);
    gl.deleteProgram(this.prog);
  }
}
