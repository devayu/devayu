// The water: a small stable-fluids simulation (advection, curl, vorticity,
// divergence, pressure, gradient subtraction) in raw WebGL2, and a display pass
// that draws registered surfaces (the still sea band, project screenshots, rules)
// at their DOM rectangles, displaced by the fluid's velocity. No library.
//
// The canvas never holds text. Every surface has an <img> or a CSS band in the
// DOM underneath it. Simulation shaders and FBOs are allocated lazily on first
// interaction (so touch devices that never splat never allocate fluid FBOs, and
// initial hydration only compiles the display shaders).

/** image: a screenshot surfacing; sea: a band of still water; rule: only the tide line, as a section divider */
export type SurfaceKind = "image" | "sea" | "rule";

export interface Surface {
  id: number;
  kind: SurfaceKind;
  el: HTMLElement;
  /** 0 = under the water, 1 = fully surfaced. */
  progress: number;
  texture: WebGLTexture | null;
  texSize: [number, number];
  /** A glass panel floating on this sea, drawn here instead of as a page filter. */
  panel?: HTMLElement | null;
}

export interface MeasuredSurface {
  surface: Surface;
  rect: DOMRect;
  panelRect: DOMRect | null;
}

const SIM_MAX = 160; // fluid grid cells on the long side
const WAVE_MAX = 256; // ripple grid cells on the long side (desktop)
const WAVE_MAX_TOUCH = 220; // ripple grid cells on the long side (touch)
const CAUSTIC_RES = 128; // tileable caustic light texture (128x128 R8, rendered once per frame)
const PRESSURE_ITERATIONS = 12;
const VELOCITY_DISSIPATION = 0.985; // per 60Hz frame; normalised by dt
const PRESSURE_DECAY = 0.8;
const CURL = 18;
const SPLAT_RADIUS = 0.0022;
const SPLAT_FORCE = 2600;
const WAVE_STEP = 1 / 120; // 2 wave steps per 60Hz frame, 1 per 120Hz frame
const DPR_CAP = 1.5;
/** Phones and tablets draw the water a little softer: smoother, and kinder to the battery. */
const DPR_CAP_TOUCH = 1.25;

const VERT = `#version 300 es
precision highp float;
in vec2 aPos;
out vec2 vUv; out vec2 vL; out vec2 vR; out vec2 vT; out vec2 vB;
uniform vec2 texel;
void main(){
  vUv = aPos * 0.5 + 0.5;
  vL = vUv - vec2(texel.x, 0.0); vR = vUv + vec2(texel.x, 0.0);
  vT = vUv + vec2(0.0, texel.y); vB = vUv - vec2(0.0, texel.y);
  gl_Position = vec4(aPos, 0.0, 1.0);
}`;

const SPLAT = `#version 300 es
precision highp float;
in vec2 vUv; out vec4 o;
uniform sampler2D uTarget; uniform float aspect; uniform vec3 color; uniform vec2 point; uniform float radius;
void main(){
  vec2 p = vUv - point; p.x *= aspect;
  vec3 s = exp(-dot(p, p) / radius) * color;
  o = vec4(texture(uTarget, vUv).xyz + s, 1.0);
}`;

const ADVECT = `#version 300 es
precision highp float;
in vec2 vUv; out vec4 o;
uniform sampler2D uVelocity; uniform sampler2D uSource; uniform vec2 texel; uniform float dt; uniform float dissipation;
void main(){
  vec2 coord = vUv - dt * texture(uVelocity, vUv).xy * texel;
  o = dissipation * texture(uSource, coord);
}`;

const CURL_FS = `#version 300 es
precision highp float;
in vec2 vUv; in vec2 vL; in vec2 vR; in vec2 vT; in vec2 vB; out vec4 o;
uniform sampler2D uVelocity;
void main(){
  float L = texture(uVelocity, vL).y; float R = texture(uVelocity, vR).y;
  float T = texture(uVelocity, vT).x; float B = texture(uVelocity, vB).x;
  o = vec4(0.5 * (R - L - T + B), 0.0, 0.0, 1.0);
}`;

const VORTICITY = `#version 300 es
precision highp float;
in vec2 vUv; in vec2 vL; in vec2 vR; in vec2 vT; in vec2 vB; out vec4 o;
uniform sampler2D uVelocity; uniform sampler2D uCurl; uniform float curl; uniform float dt;
void main(){
  float L = texture(uCurl, vL).x; float R = texture(uCurl, vR).x;
  float T = texture(uCurl, vT).x; float B = texture(uCurl, vB).x; float C = texture(uCurl, vUv).x;
  vec2 f = 0.5 * vec2(abs(T) - abs(B), abs(R) - abs(L));
  f /= length(f) + 0.0001; f *= curl * C; f.y *= -1.0;
  vec2 v = texture(uVelocity, vUv).xy + f * dt;
  o = vec4(clamp(v, -1000.0, 1000.0), 0.0, 1.0);
}`;

const DIVERGENCE = `#version 300 es
precision highp float;
in vec2 vUv; in vec2 vL; in vec2 vR; in vec2 vT; in vec2 vB; out vec4 o;
uniform sampler2D uVelocity;
void main(){
  float L = texture(uVelocity, vL).x; float R = texture(uVelocity, vR).x;
  float T = texture(uVelocity, vT).y; float B = texture(uVelocity, vB).y;
  vec2 C = texture(uVelocity, vUv).xy;
  if(vL.x < 0.0){ L = -C.x; } if(vR.x > 1.0){ R = -C.x; }
  if(vT.y > 1.0){ T = -C.y; } if(vB.y < 0.0){ B = -C.y; }
  o = vec4(0.5 * (R - L + T - B), 0.0, 0.0, 1.0);
}`;

const CLEAR = `#version 300 es
precision highp float;
in vec2 vUv; out vec4 o;
uniform sampler2D uTexture; uniform float value;
void main(){ o = value * texture(uTexture, vUv); }`;

const PRESSURE = `#version 300 es
precision highp float;
in vec2 vUv; in vec2 vL; in vec2 vR; in vec2 vT; in vec2 vB; out vec4 o;
uniform sampler2D uPressure; uniform sampler2D uDivergence;
void main(){
  float L = texture(uPressure, vL).x; float R = texture(uPressure, vR).x;
  float T = texture(uPressure, vT).x; float B = texture(uPressure, vB).x;
  float d = texture(uDivergence, vUv).x;
  o = vec4((L + R + B + T - d) * 0.25, 0.0, 0.0, 1.0);
}`;

const GRADIENT = `#version 300 es
precision highp float;
in vec2 vUv; in vec2 vL; in vec2 vR; in vec2 vT; in vec2 vB; out vec4 o;
uniform sampler2D uPressure; uniform sampler2D uVelocity;
void main(){
  float L = texture(uPressure, vL).x; float R = texture(uPressure, vR).x;
  float T = texture(uPressure, vT).x; float B = texture(uPressure, vB).x;
  vec2 v = texture(uVelocity, vUv).xy - vec2(R - L, T - B);
  o = vec4(v, 0.0, 1.0);
}`;

// Ripples: a height-field wave equation in one RG texture (R = height now, G = height a
// step ago). Rings spread one cell per step and fade with damping.
const WAVE = `#version 300 es
precision highp float;
in vec2 vUv; in vec2 vL; in vec2 vR; in vec2 vT; in vec2 vB; out vec4 o;
uniform sampler2D uWave; uniform float damping;
void main(){
  vec2 c = texture(uWave, vUv).rg;
  float s = texture(uWave, vL).r + texture(uWave, vR).r + texture(uWave, vT).r + texture(uWave, vB).r;
  float n = (s * 0.5 - c.g) * damping;
  o = vec4(n, c.r, 0.0, 1.0);
}`;

const DROP = `#version 300 es
precision highp float;
in vec2 vUv; out vec4 o;
uniform sampler2D uWave; uniform vec2 point; uniform float radius; uniform float amount; uniform float aspect;
void main(){
  vec2 p = vUv - point; p.x *= aspect;
  vec2 c = texture(uWave, vUv).rg;
  o = vec4(c.r + exp(-dot(p, p) / radius) * amount, c.g, 0.0, 1.0);
}`;

// Tileable caustic light pass (period 2π): rendered once per frame into a 128x128 R8 FBO
// instead of evaluating the 4-step trig loop on millions of screen pixels.
const CAUSTIC_FS = `#version 300 es
precision highp float;
in vec2 vUv; out vec4 o;
uniform float time;
void main(){
  vec2 p = vUv * 6.2831853 - 250.0;
  vec2 i = p;
  float c = 1.0;
  float inten = 0.005;
  float t = time * 0.32;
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

// Display: one quad per surface, placed at its DOM rectangle in clip space.
const SURFACE_VERT = `#version 300 es
precision highp float;
in vec2 aPos; out vec2 vUv; out vec2 vScreen;
uniform vec4 rect; // x, y, w, h in 0..1 screen space, y from the top
void main(){
  vUv = aPos * 0.5 + 0.5;
  vec2 s = vec2(rect.x + vUv.x * rect.z, 1.0 - (rect.y + (1.0 - vUv.y) * rect.w));
  vScreen = s;
  gl_Position = vec4(s * 2.0 - 1.0, 0.0, 1.0);
}`;

// Dedicated shader for surfacing project screenshots (kind === "image").
const SURFACE_IMAGE_FRAG = `#version 300 es
precision highp float;
in vec2 vUv; in vec2 vScreen; out vec4 o;
uniform sampler2D uVelocity; uniform sampler2D uImage; uniform sampler2D uWave; uniform sampler2D uCaustic;
uniform sampler2D uLens;
uniform float progress; uniform vec2 cover; uniform vec2 coverOffset;
uniform vec3 line;
uniform vec4 lensRect; uniform float lensAlpha; uniform float refraction;
uniform vec2 viewport; uniform vec2 rectPx;
uniform vec2 waveTexel; uniform float lift;
const vec2 LIGHT_DIR = vec2(-0.6, 0.8);
const float INV_TAU = 0.15915494;
float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p){
  vec2 i = floor(p); vec2 f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}
void main(){
  vec2 vel = texture(uVelocity, vScreen).xy * 0.00035;
  float vl = length(vel);
  if (vl > 0.035) vel *= 0.035 / vl;
  float hL = texture(uWave, vScreen - vec2(waveTexel.x, 0.0)).r;
  float hR = texture(uWave, vScreen + vec2(waveTexel.x, 0.0)).r;
  float hB = texture(uWave, vScreen - vec2(0.0, waveTexel.y)).r;
  float hT = texture(uWave, vScreen + vec2(0.0, waveTexel.y)).r;
  vec2 slope = clamp(vec2(hR - hL, hT - hB), vec2(-1.0), vec2(1.0));
  float glint = clamp(dot(slope, LIGHT_DIR) * 1.6, -0.25, 0.35);
  vec2 px = vec2(vScreen.x, 1.0 - vScreen.y) * viewport;
  float light = texture(uCaustic, (px / 210.0 + slope * 0.8 * lift) * INV_TAU).r;
  vec2 lensOff = vec2(0.0);
  float rimLight = 0.0;
  if (lensAlpha > 0.001) {
    vec2 lp = (px - lensRect.xy) / lensRect.zw;
    if (lp.x >= 0.0 && lp.y >= 0.0 && lp.x <= 1.0 && lp.y <= 1.0) {
      vec4 m = texture(uLens, lp);
      float k = m.a * lensAlpha;
      vec2 bend = (m.rg - 0.5) * 2.0 * refraction;
      vec2 zoom = (lensRect.xy + lensRect.zw * 0.5 - px) * 0.16;
      lensOff = (bend + zoom) * k / rectPx;
      rimLight = max(0.0, (m.b - 0.502) * 2.0) * k;
    }
  }
  vec2 uv = (vec2(vUv.x, 1.0 - vUv.y) + lensOff) * cover + coverOffset - vec2(vel.x, -vel.y) - vec2(slope.x, -slope.y) * 0.012;
  vec3 img = texture(uImage, uv).rgb;
  img += vec3(max(glint, 0.0) * 0.35 + light * 0.05);
  img = mix(img, vec3(1.0), clamp(rimLight * 0.75, 0.0, 0.7));
  if (progress >= 0.999) {
    o = vec4(img, 1.0);
    return;
  }
  float edge = (1.0 - vUv.y) * 0.78 + noise(vUv * vec2(6.0, 3.0) + vel * 40.0) * 0.22;
  float t = progress * 1.12;
  float a = smoothstep(edge - 0.05, edge, t);
  float rim = smoothstep(edge - 0.09, edge - 0.05, t) - a;
  vec3 c = mix(img, line, clamp(rim, 0.0, 1.0) * 0.9);
  float outA = max(a, rim * 0.9);
  o = vec4(c * outA, outA);
}`;

// Dedicated shader for still sea bands (kind === "sea").
const SURFACE_SEA_FRAG = `#version 300 es
precision highp float;
in vec2 vUv; in vec2 vScreen; out vec4 o;
uniform sampler2D uVelocity; uniform sampler2D uWave; uniform sampler2D uCaustic; uniform sampler2D uPanel;
uniform vec3 sea; uniform vec3 seaDeep; uniform vec3 line; uniform vec3 ground;
uniform vec2 viewport; uniform vec2 rectPx;
uniform vec4 panelRect; uniform float panelOn; uniform float panelRefraction;
uniform vec2 waveTexel; uniform float time; uniform float lift; uniform float shoreBottom;
const vec2 LIGHT_DIR = vec2(-0.6, 0.8);
const float INV_TAU = 0.15915494;
float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p){
  vec2 i = floor(p); vec2 f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}
void main(){
  vec2 vel = texture(uVelocity, vScreen).xy * 0.00035;
  float vl = length(vel);
  if (vl > 0.035) vel *= 0.035 / vl;
  float hL = texture(uWave, vScreen - vec2(waveTexel.x, 0.0)).r;
  float hR = texture(uWave, vScreen + vec2(waveTexel.x, 0.0)).r;
  float hB = texture(uWave, vScreen - vec2(0.0, waveTexel.y)).r;
  float hT = texture(uWave, vScreen + vec2(0.0, waveTexel.y)).r;
  vec2 slope = clamp(vec2(hR - hL, hT - hB), vec2(-1.0), vec2(1.0));
  float glint = clamp(dot(slope, LIGHT_DIR) * 1.6, -0.25, 0.35);
  vec2 spx = vec2(vScreen.x, 1.0 - vScreen.y) * viewport;
  float light = texture(uCaustic, (spx / 210.0 + slope * 0.8 * lift) * INV_TAU).r;

  float y = 1.0 - vUv.y;
  float panelRim = 0.0;
  if (panelOn > 0.001) {
    vec2 pp = (spx - panelRect.xy) / panelRect.zw;
    if (pp.x >= 0.0 && pp.y >= 0.0 && pp.x <= 1.0 && pp.y <= 1.0) {
      vec4 m = texture(uPanel, pp);
      vec2 bend = (m.rg - 0.5) * 2.0 * panelRefraction * m.a * panelOn;
      y += bend.y / rectPx.y;
      vel = texture(uVelocity, vScreen + vec2(bend.x, -bend.y) / viewport).xy * 0.00035;
      panelRim = max(0.0, (m.b - 0.502) * 2.0) * m.a * panelOn;
    }
  }
  float sx = spx.x;
  float yPx = y * rectPx.y;
  float swell = 3.2 * sin(sx * 0.011 + time * 0.85) + 1.8 * sin(sx * 0.027 - time * 1.25) + 1.1 * sin(sx * 0.053 + time * 0.6);
  float linePx = 9.0 + swell + lift * (clamp(vel.y * 0.35 * rectPx.y, -3.0, 5.0) + (hL + hR) * 6.0);
  float lineMask = smoothstep(1.7, 0.2, abs(yPx - linePx));
  float body = smoothstep(linePx - 0.8, linePx + 1.2, yPx);
  if (shoreBottom > 0.5) {
    float fromBottom = rectPx.y - yPx;
    if (fromBottom < 16.0) {
      float swellB = 1.1 * sin(sx * 0.009 - time * 0.55) + 0.6 * sin(sx * 0.023 + time * 0.8) + 0.3 * sin(sx * 0.047 - time * 0.4);
      body *= smoothstep(9.0 + swellB - 1.0, 9.0 + swellB + 1.5, fromBottom);
    }
  }
  float foam = 0.0;
  float belowLine = yPx - linePx;
  if (belowLine > -1.0 && belowLine < 14.0 && body > 0.001) {
    foam = smoothstep(14.0, 0.0, belowLine) * body * (0.45 + 0.55 * noise(vec2(sx * 0.035 + time * 0.4, time * 0.25)));
  }
  float shade = (clamp(dot(LIGHT_DIR, vel) * 12.0, -0.2, 0.2) + glint * 0.5) * lift;
  vec3 c = mix(sea, seaDeep, clamp(y * 0.9 - shade, 0.0, 1.0));
  c += vec3(light * 0.13);
  c = mix(c, vec3(1.0), foam * 0.35);
  c = mix(ground, c, body);
  c = mix(c, line, lineMask);
  c = mix(c, vec3(1.0), clamp(panelRim * 0.85, 0.0, 0.85));
  float outA = max(body, lineMask);
  o = vec4(c * outA, outA);
}`;

// Dedicated minimal shader for section dividers (kind === "rule"): no caustics, no noise, only 2 wave taps.
const SURFACE_RULE_FRAG = `#version 300 es
precision highp float;
in vec2 vUv; in vec2 vScreen; out vec4 o;
uniform sampler2D uVelocity; uniform sampler2D uWave;
uniform vec3 line;
uniform vec2 viewport; uniform vec2 rectPx;
uniform vec2 waveTexel; uniform float time; uniform float lift;
void main(){
  float sx = vScreen.x * viewport.x;
  float yPx = (1.0 - vUv.y) * rectPx.y;
  float swell = 3.2 * sin(sx * 0.011 + time * 0.85) + 1.8 * sin(sx * 0.027 - time * 1.25) + 1.1 * sin(sx * 0.053 + time * 0.6);
  float disp = 0.0;
  if (lift > 0.001) {
    vec2 vel = texture(uVelocity, vScreen).xy * 0.00035;
    float vl = length(vel);
    if (vl > 0.035) vel *= 0.035 / vl;
    float hL = texture(uWave, vScreen - vec2(waveTexel.x, 0.0)).r;
    float hR = texture(uWave, vScreen + vec2(waveTexel.x, 0.0)).r;
    disp = lift * (clamp(vel.y * 14.0, -3.0, 4.0) + (hL + hR) * 6.0);
  }
  float linePx = rectPx.y * 0.5 + swell * 0.75 + disp;
  float lineMask = smoothstep(1.7, 0.2, abs(yPx - linePx));
  o = vec4(line * lineMask, lineMask);
}`;

type FBO = { tex: WebGLTexture; fbo: WebGLFramebuffer; w: number; h: number };
type DoubleFBO = { read: FBO; write: FBO; swap(): void };
type Prog = { p: WebGLProgram; u: Record<string, WebGLUniformLocation | null> };

export class WaterEngine {
  private gl: WebGL2RenderingContext;
  private canvas: HTMLCanvasElement;
  private quad!: WebGLBuffer;
  private vao!: WebGLVertexArrayObject;
  private progs: Record<string, Prog> = {};
  private dummyTex!: WebGLTexture;

  private velocity: DoubleFBO | null = null;
  private pressure: DoubleFBO | null = null;
  private divergence: FBO | null = null;
  private curl: FBO | null = null;
  private fluidReady = false;
  private simW = 0;
  private simH = 0;
  private lastT = 0;

  private wave: DoubleFBO | null = null;
  private waveReady = false;
  private waveW = 0;
  private waveH = 0;
  private waveAcc = 0;

  private causticFbo!: FBO;
  private lastCausticTime = -1;

  private colors: { sea: number[]; seaDeep: number[]; line: number[]; ground: number[] };
  private lensTex: WebGLTexture | null = null;
  private lensRefraction = 28;
  private panelTex: WebGLTexture | null = null;
  /** When the panel's glass first arrived; it fades in over 700ms from then. */
  private panelSince = 0;
  private panelRefraction = 24;

  private vpW = 0;
  private vpH = 0;
  private lastTranslateY = Number.NaN;
  /** How much ripples and flow lift the tide lines (0..1); see the shader's lift. */
  lift = 1;

  over = 0;
  fieldH = 0;
  private fieldW = 0;
  private fieldVh = 0;
  private isTouch = false;

  /**
   * Create an engine on the real canvas directly (no throwaway probe context).
   * Returns null if reduced motion is on, WebGL2 is unavailable, or half-float FBOs aren't supported.
   */
  static create(canvas: HTMLCanvasElement, colors: WaterEngine["colors"]): WaterEngine | null {
    if (typeof window === "undefined") return null;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return null;
    const gl = canvas.getContext("webgl2", {
      alpha: true,
      premultipliedAlpha: true,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: "default",
    });
    if (!gl) return null;
    if (!gl.getExtension("EXT_color_buffer_float")) {
      gl.getExtension("WEBGL_lose_context")?.loseContext();
      return null;
    }
    gl.getExtension("OES_texture_float_linear");
    return new WaterEngine(canvas, gl, colors);
  }

  private constructor(canvas: HTMLCanvasElement, gl: WebGL2RenderingContext, colors: WaterEngine["colors"]) {
    this.gl = gl;
    this.canvas = canvas;
    this.colors = colors;

    this.vao = gl.createVertexArray()!;
    gl.bindVertexArray(this.vao);
    this.quad = gl.createBuffer()!;
    gl.bindBuffer(gl.ARRAY_BUFFER, this.quad);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

    // 1x1 zero texture bound to velocity/wave slots before their respective sims are initialized
    this.dummyTex = gl.createTexture()!;
    gl.bindTexture(gl.TEXTURE_2D, this.dummyTex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([0, 0, 0, 0]));

    // Only compile display + caustic shaders at startup; simulation shaders compile lazily on first use.
    this.progs.caustic = this.program(VERT, CAUSTIC_FS);
    this.progs.surfaceImage = this.program(SURFACE_VERT, SURFACE_IMAGE_FRAG);
    this.progs.surfaceSea = this.program(SURFACE_VERT, SURFACE_SEA_FRAG);
    this.progs.surfaceRule = this.program(SURFACE_VERT, SURFACE_RULE_FRAG);
    this.initDisplayUniforms();

    this.causticFbo = this.createCausticFbo();
    this.resize();
  }

  /** Pre-upload static sampler units & colors once per display program. */
  private initDisplayUniforms() {
    const gl = this.gl;
    const { sea, seaDeep, line, ground } = this.colors;

    const img = this.progs.surfaceImage;
    gl.useProgram(img.p);
    gl.uniform1i(img.u.uVelocity, 0);
    gl.uniform1i(img.u.uImage, 1);
    gl.uniform1i(img.u.uLens, 2);
    gl.uniform1i(img.u.uWave, 4);
    gl.uniform1i(img.u.uCaustic, 5);
    gl.uniform3fv(img.u.line, line);
    gl.uniform1f(img.u.refraction, this.lensRefraction);

    const s = this.progs.surfaceSea;
    gl.useProgram(s.p);
    gl.uniform1i(s.u.uVelocity, 0);
    gl.uniform1i(s.u.uPanel, 3);
    gl.uniform1i(s.u.uWave, 4);
    gl.uniform1i(s.u.uCaustic, 5);
    gl.uniform3fv(s.u.sea, sea);
    gl.uniform3fv(s.u.seaDeep, seaDeep);
    gl.uniform3fv(s.u.line, line);
    gl.uniform3fv(s.u.ground, ground);
    gl.uniform1f(s.u.panelRefraction, this.panelRefraction);

    const r = this.progs.surfaceRule;
    gl.useProgram(r.p);
    gl.uniform1i(r.u.uVelocity, 0);
    gl.uniform1i(r.u.uWave, 4);
    gl.uniform3fv(r.u.line, line);
  }

  private ensureFluid() {
    if (this.fluidReady) return;
    this.fluidReady = true;
    this.progs.splat = this.program(VERT, SPLAT);
    this.progs.advect = this.program(VERT, ADVECT);
    this.progs.curl = this.program(VERT, CURL_FS);
    this.progs.vorticity = this.program(VERT, VORTICITY);
    this.progs.divergence = this.program(VERT, DIVERGENCE);
    this.progs.clear = this.program(VERT, CLEAR);
    this.progs.pressure = this.program(VERT, PRESSURE);
    this.progs.gradient = this.program(VERT, GRADIENT);
    this.allocFluidFbos();
  }

  private ensureWave() {
    if (this.waveReady) return;
    this.waveReady = true;
    this.progs.wave = this.program(VERT, WAVE);
    this.progs.drop = this.program(VERT, DROP);
    this.allocWaveFbos();
  }

  /** Optional idle warm-up for desktop so first mouse move never stalls on shader compile. */
  warmUp() {
    if (!this.isTouch) this.ensureFluid();
    this.ensureWave();
  }

  private program(vs: string, fs: string): Prog {
    const gl = this.gl;
    const compile = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS))
        throw new Error(`shader ${type === gl.VERTEX_SHADER ? "vs" : "fs"}: ${gl.getShaderInfoLog(s) || "no log"} :: ${src.slice(0, 120)}`);
      return s;
    };
    const v = compile(gl.VERTEX_SHADER, vs);
    const f = compile(gl.FRAGMENT_SHADER, fs);
    const p = gl.createProgram()!;
    gl.attachShader(p, v);
    gl.attachShader(p, f);
    gl.bindAttribLocation(p, 0, "aPos");
    gl.linkProgram(p);
    gl.detachShader(p, v);
    gl.detachShader(p, f);
    gl.deleteShader(v);
    gl.deleteShader(f);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p) ?? "link");
    const u: Record<string, WebGLUniformLocation | null> = {};
    const n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS) as number;
    for (let i = 0; i < n; i++) {
      const name = gl.getActiveUniform(p, i)!.name;
      u[name] = gl.getUniformLocation(p, name);
    }
    return { p, u };
  }

  private createCausticFbo(): FBO {
    const gl = this.gl;
    const tex = gl.createTexture()!;
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.REPEAT);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, CAUSTIC_RES, CAUSTIC_RES, 0, gl.RED, gl.UNSIGNED_BYTE, null);
    const fbo = gl.createFramebuffer()!;
    gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
    this.setViewport(CAUSTIC_RES, CAUSTIC_RES);
    gl.clearColor(0, 0, 0, 1);
    gl.clear(gl.COLOR_BUFFER_BIT);
    return { tex, fbo, w: CAUSTIC_RES, h: CAUSTIC_RES };
  }

  private fbo(w: number, h: number, internal: number, format: number): FBO {
    const gl = this.gl;
    const tex = gl.createTexture()!;
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texImage2D(gl.TEXTURE_2D, 0, internal, w, h, 0, format, gl.HALF_FLOAT, null);
    const fbo = gl.createFramebuffer()!;
    gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
    this.setViewport(w, h);
    gl.clearColor(0, 0, 0, 1);
    gl.clear(gl.COLOR_BUFFER_BIT);
    return { tex, fbo, w, h };
  }

  private freeFbo(f: FBO | null | undefined) {
    if (!f) return;
    this.gl.deleteTexture(f.tex);
    this.gl.deleteFramebuffer(f.fbo);
  }

  private freeDouble(d: DoubleFBO | null | undefined) {
    if (!d) return;
    this.freeFbo(d.read);
    this.freeFbo(d.write);
  }

  private double(w: number, h: number, internal: number, format: number): DoubleFBO {
    let a = this.fbo(w, h, internal, format);
    let b = this.fbo(w, h, internal, format);
    return {
      get read() {
        return a;
      },
      get write() {
        return b;
      },
      swap() {
        [a, b] = [b, a];
      },
    } as DoubleFBO;
  }

  private allocFluidFbos() {
    const gl = this.gl;
    this.freeDouble(this.velocity);
    this.freeDouble(this.pressure);
    this.freeFbo(this.divergence);
    this.freeFbo(this.curl);
    this.velocity = this.double(this.simW, this.simH, gl.RG16F, gl.RG);
    this.pressure = this.double(this.simW, this.simH, gl.R16F, gl.RED);
    this.divergence = this.fbo(this.simW, this.simH, gl.R16F, gl.RED);
    this.curl = this.fbo(this.simW, this.simH, gl.R16F, gl.RED);
  }

  private allocWaveFbos() {
    const gl = this.gl;
    this.freeDouble(this.wave);
    this.wave = this.double(this.waveW, this.waveH, gl.RG16F, gl.RG);
  }

  resize() {
    const touch = !window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    this.isTouch = touch;
    const cssW = window.innerWidth;
    const vh = window.innerHeight;
    if (touch && cssW === this.fieldW && this.fieldVh && Math.abs(vh - this.fieldVh) < 160) return; // mobile address bar
    this.fieldW = cssW;
    this.fieldVh = vh;
    // Enough scroll margin above & below to avoid exposing undrawn edges during fast swipes,
    // without doubling the full canvas pixel count.
    this.over = Math.round(vh * (touch ? 0.35 : 0.25));
    this.fieldH = vh + this.over * 2;
    const dpr = Math.min(window.devicePixelRatio || 1, touch ? DPR_CAP_TOUCH : DPR_CAP);
    const w = Math.max(1, Math.round(cssW * dpr));
    const h = Math.max(1, Math.round(this.fieldH * dpr));
    if (this.canvas.width !== w || this.canvas.height !== h) {
      this.canvas.width = w;
      this.canvas.height = h;
      this.canvas.style.height = `${this.fieldH}px`;
      this.lastTranslateY = Number.NaN;
    }

    // Cap the LONG side so portrait phones never allocate oversized FBOs.
    const longSide = Math.max(w, h);
    const simW = Math.max(32, Math.round((w / longSide) * SIM_MAX));
    const simH = Math.max(32, Math.round((h / longSide) * SIM_MAX));
    if (simW !== this.simW || simH !== this.simH) {
      this.simW = simW;
      this.simH = simH;
      if (this.fluidReady) this.allocFluidFbos();
    }

    const waveMax = touch ? WAVE_MAX_TOUCH : WAVE_MAX;
    const waveW = Math.max(48, Math.round((w / longSide) * waveMax));
    const waveH = Math.max(48, Math.round((h / longSide) * waveMax));
    if (waveW !== this.waveW || waveH !== this.waveH) {
      this.waveW = waveW;
      this.waveH = waveH;
      if (this.waveReady) this.allocWaveFbos();
    }
  }

  /** Drop something on the water at (0..1, y from the bottom): rings spread from it. */
  drop(x: number, y: number, amount: number, radius: number) {
    this.ensureWave();
    const gl = this.gl;
    const wave = this.wave!;
    gl.disable(gl.BLEND);
    const u = this.use("drop", false);
    gl.uniform1i(u.uWave, this.bind(0, wave.read.tex));
    gl.uniform2f(u.point, x, y);
    gl.uniform1f(u.amount, amount);
    gl.uniform1f(u.radius, radius);
    gl.uniform1f(u.aspect, this.canvas.width / this.canvas.height);
    this.blit(wave.write);
    wave.swap();
  }

  /** Framerate-independent ripple stepping (120 steps/sec = 2 per 60Hz frame, 1 per 120Hz frame). */
  stepWaves(dt: number) {
    if (!this.waveReady || !this.wave) return;
    this.waveAcc = Math.min(this.waveAcc + Math.min(dt, 0.05), WAVE_STEP * 4);
    if (this.waveAcc < WAVE_STEP) return;
    const gl = this.gl;
    const wave = this.wave;
    gl.disable(gl.BLEND);
    const u = this.use("wave", false);
    gl.uniform2f(u.texel, 1 / this.waveW, 1 / this.waveH);
    gl.uniform1f(u.damping, 0.986);
    this.setViewport(wave.write.w, wave.write.h);
    while (this.waveAcc >= WAVE_STEP) {
      gl.uniform1i(u.uWave, this.bind(0, wave.read.tex));
      gl.bindFramebuffer(gl.FRAMEBUFFER, wave.write.fbo);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      wave.swap();
      this.waveAcc -= WAVE_STEP;
    }
  }

  private setViewport(w: number, h: number) {
    if (this.vpW !== w || this.vpH !== h) {
      this.vpW = w;
      this.vpH = h;
      this.gl.viewport(0, 0, w, h);
    }
  }

  private blit(target: FBO | null) {
    const gl = this.gl;
    if (target) {
      gl.bindFramebuffer(gl.FRAMEBUFFER, target.fbo);
      this.setViewport(target.w, target.h);
    } else {
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      this.setViewport(this.canvas.width, this.canvas.height);
    }
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }

  private use(name: string, setSimTexel = true) {
    const prog = this.progs[name];
    this.gl.useProgram(prog.p);
    if (setSimTexel && prog.u.texel) this.gl.uniform2f(prog.u.texel, 1 / this.simW, 1 / this.simH);
    return prog.u;
  }

  private bind(unit: number, tex: WebGLTexture) {
    const gl = this.gl;
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, tex);
    return unit;
  }

  /** A push of the water at a point (0..1, y from the bottom), with a velocity in px. */
  splat(x: number, y: number, dx: number, dy: number) {
    this.ensureFluid();
    const gl = this.gl;
    const velocity = this.velocity!;
    gl.disable(gl.BLEND);
    const u = this.use("splat", false);
    gl.uniform1i(u.uTarget, this.bind(0, velocity.read.tex));
    gl.uniform1f(u.aspect, this.canvas.width / this.canvas.height);
    gl.uniform2f(u.point, x, y);
    gl.uniform3f(u.color, dx * SPLAT_FORCE, dy * SPLAT_FORCE, 0);
    gl.uniform1f(u.radius, SPLAT_RADIUS);
    this.blit(velocity.write);
    velocity.swap();
  }

  resetClock() {
    this.lastT = 0;
    this.waveAcc = 0;
  }

  /** One fluid simulation step. */
  step(now: number) {
    if (!this.fluidReady || !this.velocity || !this.pressure || !this.divergence || !this.curl) return;
    const gl = this.gl;
    const dt = Math.min(0.033, this.lastT ? Math.max(0.001, (now - this.lastT) / 1000) : 1 / 60);
    this.lastT = now;
    gl.disable(gl.BLEND);

    const velocity = this.velocity;
    const pressure = this.pressure;
    const divergence = this.divergence;
    const curl = this.curl;
    this.setViewport(this.simW, this.simH);

    let u = this.use("curl");
    gl.uniform1i(u.uVelocity, this.bind(0, velocity.read.tex));
    gl.bindFramebuffer(gl.FRAMEBUFFER, curl.fbo);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

    u = this.use("vorticity");
    gl.uniform1i(u.uVelocity, this.bind(0, velocity.read.tex));
    gl.uniform1i(u.uCurl, this.bind(1, curl.tex));
    gl.uniform1f(u.curl, CURL);
    gl.uniform1f(u.dt, dt);
    gl.bindFramebuffer(gl.FRAMEBUFFER, velocity.write.fbo);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    velocity.swap();

    u = this.use("divergence");
    gl.uniform1i(u.uVelocity, this.bind(0, velocity.read.tex));
    gl.bindFramebuffer(gl.FRAMEBUFFER, divergence.fbo);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

    u = this.use("clear", false);
    gl.uniform1i(u.uTexture, this.bind(0, pressure.read.tex));
    gl.uniform1f(u.value, PRESSURE_DECAY);
    gl.bindFramebuffer(gl.FRAMEBUFFER, pressure.write.fbo);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    pressure.swap();

    u = this.use("pressure");
    gl.uniform1i(u.uDivergence, this.bind(0, divergence.tex));
    for (let i = 0; i < PRESSURE_ITERATIONS; i++) {
      gl.uniform1i(u.uPressure, this.bind(1, pressure.read.tex));
      gl.bindFramebuffer(gl.FRAMEBUFFER, pressure.write.fbo);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      pressure.swap();
    }

    u = this.use("gradient");
    gl.uniform1i(u.uPressure, this.bind(0, pressure.read.tex));
    gl.uniform1i(u.uVelocity, this.bind(1, velocity.read.tex));
    gl.bindFramebuffer(gl.FRAMEBUFFER, velocity.write.fbo);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    velocity.swap();

    u = this.use("advect");
    const velUnit = this.bind(0, velocity.read.tex);
    gl.uniform1i(u.uVelocity, velUnit);
    gl.uniform1i(u.uSource, velUnit);
    gl.uniform1f(u.dt, dt);
    gl.uniform1f(u.dissipation, Math.pow(VELOCITY_DISSIPATION, dt * 60));
    gl.bindFramebuffer(gl.FRAMEBUFFER, velocity.write.fbo);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    velocity.swap();
  }

  /** Render the tileable 128x128 caustic light map once per frame. */
  private updateCaustic(time: number) {
    if (time === this.lastCausticTime) return;
    this.lastCausticTime = time;
    const gl = this.gl;
    gl.disable(gl.BLEND);
    const u = this.use("caustic", false);
    gl.uniform1f(u.time, time);
    this.blit(this.causticFbo);
  }

  /** The glass lens's displacement map, drawn by liquidglass.dev's renderLensMap. */
  setLensMap(map: HTMLCanvasElement, refraction: number) {
    const gl = this.gl;
    const tex = this.lensTex ?? gl.createTexture()!;
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, map);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    this.lensTex = tex;
    this.lensRefraction = refraction;
    const img = this.progs.surfaceImage;
    gl.useProgram(img.p);
    gl.uniform1f(img.u.refraction, refraction);
  }

  /** The glass panel's displacement map, sized to the panel. */
  setPanelMap(map: HTMLCanvasElement, refraction: number) {
    const gl = this.gl;
    const tex = this.panelTex ?? gl.createTexture()!;
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, map);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    if (!this.panelTex) this.panelSince = performance.now(); // a resize regenerates the map: no refade
    this.panelTex = tex;
    this.panelRefraction = refraction;
    const s = this.progs.surfaceSea;
    gl.useProgram(s.p);
    gl.uniform1f(s.u.panelRefraction, refraction);
  }

  get hasLens() {
    return !!this.lensTex;
  }

  get hasPanel() {
    return !!this.panelTex;
  }

  /** Anchor the canvas at the current scroll position (write-only; call after DOM reads). */
  syncScrollTransform(scrollY: number) {
    const ty = scrollY - this.over;
    if (ty !== this.lastTranslateY) {
      this.lastTranslateY = ty;
      this.canvas.style.transform = `translate3d(0, ${ty}px, 0)`;
    }
  }

  /**
   * Draw pre-measured visible surfaces (already ordered sea -> others) at their rectangles.
   * `lens` is in CSS px, y from the top.
   */
  render(
    items: MeasuredSurface[],
    vw: number,
    lens?: { x: number; y: number; w: number; h: number; alpha: number },
    time = 0,
    now = performance.now()
  ) {
    const gl = this.gl;
    const vh = this.fieldH;
    const over = this.over;

    let needCaustic = false;
    for (let i = 0; i < items.length; i++) {
      if (items[i].surface.kind !== "rule") {
        needCaustic = true;
        break;
      }
    }
    if (needCaustic) this.updateCaustic(time);

    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    this.setViewport(this.canvas.width, this.canvas.height);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    if (!items.length) return;

    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

    this.bind(0, this.velocity ? this.velocity.read.tex : this.dummyTex);
    this.bind(4, this.wave ? this.wave.read.tex : this.dummyTex);
    this.bind(5, this.causticFbo.tex);

    const waveTexelX = this.waveReady ? 1 / this.waveW : 0;
    const waveTexelY = this.waveReady ? 1 / this.waveH : 0;
    const hasLensNow = !!(this.lensTex && lens && lens.alpha > 0.001);
    this.bind(2, hasLensNow ? this.lensTex! : this.dummyTex);
    this.bind(3, this.panelTex ?? this.dummyTex);

    let activeProg = "";
    for (let i = 0; i < items.length; i++) {
      const { surface: s, rect: r, panelRect: pr } = items[i];
      if (s.kind === "sea") {
        const u = this.progs.surfaceSea.u;
        if (activeProg !== "surfaceSea") {
          activeProg = "surfaceSea";
          gl.useProgram(this.progs.surfaceSea.p);
          gl.uniform2f(u.viewport, vw, vh);
          gl.uniform1f(u.time, time);
          gl.uniform1f(u.lift, this.lift);
          gl.uniform2f(u.waveTexel, waveTexelX, waveTexelY);
        }
        gl.uniform4f(u.rect, r.left / vw, (r.top + over) / vh, r.width / vw, r.height / vh);
        gl.uniform2f(u.rectPx, r.width, r.height);
        gl.uniform1f(u.shoreBottom, s.el.dataset.shore !== "top" ? 1 : 0);
        if (pr && pr.width > 0 && this.panelTex) {
          gl.uniform4f(u.panelRect, pr.left, pr.top + over, pr.width, pr.height);
          gl.uniform1f(u.panelOn, Math.min(1, (now - this.panelSince) / 700));
        } else {
          gl.uniform1f(u.panelOn, 0);
        }
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      } else if (s.kind === "image") {
        if (!s.texture || s.progress <= 0.001) continue;
        const u = this.progs.surfaceImage.u;
        if (activeProg !== "surfaceImage") {
          activeProg = "surfaceImage";
          gl.useProgram(this.progs.surfaceImage.p);
          gl.uniform2f(u.viewport, vw, vh);
          gl.uniform1f(u.lift, this.lift);
          gl.uniform2f(u.waveTexel, waveTexelX, waveTexelY);
          if (hasLensNow && lens) {
            gl.uniform4f(u.lensRect, lens.x, lens.y + over, lens.w, lens.h);
            gl.uniform1f(u.lensAlpha, lens.alpha);
          } else {
            gl.uniform1f(u.lensAlpha, 0);
          }
        }
        gl.uniform4f(u.rect, r.left / vw, (r.top + over) / vh, r.width / vw, r.height / vh);
        gl.uniform2f(u.rectPx, r.width, r.height);
        gl.uniform1f(u.progress, s.progress);
        this.bind(1, s.texture);
        const [tw, th] = s.texSize;
        const ra = r.width / r.height;
        const ta = tw / th;
        const cx = ra < ta ? ra / ta : 1;
        const cy = ra < ta ? 1 : ta / ra;
        gl.uniform2f(u.cover, cx, cy);
        gl.uniform2f(u.coverOffset, (1 - cx) / 2, 0);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      } else {
        const u = this.progs.surfaceRule.u;
        if (activeProg !== "surfaceRule") {
          activeProg = "surfaceRule";
          gl.useProgram(this.progs.surfaceRule.p);
          gl.uniform2f(u.viewport, vw, vh);
          gl.uniform1f(u.time, time);
          gl.uniform1f(u.lift, this.lift);
          gl.uniform2f(u.waveTexel, waveTexelX, waveTexelY);
        }
        gl.uniform4f(u.rect, r.left / vw, (r.top + over) / vh, r.width / vw, r.height / vh);
        gl.uniform2f(u.rectPx, r.width, r.height);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      }
    }
  }

  /** Upload a decoded image (reusing an existing DOM <img> when available) with WebGL2 mipmaps. */
  async texture(src: string, existingImg?: HTMLImageElement | null, maxWidth = 0): Promise<{ tex: WebGLTexture; size: [number, number] }> {
    let img: HTMLImageElement;
    if (existingImg && existingImg.currentSrc && (existingImg.complete || existingImg.src)) {
      img = existingImg;
      if (!img.complete || img.naturalWidth === 0) {
        await img.decode();
      }
    } else {
      img = new Image();
      img.decoding = "async";
      img.src = src;
      await img.decode();
    }

    let source: TexImageSource = img;
    let width = img.naturalWidth;
    let height = img.naturalHeight;
    let bitmap: ImageBitmap | null = null;
    if (maxWidth > 0 && width > maxWidth && typeof createImageBitmap === "function") {
      try {
        bitmap = await createImageBitmap(img, { resizeWidth: maxWidth, resizeQuality: "high" });
        source = bitmap;
        width = bitmap.width;
        height = bitmap.height;
      } catch {
        // Fallback to uploading the full image if createImageBitmap resize isn't supported.
      }
    }

    const gl = this.gl;
    const tex = gl.createTexture()!;
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    bitmap?.close();
    return { tex, size: [width, height] };
  }

  deleteTexture(tex: WebGLTexture | null | undefined) {
    if (tex) this.gl.deleteTexture(tex);
  }

  /** Free GPU resources. The context itself stays alive: the canvas may be reused. */
  destroy() {
    const gl = this.gl;
    this.freeDouble(this.velocity);
    this.freeDouble(this.pressure);
    this.freeFbo(this.divergence);
    this.freeFbo(this.curl);
    this.freeDouble(this.wave);
    this.freeFbo(this.causticFbo);
    this.velocity = this.pressure = this.wave = null;
    this.divergence = this.curl = null;
    if (this.lensTex) gl.deleteTexture(this.lensTex);
    if (this.panelTex) gl.deleteTexture(this.panelTex);
    if (this.dummyTex) gl.deleteTexture(this.dummyTex);
    this.lensTex = this.panelTex = null;
    for (const { p } of Object.values(this.progs)) gl.deleteProgram(p);
    this.progs = {};
    gl.deleteBuffer(this.quad);
    gl.deleteVertexArray(this.vao);
  }
}
