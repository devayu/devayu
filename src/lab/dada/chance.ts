// Tzara's hat, as a function: the same seed always draws the same slips, so the server and the
// browser agree on the first draw, until the visitor (or a new visit) shakes the hat.

export function dice(seed: number) {
  let a = seed >>> 0 || 1;
  const next = () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  return {
    next,
    range: (lo: number, hi: number) => lo + next() * (hi - lo),
    shuffle: <T,>(arr: readonly T[]) =>
      arr
        .map((v) => [next(), v] as const)
        .sort((x, y) => x[0] - y[0])
        .map((x) => x[1]),
  };
}

/** A fresh seed for a fresh draw (only ever called in the browser, after the first paint). */
export const freshSeed = () => (Date.now() ^ Math.floor(Math.random() * 1e9)) >>> 0;
