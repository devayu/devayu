import Link from "next/link";

// The footer a drinks brand's site ends on: link columns, the small print with its asterisk, the
// company line. It says plainly that the brand is made up, and who made it.
export default function Footer({ here = "shop" }: { here?: "shop" | "how" }) {
  const shop = here === "shop" ? "" : "/lab/fizzerama";
  return (
    <footer className="pp-foot">
      <div className="pp-foot-top">
        <p className="pp-foot-logo" aria-hidden>
          Fizzerama!
        </p>
        <nav className="pp-foot-cols" aria-label="Footer">
          <div>
            <h2>Shop</h2>
            <ul>
              <li>
                <a href={`${shop}#packs`}>Variety packs</a>
              </li>
              <li>
                <a href={`${shop}#flavours`}>Flavours</a>
              </li>
              <li>
                <a href={`${shop}#build`}>Mix your own six</a>
              </li>
            </ul>
          </div>
          <div>
            <h2>Learn</h2>
            <ul>
              <li>
                <Link href="/lab/fizzerama/how">How it&apos;s made</Link>
              </li>
              <li>
                <a href={`${shop}#reviews`}>Reviews</a>
              </li>
              <li>
                <a href={`${shop}#ads`}>Our ads</a>
              </li>
            </ul>
          </div>
          <div>
            <h2>Help</h2>
            <ul>
              <li>
                <a href={`${shop}#find`}>Find a store</a>
              </li>
              <li>
                <a href={`${shop}#faq`}>Questions</a>
              </li>
              <li>
                <Link href="/">Ayush&apos;s portfolio</Link>
              </li>
            </ul>
          </div>
        </nav>
      </div>
      <div className="pp-foot-fine">
        <p>
          <strong>Fizzerama! is not a real drink.</strong> It&apos;s a design exploration: a Pop Art website for a made-up soda
          brand, designed and built by Ayush Maurya. The flavours, packs, prices, reviews, papers and shops are all invented,
          and nothing here is for sale.
        </p>
        <p>*Free shipping on orders over $30, in a country that doesn&apos;t exist either.</p>
        <p>
          © 2026 Fizzerama! Soda Co., a made-up company. <Link href="/">Back to Ayush&apos;s portfolio</Link> (or press Esc).
        </p>
      </div>
    </footer>
  );
}
