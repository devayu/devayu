import Link from "next/link";
import { CAFE } from "./content";

// The footer a café's site ends on: the address and phone, hours, the house pages and the small
// print. It says plainly that the café is made up, and who made it.
export default function Footer({ here = "cafe" }: { here?: "cafe" | "how" }) {
  const home = here === "cafe" ? "" : "/lab/side-by-side";
  return (
    <footer className="tc-foot">
      <div className="tc-foot-top">
        <p className="tc-foot-mark">side by side</p>
        <nav className="tc-foot-cols" aria-label="Footer">
          <div>
            <h2>the café</h2>
            <ul>
              <li>{CAFE.street}</li>
              <li>{CAFE.metro.split(" · ")[0]}</li>
              <li>{CAFE.phone}</li>
            </ul>
          </div>
          <div>
            <h2>come in</h2>
            <ul>
              <li>
                <a href={`${home}#menu`}>menu</a>
              </li>
              <li>
                <a href={`${home}#week`}>this week&apos;s music</a>
              </li>
              <li>
                <a href={`${home}#table`}>book a table</a>
              </li>
            </ul>
          </div>
          <div>
            <h2>more</h2>
            <ul>
              <li>
                <a href={`${home}#visit`}>good to know</a>
              </li>
              <li>
                <Link href="/lab/side-by-side/how">how it&apos;s made</Link>
              </li>
              <li>
                <Link href="/">ayush&apos;s portfolio</Link>
              </li>
            </ul>
          </div>
        </nav>
      </div>
      <div className="tc-foot-fine">
        <p>
          <strong>Side by Side is not a real café.</strong> It&apos;s a design exploration: a Cubist website for a made-up Paris café
          and dance hall, designed and built by Ayush Maurya. The menu, the musicians, the history and the prices are invented, and
          nothing here can be booked.
        </p>
        <p>
          <Link href="/">Back to Ayush&apos;s portfolio</Link> (or press Esc).
        </p>
      </div>
    </footer>
  );
}
