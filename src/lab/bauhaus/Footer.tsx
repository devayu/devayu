import Link from "next/link";

// The small print: says plainly that the company is made up, and who made it.
export default function Footer() {
  return (
    <footer className="tb-foot">
      <span className="tb-foot-bar" aria-hidden />
      <div>
        <p className="tb-foot-mark">teilbar</p>
        <p>
          <strong>teilbar is not a real company.</strong> It&apos;s a design exploration: a website for a made-up furniture maker,
          built the way the Bauhaus built, designed and made by Ayush Maurya. The parts, finishes and prices are invented, and
          nothing here is for sale.
        </p>
        <p>
          <Link href="/lab/teilbar/how">How it&apos;s made</Link> · <Link href="/">back to Ayush&apos;s portfolio</Link> (or press
          Esc).
        </p>
      </div>
    </footer>
  );
}
