import Link from "next/link";

// The footer a furniture shop ends on: link columns, the guarantees, the small print and the
// company line. It says plainly that the company is made up, and who made it.
export default function Footer({ here = "shop" }: { here?: "shop" | "how" }) {
  const shop = here === "shop" ? "" : "/lab/plainly";
  return (
    <footer className="pl-foot">
      <div className="pl-foot-top">
        <p className="pl-foot-mark" aria-hidden>
          plainly
        </p>
        <nav className="pl-foot-cols" aria-label="Footer">
          <div>
            <h2>shop</h2>
            <ul>
              <li>
                <a href={`${shop}#catalogue`}>the catalogue</a>
              </li>
              <li>
                <a href={`${shop}#chair`}>build a chair</a>
              </li>
              <li>
                <a href={`${shop}#room`}>one room, furnished</a>
              </li>
            </ul>
          </div>
          <div>
            <h2>help</h2>
            <ul>
              <li>
                <a href={`${shop}#samples`}>free samples</a>
              </li>
              <li>
                <a href={`${shop}#showrooms`}>showrooms</a>
              </li>
              <li>
                <a href={`${shop}#faq`}>questions</a>
              </li>
            </ul>
          </div>
          <div>
            <h2>about</h2>
            <ul>
              <li>
                <Link href="/lab/plainly/how">how it&apos;s made</Link>
              </li>
              <li>
                <a href={`${shop}#reviews`}>reviews</a>
              </li>
              <li>
                <Link href="/">ayush&apos;s portfolio</Link>
              </li>
            </ul>
          </div>
        </nav>
      </div>
      <div className="pl-foot-fine">
        <p>
          <strong>plainly is not a real company.</strong> It&apos;s a design exploration: a website for a made-up maker of
          everyday things, in the language of the Bauhaus, designed and built by Ayush Maurya. The products, prices, reviews,
          papers and showrooms are all invented, and nothing here is for sale.
        </p>
        <p>
          © 2026 plainly werkstätten, a made-up company. <Link href="/">back to Ayush&apos;s portfolio</Link> (or press Esc).
        </p>
      </div>
    </footer>
  );
}
