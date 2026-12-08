import Link from "next/link";

// The footer a venue's site ends on: the box office, the address, the house pages and the small
// print. It says plainly that the cabaret is made up, and who made it.
export default function Footer({ here = "night" }: { here?: "night" | "how" }) {
  const home = here === "night" ? "" : "/lab/hat-night";
  return (
    <footer className="hn-foot">
      <div className="hn-foot-top">
        <p className="hn-foot-mark">Hat Night</p>
        <nav className="hn-foot-cols" aria-label="Footer">
          <div>
            <h2>box office</h2>
            <ul>
              <li>the old tram depot, shed 3</li>
              <li>open fridays from 19.00</li>
              <li>
                <a href={`${home}#telegram`}>send a telegram</a>
              </li>
            </ul>
          </div>
          <div>
            <h2>the cabaret</h2>
            <ul>
              <li>
                <a href={`${home}#programme`}>programme</a>
              </li>
              <li>
                <a href={`${home}#members`}>members</a>
              </li>
              <li>
                <Link href="/lab/hat-night/how">how it&apos;s made</Link>
              </li>
            </ul>
          </div>
          <div>
            <h2>your visit</h2>
            <ul>
              <li>
                <a href={`${home}#visit`}>access and getting here</a>
              </li>
              <li>
                <a href={`${home}#faq`}>questions</a>
              </li>
              <li>
                <Link href="/">ayush&apos;s portfolio</Link>
              </li>
            </ul>
          </div>
        </nav>
      </div>
      <div className="hn-foot-fine">
        <p>
          <strong>Hat Night is not a real cabaret.</strong> It&apos;s a design exploration: a Dada website for a made-up weekly night
          of sound poems and noise, designed and built by Ayush Maurya. The acts, the fridays, the depot, the press and the
          tickets are invented, and nothing here is for sale.
        </p>
        <p>
          <Link href="/">Back to Ayush&apos;s portfolio</Link> (or press Esc).
        </p>
      </div>
    </footer>
  );
}
