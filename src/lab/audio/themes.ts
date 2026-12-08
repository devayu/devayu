import { midi, Theme } from "./sequencer";

// Two original, generative pieces, one per art movement, all on the shared
// transport (104 bpm, sixteenth-note steps). None quotes an existing work;
// each borrows how its movement thought about sound.

/* ——— Bauhaus: a machine of glass and wood. Strict grid, primary intervals,
   a pattern that rotates one step every bar like a Triadic Ballet figure. ——— */

const BAUHAUS_CHORDS = [
  [48, 55, 64, 71], // Cmaj7
  [45, 52, 60, 67], // Am7
  [41, 48, 57, 64], // Fmaj7
  [43, 50, 59, 64], // G6
];

export class BauhausTheme extends Theme {
  protected play(step: number, t: number) {
    const loop = step % 64;
    const bar = Math.floor(loop / 16);
    const s = loop % 16;
    const chord = BAUHAUS_CHORDS[bar];
    // the metronome of the workshop: wood on every beat, a brighter tick on the one
    if (s % 4 === 0) this.block(t, s === 0 ? 0.16 : 0.09, s === 0 ? 1900 : 1500);
    // bass: one note per half bar, nothing more than needed
    if (s === 0 || s === 8) this.bass(midi(chord[0] - 12), t, this.stepDur * 7);
    // the arpeggio: three shapes (triangle, square, circle) rotated by the bar
    const shape = [3, 4, 5][bar % 3];
    if (s % 2 === 0) {
      const idx = (s / 2 + bar) % shape;
      const note = chord[idx % 4] + 12 * Math.floor(idx / 4) + 12;
      this.glass(midi(note), t, s % 8 === 0 ? 0.07 : 0.045);
    }
  }

  private block(t: number, level: number, freq: number) {
    const g = this.env(t, 0.001, level, 0.06);
    this.osc("sine", freq, t, 0.08, g);
    this.osc("square", freq * 0.5, t, 0.02, g);
    g.connect(this.out);
  }

  private bass(freq: number, t: number, dur: number) {
    const g = this.env(t, 0.01, 0.16, dur);
    const f = this.ctx.createBiquadFilter();
    f.type = "lowpass";
    f.frequency.value = 500;
    this.osc("triangle", freq, t, dur + 0.1, g);
    g.connect(f).connect(this.out);
  }

  private glass(freq: number, t: number, level: number) {
    const g = this.env(t, 0.003, level, 0.9);
    this.osc("sine", freq, t, 1, g);
    this.osc("sine", freq * 3, t, 0.25, g, 2);
    g.connect(this.out);
    this.send(g, 0.35);
  }
}

/* ——— Pop Art: a jingle. Four on the floor, handclaps, a bouncing bass and
   one hook repeated like a soup can, its key shifting each pass like a new
   colourway of the same print. ——— */

const POP_CHORDS = [53, 50, 46, 48]; // F, Dm, Bb, C: the doo-wop turn
const POP_HOOK: [number, number][] = [
  // [step, semitones above the root]
  [0, 12], [3, 16], [6, 19], [8, 17], [10, 16], [12, 14], [14, 12],
];

export class PopTheme extends Theme {
  protected play(step: number, t: number) {
    const loop = step % 64;
    const bar = Math.floor(loop / 16);
    const s = loop % 16;
    const pass = Math.floor(step / 64);
    const lift = [0, 2, 5, 0][pass % 4]; // the same print, a new colourway
    const root = POP_CHORDS[bar] + lift;
    if (s % 4 === 0) this.kick(t, 0.5);
    if (s === 4 || s === 12) this.clap(t);
    if (s % 2 === 0) this.hat(t, s % 4 === 2 ? 0.05 : 0.025);
    // octave-bouncing bass on the eighths
    if (s % 2 === 0) this.bass(midi(root - 12 + (s % 4 === 2 ? 12 : 0)), t);
    // chord stabs on the offbeats
    if (s === 6 || s === 14) [0, 4, 7].forEach((i) => this.stab(midi(root + 12 + i), t));
    // the hook, only in the first and third bar: repetition with a gap
    if (bar % 2 === 0) {
      const note = POP_HOOK.find(([at]) => at === s);
      if (note) this.lead(midi(POP_CHORDS[0] + lift + note[1]), t);
    }
  }

  private clap(t: number) {
    for (const dt of [0, 0.011, 0.023]) this.noiseHit(t + dt, "bandpass", 1500, 1.5, 0.12, 0.09);
  }

  private bass(freq: number, t: number) {
    const g = this.env(t, 0.004, 0.13, 0.18);
    const f = this.ctx.createBiquadFilter();
    f.type = "lowpass";
    f.frequency.value = 900;
    this.osc("square", freq, t, 0.22, g);
    g.connect(f).connect(this.out);
  }

  private stab(freq: number, t: number) {
    const g = this.env(t, 0.003, 0.025, 0.16);
    this.osc("sawtooth", freq, t, 0.2, g, 8);
    const f = this.ctx.createBiquadFilter();
    f.type = "lowpass";
    f.frequency.value = 2600;
    g.connect(f).connect(this.out);
  }

  private lead(freq: number, t: number) {
    const g = this.env(t, 0.005, 0.05, 0.28);
    this.osc("square", freq, t, 0.3, g);
    this.osc("square", freq * 2, t, 0.3, g, 6);
    const f = this.ctx.createBiquadFilter();
    f.type = "lowpass";
    f.frequency.value = 3200;
    g.connect(f).connect(this.out);
    this.send(f, 0.2);
  }
}

export const themes = {
  bauhaus: BauhausTheme,
  pop: PopTheme,
};
