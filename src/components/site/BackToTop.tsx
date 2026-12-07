"use client";

// Back to the top on the swell curve, slower for longer pages (0.7 to 1.4s), so the footer
// un-draws and the page slides back up. Focus moves to the main content for keyboards.
// Reduced motion: an instant jump. Without JavaScript the link still goes to #main.
export default function BackToTop({ children }: { children: React.ReactNode }) {
  const go = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const main = document.getElementById("main");
    const from = window.scrollY;
    const land = () => main?.focus({ preventScroll: true });
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || from < 2) {
      window.scrollTo(0, 0);
      land();
      return;
    }
    const duration = Math.min(1400, 700 + from * 0.12);
    const ease = (p: number) => 1 - Math.pow(1 - p, 4);
    const start = performance.now();
    let stop = false;
    const cancel = () => (stop = true);
    window.addEventListener("wheel", cancel, { once: true, passive: true });
    window.addEventListener("touchstart", cancel, { once: true, passive: true });
    const frame = (now: number) => {
      if (stop) return;
      const p = Math.min(1, (now - start) / duration);
      window.scrollTo(0, from * (1 - ease(p)));
      if (p < 1) requestAnimationFrame(frame);
      else {
        window.removeEventListener("wheel", cancel);
        window.removeEventListener("touchstart", cancel);
        land();
      }
    };
    requestAnimationFrame(frame);
  };

  return (
    <a href="#main" className="foot-top-link" onClick={go}>
      {children}
    </a>
  );
}
