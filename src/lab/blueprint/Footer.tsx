import Link from "next/link";

// The footer a new building's site ends on: the show home and sales line, the house pages and the
// small print every such site carries (drawings not photos, sizes approximate, prices may change,
// not an offer). It says plainly that the building is made up, and who drew it.
export default function Footer({ here = "set" }: { here?: "set" | "how" }) {
  const home = here === "set" ? "" : "/lab/slow-turn";
  return (
    <footer className="st-foot">
      <div className="st-foot-top">
        <p className="st-foot-mark">the Slow Turn</p>
        <nav className="st-foot-cols" aria-label="Footer">
          <div>
            <h2>show home</h2>
            <ul>
              <li>Northbank, floor 20</li>
              <li>thu–sun, 10.00–18.00</li>
              <li>020 4567 1045</li>
            </ul>
          </div>
          <div>
            <h2>the building</h2>
            <ul>
              <li>
                <a href={`${home}#homes`}>homes</a>
              </li>
              <li>
                <a href={`${home}#building`}>the drawings</a>
              </li>
              <li>
                <a href={`${home}#visit`}>book a visit</a>
              </li>
            </ul>
          </div>
          <div>
            <h2>more</h2>
            <ul>
              <li>
                <a href={`${home}#faq`}>questions</a>
              </li>
              <li>
                <Link href="/lab/slow-turn/how">how it&apos;s made</Link>
              </li>
              <li>
                <Link href="/">ayush&apos;s portfolio</Link>
              </li>
            </ul>
          </div>
        </nav>
      </div>
      <div className="st-foot-fine">
        <p>
          <strong>The Slow Turn is not a real building.</strong> It&apos;s a design exploration: a sales site and drawing set for a
          made-up tower, explained in small words the way Thing Explainer explains things, designed and built by Ayush Maurya. Every
          floor, home, price and measurement is invented, and nothing here can be bought or visited.
        </p>
        <p>
          Drawings are drawings, not photos. Sizes are approximate (±5%). Prices as at time of writing. Nothing here is an offer.{" "}
          <Link href="/">Back to Ayush&apos;s portfolio</Link> (or press Esc).
        </p>
      </div>
    </footer>
  );
}
