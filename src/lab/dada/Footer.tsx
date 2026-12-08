import Link from "next/link";

// The small print. Says plainly that the festival is made up, and who made it.
export default function Footer() {
  return (
    <footer className="hn-foot">
      <p className="hn-foot-mark">Hutnacht</p>
      <div>
        <p>
          <strong>Hutnacht is not a real festival.</strong> It&apos;s a design exploration: a Dada website for a made-up night of
          sound poems and noise, designed and built by Ayush Maurya. The acts, the depot and the tickets are invented, and nothing
          here is for sale.
        </p>
        <p>
          <Link href="/lab/hutnacht/how">How it&apos;s made</Link> · <Link href="/">back to Ayush&apos;s portfolio</Link> (or press Esc).
        </p>
      </div>
    </footer>
  );
}
