import Link from "next/link";

// The small print: says plainly that the café is made up, and who made it.
export default function Footer() {
  return (
    <footer className="tc-foot">
      <p className="tc-foot-mark">tous côtés</p>
      <div>
        <p>
          <strong>Tous Côtés is not a real café.</strong> It&apos;s a design exploration: a Cubist website for a made-up café and
          jazz bar, designed and built by Ayush Maurya. The menu, the bands and the prices are invented, and nothing here can be
          booked.
        </p>
        <p>
          <Link href="/lab/tous-cotes/how">How it&apos;s made</Link> · <Link href="/">back to Ayush&apos;s portfolio</Link> (or press Esc).
        </p>
      </div>
    </footer>
  );
}
