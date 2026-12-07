// The water: a small stable-fluids simulation (advection, curl, vorticity,
// divergence, pressure, gradient subtraction) in raw WebGL2, and a display pass
// that draws registered surfaces (the still sea band, project screenshots) at
// their DOM rectangles, displaced by the fluid's velocity. No library.
//
// The canvas never holds text. Every surface has an <img> or a CSS band in the
// DOM underneath it; the engine only exists on fine pointers, without reduced
// motion, with WebGL2 and half-float render targets.

/** image: a screenshot surfacing; sea: a band of still water; rule: only the tide line, as a section divider */
export type SurfaceKind = "image" | "sea" | "rule";

export interface Surface {
  id: number;
  kind: SurfaceKind;
  el: HTMLElement;
  /** 0 = under the water, 1 = fully surfaced. Driven by GSAP. */
  progress: number;
  texture: WebGLTexture | null;
  texSize: [number, number];
  /** A glass panel floating on this sea, drawn here instead of as a page filter. */
  panel?: HTMLElement | null;
}

const SIM = 128; // simulation cells on the short side
const PRESSURE_ITERATIONS = 18;
const VELOCITY_DISSIPATION = 0.985; // per 60Hz frame; normalised by dt
const PRESSURE_DECAY = 0.8;
const CURL = 18;
const SPLAT_RADIUS = 0.0022;
const SPLAT_FORCE = 2600;
const DPR_CAP = 1.5;
/** Phones and tablets draw the water a little softer: smoother, and kinder to the battery. */
const DPR_CAP_TOUCH = 1.25;

const VERT = `#version 300 es
precision highp float;
in vec2 aPos;
out vec2 vUv; out vec2 vL; out vec2 vR; out vec2 vT; out vec2 vB;
uniform vec2 texel;
void main(){
  vUv = aPos*0.5+0.5;
  vL = vUv - vec2(texel.x,0.0); vR = vUv + vec2(texel.x,0.0);
  vT = vUv + vec2(0.0,texel.y); vB = vUv - vec2(0.0,texel.y);
  gl_Position = vec4(aPos,0.0,1.0);
}`;

const SPLAT = `#version 300 es
precision highp float;
in vec2 vUv; out vec4 o;
uniform sampler2D uTarget; uniform float aspect; uniform vec3 color; uniform vec2 point; uniform float radius;
void main(){
  vec2 p = vUv - point; p.x *= aspect;
  vec3 s = exp(-dot(p,p)/radius) * color;
  o = vec4(texture(uTarget,vUv).xyz + s, 1.0);
}`;

const ADVECT = `#version 300 es
precision highp float;
in vec2 vUv; out vec4 o;
uniform sampler2D uVelocity; uniform sampler2D uSource; uniform vec2 texel; uniform float dt; uniform float dissipation;
void main(){
  vec2 coord = vUv - dt * texture(uVelocity,vUv).xy * texel;
  o = dissipation * texture(uSource,coord);
}`;

const CURL_FS = `#version 300 es
precision highp float;
in vec2 vUv; in vec2 vL; in vec2 vR; in vec2 vT; in vec2 vB; out vec4 o;
uniform sampler2D uVelocity;
void main(){
  float L = texture(uVelocity,vL).y; float R = texture(uVelocity,vR).y;
  float T = texture(uVelocity,vT).x; float B = texture(uVelocity,vB).x;
  o = vec4(0.5*(R-L-T+B),0.0,0.0,1.0);
}`;

const VORTICITY = `#version 300 es
precision highp float;
in vec2 vUv; in vec2 vL; in vec2 vR; in vec2 vT; in vec2 vB; out vec4 o;
uniform sampler2D uVelocity; uniform sampler2D uCurl; uniform float curl; uniform float dt;
void main(){
  float L = texture(uCurl,vL).x; float R = texture(uCurl,vR).x;
  float T = texture(uCurl,vT).x; float B = texture(uCurl,vB).x; float C = texture(uCurl,vUv).x;
  vec2 f = 0.5*vec2(abs(T)-abs(B), abs(R)-abs(L));
  f /= length(f)+0.0001; f *= curl*C; f.y *= -1.0;
  vec2 v = texture(uVelocity,vUv).xy + f*dt;
  o = vec4(clamp(v,-1000.0,1000.0),0.0,1.0);
}`;

const DIVERGENCE = `#version 300 es
precision highp float;
in vec2 vUv; in vec2 vL; in vec2 vR; in vec2 vT; in vec2 vB; out vec4 o;
uniform sampler2D uVelocity;
void main(){
  float L = texture(uVelocity,vL).x; float R = texture(uVelocity,vR).x;
  float T = texture(uVelocity,vT).y; float B = texture(uVelocity,vB).y;
  vec2 C = texture(uVelocity,vUv).xy;
  if(vL.x<0.0){L=-C.x;} if(vR.x>1.0){R=-C.x;} if(vT.y>1.0){T=-C.y;} if(vB.y<0.0){B=-C.y;}
  o = vec4(0.5*(R-L+T-B),0.0,0.0,1.0);
}`;

const CLEAR = `#version 300 es
precision highp float;
in vec2 vUv; out vec4 o;
uniform sampler2D uTexture; uniform float value;
void main(){ o = value*texture(uTexture,vUv); }`;

const PRESSURE = `#version 300 es
precision highp float;
in vec2 vUv; in vec2 vL; in vec2 vR; in vec2 vT; in vec2 vB; out vec4 o;
uniform sampler2D uPressure; uniform sampler2D uDivergence;
void main(){
  float L = texture(uPressure,vL).x; float R = texture(uPressure,vR).x;
  float T = texture(uPressure,vT).x; float B = texture(uPressure,vB).x;
  float d = texture(uDivergence,vUv).x;
  o = vec4((L+R+B+T-d)*0.25,0.0,0.0,1.0);
}`;

const GRADIENT = `#version 300 es
precision highp float;
in vec2 vUv; in vec2 vL; in vec2 vR; in vec2 vT; in vec2 vB; out vec4 o;
uniform sampler2D uPressure; uniform sampler2D uVelocity;
void main(){
  float L = texture(uPressure,vL).x; float R = texture(uPressure,vR).x;
  float T = texture(uPressure,vT).x; float B = texture(uPressure,vB).x;
  vec2 v = texture(uVelocity,vUv).xy - vec2(R-L,T-B);
  o = vec4(v,0.0,1.0);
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

// Display: one quad per surface, placed at its DOM rectangle in clip space.
const SURFACE_VERT = `#version 300 es
precision highp float;
in vec2 aPos; out vec2 vUv; out vec2 vScreen;
uniform vec4 rect; // x, y, w, h in 0..1 screen space, y from the top
void main(){
  vUv = aPos*0.5+0.5;
  vec2 s = vec2(rect.x + vUv.x*rect.z, 1.0 - (rect.y + (1.0-vUv.y)*rect.w));
  vScreen = s;
  gl_Position = vec4(s*2.0-1.0,0.0,1.0);
}`;

const SURFACE_FRAG = `#version 300 es
precision highp float;
in vec2 vUv; in vec2 vScreen; out vec4 o;
uniform sampler2D uVelocity; uniform sampler2D uImage;
uniform float kind; uniform float progress; uniform vec2 cover; uniform vec2 coverOffset;
uniform vec3 sea; uniform vec3 seaDeep; uniform vec3 line; uniform vec3 ground;
// the liquid-glass lens (map from liquidglass.dev's renderLensMap: RG bend, B rim light, A shape)
uniform sampler2D uLens; uniform vec4 lensRect; uniform float lensAlpha; uniform float refraction;
uniform vec2 viewport; uniform vec2 rectPx;
// a glass panel on the sea (map from liquidglass.dev's renderLensMap at the panel's size)
uniform sampler2D uPanel; uniform vec4 panelRect; uniform float panelOn; uniform float panelRefraction;
// ripples, caustic light and the living tide line
uniform sampler2D uWave; uniform vec2 waveTexel; uniform float time;
// 0..1: how much passing ripples and the flow lift the tide lines. Eased back in after a page
// change, so the pour hands over to a line that is exactly the swell it landed on.
uniform float lift;
// 1: the sea ends in a flowing edge at the bottom too (a wave, no line); 0: a straight cut
// (the footer's sea, which runs to the end of the page)
uniform float shoreBottom;
// light patterns like sun on a pool floor: a slow, tileable iteration (after joltz0r's water caustics)
float caustic(vec2 p, float t){
  p = mod(p, 6.28318) - 250.0;
  vec2 i = p; float c = 1.0; float inten = 0.005;
  for (int n = 0; n < 4; n++) {
    float tt = t * (1.0 - (3.5 / float(n + 1)));
    i = p + vec2(cos(tt - i.x) + sin(tt + i.y), sin(tt - i.y) + cos(tt + i.x));
    c += 1.0 / length(vec2(p.x / (sin(i.x + tt) / inten), p.y / (cos(i.y + tt) / inten)));
  }
  c /= 4.0;
  c = 1.17 - pow(c, 1.4);
  return clamp(pow(abs(c), 8.0), 0.0, 1.0);
}
float hash(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
float noise(vec2 p){ vec2 i=floor(p); vec2 f=fract(p); f=f*f*(3.0-2.0*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x), mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x), f.y); }
void main(){
  // displacement in uv units, capped so the water bends things and never tears them
  vec2 vel = texture(uVelocity, vScreen).xy * 0.00035;
  float vl = length(vel);
  if (vl > 0.035) vel *= 0.035 / vl;
  // the ripple field's slope here: rings bend what is under them and catch the light
  float hL = texture(uWave, vScreen - vec2(waveTexel.x, 0.0)).r;
  float hR = texture(uWave, vScreen + vec2(waveTexel.x, 0.0)).r;
  float hB = texture(uWave, vScreen - vec2(0.0, waveTexel.y)).r;
  float hT = texture(uWave, vScreen + vec2(0.0, waveTexel.y)).r;
  vec2 slope = clamp(vec2(hR - hL, hT - hB), vec2(-1.0), vec2(1.0));
  float glint = clamp(dot(slope, normalize(vec2(-0.6, 0.8))) * 1.6, -0.25, 0.35);
  vec2 spxAll = vec2(vScreen.x, 1.0 - vScreen.y) * viewport;
  float light = caustic(spxAll / 210.0 + slope * 0.8 * lift, time * 0.32);
  if(kind < 0.5){
    // a screenshot surfacing: the water line rises through the frame from the
    // bottom with a turbulent edge, and the image stays displaced by the flow.
    // texture rows run top-down (no flip on upload), so sample with y from the top
    vec2 px = vec2(vScreen.x, 1.0 - vScreen.y) * viewport;
    vec2 lp = (px - lensRect.xy) / lensRect.zw;
    vec2 lensOff = vec2(0.0);
    float rimLight = 0.0;
    if (lensAlpha > 0.001 && lp.x >= 0.0 && lp.y >= 0.0 && lp.x <= 1.0 && lp.y <= 1.0) {
      vec4 m = texture(uLens, lp);
      float k = m.a * lensAlpha;
      vec2 bend = (m.rg - 0.5) * 2.0 * refraction;              // px, towards the centre at the rim
      vec2 zoom = (lensRect.xy + lensRect.zw * 0.5 - px) * 0.16; // a gentle magnification inside
      lensOff = (bend + zoom) * k / rectPx;
      rimLight = max(0.0, (m.b - 0.502) * 2.0) * k; // B is centred on 128: above it is light
    }
    vec2 uv = (vec2(vUv.x, 1.0 - vUv.y) + lensOff) * cover + coverOffset - vec2(vel.x, -vel.y) - vec2(slope.x, -slope.y) * 0.012;
    vec3 img = texture(uImage, uv).rgb;
    img += vec3(max(glint, 0.0) * 0.35 + light * 0.05);
    img = mix(img, vec3(1.0), clamp(rimLight * 0.75, 0.0, 0.7));
    float edge = (1.0 - vUv.y) * 0.78 + noise(vUv*vec2(6.0,3.0) + vel*40.0) * 0.22;
    float t = progress * 1.12;
    float a = smoothstep(edge - 0.05, edge + 0.0, t);
    float rim = smoothstep(edge - 0.09, edge - 0.05, t) - a;
    vec3 c = mix(img, line, clamp(rim,0.0,1.0) * 0.9);
    o = vec4(c, max(a, rim*0.9));
  } else if (kind > 1.5) {
    // a section divider: the same living tide line as the sea's shore, alone, across the strip's middle
    float sx = vScreen.x * viewport.x;
    float yPx = (1.0 - vUv.y) * rectPx.y;
    float swell = 3.2 * sin(sx * 0.011 + time * 0.85) + 1.8 * sin(sx * 0.027 - time * 1.25) + 1.1 * sin(sx * 0.053 + time * 0.6);
    float linePx = rectPx.y * 0.5 + swell * 0.75 + lift * (clamp(vel.y * 14.0, -3.0, 4.0) + (hL + hR) * 6.0);
    float lineMask = smoothstep(1.7, 0.2, abs(yPx - linePx));
    o = vec4(line, lineMask);
  } else {
    // the still sea band: sounding-blue water line at the top, the body
    // shaded by the flow, quiet unless the pointer moves through it.
    float y = 1.0 - vUv.y;
    float panelRim = 0.0;
    // panelOn eases 0..1 when the glass's map first arrives, so the panel fades in, never pops
    if (panelOn > 0.001) {
      vec2 spx = vec2(vScreen.x, 1.0 - vScreen.y) * viewport;
      vec2 pp = (spx - panelRect.xy) / panelRect.zw;
      if (pp.x >= 0.0 && pp.y >= 0.0 && pp.x <= 1.0 && pp.y <= 1.0) {
        vec4 m = texture(uPanel, pp);
        vec2 bend = (m.rg - 0.5) * 2.0 * panelRefraction * m.a * panelOn; // px, the glass bends the water under its rim
        y += bend.y / rectPx.y;
        vel = texture(uVelocity, vScreen + vec2(bend.x, -bend.y) / viewport).xy * 0.00035;
        panelRim = max(0.0, (m.b - 0.502) * 2.0) * m.a * panelOn;
      }
    }
    // the tide line breathes: two slow swells along the shore, lifted by passing ripples
    float sx = vScreen.x * viewport.x;
    float yPx = y * rectPx.y;
    float swell = 3.2 * sin(sx * 0.011 + time * 0.85) + 1.8 * sin(sx * 0.027 - time * 1.25) + 1.1 * sin(sx * 0.053 + time * 0.6);
    float linePx = 9.0 + swell + lift * (clamp(vel.y * 0.35 * rectPx.y, -3.0, 5.0) + (hL + hR) * 6.0);
    float lineMask = smoothstep(1.7, 0.2, abs(yPx - linePx));
    float body = smoothstep(linePx - 0.8, linePx + 1.2, yPx);
    // the far shore: the water ends in its own slow swell, softly, with no line
    float fromBottom = rectPx.y - yPx;
    // close to straight: a slight drift, not a wave
    float swellB = 1.1 * sin(sx * 0.009 - time * 0.55) + 0.6 * sin(sx * 0.023 + time * 0.8) + 0.3 * sin(sx * 0.047 - time * 0.4);
    body *= mix(1.0, smoothstep(9.0 + swellB - 1.0, 9.0 + swellB + 1.5, fromBottom), shoreBottom);
    // foam just under the line, broken up along the shore
    float foam = smoothstep(14.0, 0.0, yPx - linePx) * body * (0.45 + 0.55 * noise(vec2(sx * 0.035 + time * 0.4, time * 0.25)));
    // light catching the moving surface: a gentle sheen, never a hole
    // ripples and flow shade the water; like the tide line's lift, they ease back in after a pour
    float shade = (clamp(dot(normalize(vec2(-0.6,0.8)), vel) * 12.0, -0.2, 0.2) + glint * 0.5) * lift;
    vec3 c = mix(sea, seaDeep, clamp(y*0.9 - shade, 0.0, 1.0));
    c += vec3(light * 0.13);
    c = mix(c, vec3(1.0), foam * 0.35);
    c = mix(ground, c, body);
    c = mix(c, line, lineMask);
    c = mix(c, vec3(1.0), clamp(panelRim * 0.85, 0.0, 0.85));
    o = vec4(c, max(body, lineMask));
  }
}`;

type FBO = { tex: WebGLTexture; fbo: WebGLFramebuffer; w: number; h: number };
type DoubleFBO = { read: FBO; write: FBO; swap(): void };

export class WaterEngine {
  private gl: WebGL2RenderingContext;
  private canvas: HTMLCanvasElement;
  private quad!: WebGLBuffer;
  private progs: Record<string, { p: WebGLProgram; u: Record<string, WebGLUniformLocation | null> }> = {};
  private velocity!: DoubleFBO;
  private pressure!: DoubleFBO;
  private divergence!: FBO;
  private curl!: FBO;
  private simW = 0;
  private simH = 0;
  private lastT = 0;
  private colors: { sea: number[]; seaDeep: number[]; line: number[]; ground: number[] };
  private wave!: DoubleFBO;
  private waveW = 0;
  private waveH = 0;
  private lensTex: WebGLTexture | null = null;

  private lensRefraction = 28;
  /** How much ripples and flow lift the tide lines (0..1); see the shader's lift. */
  lift = 1;

  static capable(): boolean {
    if (typeof window === "undefined") return false;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
    const c = document.createElement("canvas");
    const gl = c.getContext("webgl2");
    const ok = !!gl && !!gl.getExtension("EXT_color_buffer_float");
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
    return ok;
  }

  constructor(canvas: HTMLCanvasElement, colors: WaterEngine["colors"]) {
    const gl = canvas.getContext("webgl2", { alpha: true, premultipliedAlpha: false, antialias: false, depth: false, stencil: false });
    if (!gl) throw new Error("webgl2 unavailable");
    gl.getExtension("EXT_color_buffer_float");
    gl.getExtension("OES_texture_float_linear");
    this.gl = gl;
    this.canvas = canvas;
    this.colors = colors;
    this.quad = gl.createBuffer()!;
    gl.bindBuffer(gl.ARRAY_BUFFER, this.quad);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    this.progs.splat = this.program(VERT, SPLAT);
    this.progs.advect = this.program(VERT, ADVECT);
    this.progs.curl = this.program(VERT, CURL_FS);
    this.progs.vorticity = this.program(VERT, VORTICITY);
    this.progs.divergence = this.program(VERT, DIVERGENCE);
    this.progs.clear = this.program(VERT, CLEAR);
    this.progs.pressure = this.program(VERT, PRESSURE);
    this.progs.gradient = this.program(VERT, GRADIENT);
    this.progs.surface = this.program(SURFACE_VERT, SURFACE_FRAG);
    this.progs.wave = this.program(VERT, WAVE);
    this.progs.drop = this.program(VERT, DROP);
    this.resize();
  }

  private program(vs: string, fs: string) {
    const gl = this.gl;
    const compile = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS))
        throw new Error(`shader ${type === gl.VERTEX_SHADER ? "vs" : "fs"}: ${gl.getShaderInfoLog(s) || "no log"} :: ${src.slice(0, 120)}`);
      return s;
    };
    const p = gl.createProgram()!;
    gl.attachShader(p, compile(gl.VERTEX_SHADER, vs));
    gl.attachShader(p, compile(gl.FRAGMENT_SHADER, fs));
    gl.bindAttribLocation(p, 0, "aPos");
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p) ?? "link");
    const u: Record<string, WebGLUniformLocation | null> = {};
    const n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS) as number;
    for (let i = 0; i < n; i++) {
      const name = gl.getActiveUniform(p, i)!.name;
      u[name] = gl.getUniformLocation(p, name);
    }
    return { p, u };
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
    gl.viewport(0, 0, w, h);
    gl.clearColor(0, 0, 0, 1);
    gl.clear(gl.COLOR_BUFFER_BIT);
    return { tex, fbo, w, h };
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

  /**
   * The field the canvas covers: the screen plus half a screen above and below. The canvas lives
   * in the page (not fixed to the screen), so the browser scrolls it with the content on its own
   * fast path, and water and content can never drift apart between frames; each frame re-anchors
   * it at the scroll position. The margins mean a fast swipe never uncovers an undrawn edge.
   * On phones the address bar sliding in and out changes the screen height; that is ignored.
   */
  over = 0;
  fieldH = 0;
  private fieldW = 0;
  private fieldVh = 0;

  resize() {
    const gl = this.gl;
    const touch = !window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const cssW = window.innerWidth;
    const vh = window.innerHeight;
    if (touch && cssW === this.fieldW && this.fieldVh && Math.abs(vh - this.fieldVh) < 160) return; // the address bar
    this.fieldW = cssW;
    this.fieldVh = vh;
    this.over = Math.round(vh * 0.5);
    this.fieldH = vh + this.over * 2;
    const dpr = Math.min(window.devicePixelRatio || 1, touch ? DPR_CAP_TOUCH : DPR_CAP);
    const w = Math.round(cssW * dpr);
    const h = Math.round(this.fieldH * dpr);
    this.canvas.width = w;
    this.canvas.height = h;
    this.canvas.style.height = `${this.fieldH}px`;
    const aspect = w / h;
    const simW = aspect >= 1 ? Math.round(SIM * aspect) : SIM;
    const simH = aspect >= 1 ? SIM : Math.round(SIM / aspect);
    if (simW === this.simW && simH === this.simH) return;
    this.simW = simW;
    this.simH = simH;
    this.velocity = this.double(simW, simH, gl.RG16F, gl.RG);
    this.pressure = this.double(simW, simH, gl.R16F, gl.RED);
    this.divergence = this.fbo(simW, simH, gl.R16F, gl.RED);
    this.curl = this.fbo(simW, simH, gl.R16F, gl.RED);
    // ripples need finer cells than the flow to read as rings
    const WAVE_CELLS = 220;
    this.waveW = aspect >= 1 ? Math.round(WAVE_CELLS * aspect) : WAVE_CELLS;
    this.waveH = aspect >= 1 ? WAVE_CELLS : Math.round(WAVE_CELLS / aspect);
    this.wave = this.double(this.waveW, this.waveH, gl.RG16F, gl.RG);
  }

  /** Drop something on the water at (0..1, y from the bottom): rings spread from it. */
  drop(x: number, y: number, amount: number, radius: number) {
    const gl = this.gl;
    const u = this.use("drop");
    gl.uniform1i(u.uWave, this.bind(0, this.wave.read.tex));
    gl.uniform2f(u.point, x, y);
    gl.uniform1f(u.amount, amount);
    gl.uniform1f(u.radius, radius);
    gl.uniform1f(u.aspect, this.canvas.width / this.canvas.height);
    this.blit(this.wave.write);
    this.wave.swap();
  }

  /** Let the rings travel: two cells per frame, fading as they go. */
  stepWaves() {
    const gl = this.gl;
    gl.disable(gl.BLEND);
    const u = this.use("wave");
    gl.uniform2f(u.texel, 1 / this.waveW, 1 / this.waveH);
    gl.uniform1f(u.damping, 0.986);
    for (let i = 0; i < 2; i++) {
      gl.uniform1i(u.uWave, this.bind(0, this.wave.read.tex));
      this.blit(this.wave.write);
      this.wave.swap();
    }
  }

  private blit(target: FBO | null) {
    const gl = this.gl;
    if (target) {
      gl.bindFramebuffer(gl.FRAMEBUFFER, target.fbo);
      gl.viewport(0, 0, target.w, target.h);
    } else {
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.viewport(0, 0, this.canvas.width, this.canvas.height);
    }
    gl.bindBuffer(gl.ARRAY_BUFFER, this.quad);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }

  private use(name: string) {
    const prog = this.progs[name];
    this.gl.useProgram(prog.p);
    const t = prog.u.texel;
    if (t) this.gl.uniform2f(t, 1 / this.simW, 1 / this.simH);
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
    const gl = this.gl;
    const u = this.use("splat");
    gl.uniform1i(u.uTarget, this.bind(0, this.velocity.read.tex));
    gl.uniform1f(u.aspect, this.canvas.width / this.canvas.height);
    gl.uniform2f(u.point, x, y);
    gl.uniform3f(u.color, dx * SPLAT_FORCE, dy * SPLAT_FORCE, 0);
    gl.uniform1f(u.radius, SPLAT_RADIUS);
    this.blit(this.velocity.write);
    this.velocity.swap();
  }

  /** One simulation step. Returns the largest velocity left, so the loop can stop when still. */
  step(now: number) {
    const gl = this.gl;
    const dt = Math.min(0.033, this.lastT ? (now - this.lastT) / 1000 : 1 / 60);
    this.lastT = now;
    gl.disable(gl.BLEND);

    let u = this.use("curl");
    gl.uniform1i(u.uVelocity, this.bind(0, this.velocity.read.tex));
    this.blit(this.curl);

    u = this.use("vorticity");
    gl.uniform1i(u.uVelocity, this.bind(0, this.velocity.read.tex));
    gl.uniform1i(u.uCurl, this.bind(1, this.curl.tex));
    gl.uniform1f(u.curl, CURL);
    gl.uniform1f(u.dt, dt);
    this.blit(this.velocity.write);
    this.velocity.swap();

    u = this.use("divergence");
    gl.uniform1i(u.uVelocity, this.bind(0, this.velocity.read.tex));
    this.blit(this.divergence);

    u = this.use("clear");
    gl.uniform1i(u.uTexture, this.bind(0, this.pressure.read.tex));
    gl.uniform1f(u.value, PRESSURE_DECAY);
    this.blit(this.pressure.write);
    this.pressure.swap();

    u = this.use("pressure");
    gl.uniform1i(u.uDivergence, this.bind(0, this.divergence.tex));
    for (let i = 0; i < PRESSURE_ITERATIONS; i++) {
      gl.uniform1i(u.uPressure, this.bind(1, this.pressure.read.tex));
      this.blit(this.pressure.write);
      this.pressure.swap();
    }

    u = this.use("gradient");
    gl.uniform1i(u.uPressure, this.bind(0, this.pressure.read.tex));
    gl.uniform1i(u.uVelocity, this.bind(1, this.velocity.read.tex));
    this.blit(this.velocity.write);
    this.velocity.swap();

    u = this.use("advect");
    gl.uniform1i(u.uVelocity, this.bind(0, this.velocity.read.tex));
    gl.uniform1i(u.uSource, this.bind(0, this.velocity.read.tex));
    gl.uniform1f(u.dt, dt);
    // the same decay at 60Hz and 120Hz
    gl.uniform1f(u.dissipation, Math.pow(VELOCITY_DISSIPATION, dt * 60));
    this.blit(this.velocity.write);
    this.velocity.swap();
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
  }

  private panelTex: WebGLTexture | null = null;
  /** When the panel's glass first arrived; it fades in over 700ms from then. */
  private panelSince = 0;
  private panelRefraction = 24;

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
  }

  get hasLens() {
    return !!this.lensTex;
  }

  /** Draw every visible surface at its rectangle; `lens` is in CSS px, y from the top. */
  render(surfaces: Surface[], lens?: { x: number; y: number; w: number; h: number; alpha: number }, time = 0) {
    const gl = this.gl;
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, this.canvas.width, this.canvas.height);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    const u = this.use("surface");
    gl.uniform1f(u.lift, this.lift);
    const { sea, seaDeep, line, ground } = this.colors;
    gl.uniform3fv(u.sea, sea);
    gl.uniform3fv(u.seaDeep, seaDeep);
    gl.uniform3fv(u.line, line);
    gl.uniform3fv(u.ground, ground);
    gl.uniform1i(u.uVelocity, this.bind(0, this.velocity.read.tex));
    // the field: the screen plus its margins; anchored at the scroll position for this frame
    const vw = window.innerWidth;
    const vh = this.fieldH;
    const over = this.over;
    this.canvas.style.transform = `translate3d(0, ${window.scrollY - over}px, 0)`;
    gl.uniform2f(u.viewport, vw, vh);
    gl.uniform1f(u.time, time);
    gl.uniform1i(u.uWave, this.bind(4, this.wave.read.tex));
    gl.uniform2f(u.waveTexel, 1 / this.waveW, 1 / this.waveH);
    gl.uniform1f(u.refraction, this.lensRefraction);
    if (this.lensTex && lens && lens.alpha > 0.001) {
      gl.uniform1i(u.uLens, this.bind(2, this.lensTex));
      gl.uniform4f(u.lensRect, lens.x, lens.y + over, lens.w, lens.h);
      gl.uniform1f(u.lensAlpha, lens.alpha);
    } else {
      gl.uniform1f(u.lensAlpha, 0);
    }
    // still water first, then whatever surfaces through it
    const ordered = [...surfaces].sort((a, b) => (a.kind === b.kind ? 0 : a.kind === "sea" ? -1 : 1));
    for (const s of ordered) {
      const r = s.el.getBoundingClientRect();
      if (r.bottom < -over || r.top > vh - over || r.width === 0) continue;
      if (s.kind === "image" && (!s.texture || s.progress <= 0.001)) continue;
      gl.uniform4f(u.rect, r.left / vw, (r.top + over) / vh, r.width / vw, r.height / vh);
      gl.uniform2f(u.rectPx, r.width, r.height);
      gl.uniform1f(u.kind, s.kind === "image" ? 0 : s.kind === "sea" ? 1 : 2);
      gl.uniform1f(u.shoreBottom, s.kind === "sea" && s.el.dataset.shore !== "top" ? 1 : 0);
      const pr = s.kind === "sea" && s.panel && this.panelTex ? s.panel.getBoundingClientRect() : null;
      if (pr && pr.width > 0) {
        gl.uniform1i(u.uPanel, this.bind(3, this.panelTex!));
        gl.uniform4f(u.panelRect, pr.left, pr.top + over, pr.width, pr.height);
        gl.uniform1f(u.panelRefraction, this.panelRefraction);
        gl.uniform1f(u.panelOn, Math.min(1, (performance.now() - this.panelSince) / 700));
      } else {
        gl.uniform1f(u.panelOn, 0);
      }
      gl.uniform1f(u.progress, s.progress);
      if (s.texture) {
        gl.uniform1i(u.uImage, this.bind(1, s.texture));
        // object-fit: cover, anchored to the top (screenshots read from the top)
        const [tw, th] = s.texSize;
        const ra = r.width / r.height;
        const ta = tw / th;
        const cx = ra < ta ? ra / ta : 1;
        const cy = ra < ta ? 1 : ta / ra;
        gl.uniform2f(u.cover, cx, cy);
        gl.uniform2f(u.coverOffset, (1 - cx) / 2, 0);
      }
      this.blit(null);
    }
  }

  async texture(src: string): Promise<{ tex: WebGLTexture; size: [number, number] }> {
    const img = new Image();
    img.decoding = "async";
    img.src = src;
    await img.decode();
    const gl = this.gl;
    const tex = gl.createTexture()!;
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    return { tex, size: [img.naturalWidth, img.naturalHeight] };
  }

  /** Free GPU resources. The context itself stays alive: the canvas may be reused. */
  destroy() {
    const gl = this.gl;
    for (const f of [this.velocity?.read, this.velocity?.write, this.pressure?.read, this.pressure?.write, this.divergence, this.curl, this.wave?.read, this.wave?.write]) {
      if (!f) continue;
      gl.deleteTexture(f.tex);
      gl.deleteFramebuffer(f.fbo);
    }
    for (const { p } of Object.values(this.progs)) gl.deleteProgram(p);
    gl.deleteBuffer(this.quad);
  }
}
