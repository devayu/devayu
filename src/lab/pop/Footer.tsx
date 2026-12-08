import Link from "next/link";

// The small print. Says plainly that the brand is made up, and who made it.
export default function Footer() {
  return (
    <footer className="pp-foot">
      <p className="pp-foot-logo" aria-hidden>
        Fizzerama!
      </p>
      <div className="pp-foot-fine">
        <p>
          <strong>Fizzerama! is not a real drink.</strong> It&apos;s a design exploration: a Pop Art website for a made-up
          soda brand, designed and built by Ayush Maurya. The flavours, the packs and the prices are all invented, and
          nothing here is for sale.
        </p>
        <p>
          <Link href="/">Back to Ayush&apos;s portfolio</Link> (or press Esc).
        </p>
      </div>
    </footer>
  );
}
