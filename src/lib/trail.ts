// Where the visitor has been on this site, this visit: a stack of paths kept in sessionStorage,
// so a room's "back" can go to the page they actually came from. Moving to the page just below the
// top of the stack counts as going back (it pops), so back, back never ping-pongs between two pages.

const KEY = "devayu-trail";

function read(): string[] {
  try {
    const v = JSON.parse(sessionStorage.getItem(KEY) || "[]");
    return Array.isArray(v) ? v.filter((x) => typeof x === "string") : [];
  } catch {
    return [];
  }
}

function write(t: string[]) {
  try {
    sessionStorage.setItem(KEY, JSON.stringify(t.slice(-30)));
  } catch {
    /* private mode: no trail, back falls back to its default */
  }
}

/** Record that the visitor is now on `path`. */
export function visit(path: string) {
  const t = read();
  if (t[t.length - 1] === path) return;
  if (t[t.length - 2] === path) t.pop();
  else t.push(path);
  write(t);
}

/** The page before this one, if the visitor came from somewhere on this site. */
export function previous(here: string): string | null {
  const t = read();
  if (t[t.length - 1] !== here) return null;
  return t[t.length - 2] ?? null;
}
