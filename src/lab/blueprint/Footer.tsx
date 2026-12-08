import Link from "next/link";

// The small print: says plainly that the building is made up, and who drew it.
export default function Footer() {
  return (
    <footer className="st-foot">
      <p className="st-foot-mark">the Slow Turn</p>
      <div>
        <p>
          <strong>The Slow Turn is not a real building.</strong> It&apos;s a design exploration: a drawing set for a made-up tower,
          explained in small words the way Thing Explainer explains things, designed and built by Ayush Maurya. Every floor, part and
          measurement is invented, and nothing here can be visited.
        </p>
        <p>
          <Link href="/lab/slow-turn/how">How it&apos;s made</Link> · <Link href="/">back to Ayush&apos;s portfolio</Link> (or press Esc).
        </p>
      </div>
    </footer>
  );
}
