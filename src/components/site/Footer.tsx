import { footer, nav } from "@/content/site";
import { personalInfo, socialLinks } from "@/data/personal";
import Link from "next/link";
import BackToTop from "./BackToTop";
import FooterScene from "./FooterScene";

// The footer: who, where to go, where else to find me, then the mountain the water comes from.
export default function Footer() {
  return (
    <footer className="site-foot">
      <div className="foot-top">
        <div className="foot-who">
          <p className="foot-name">{personalInfo.name}</p>
          <p className="foot-colophon">{footer.colophon}</p>
        </div>
        <nav className="foot-col" aria-label="Footer">
          <p className="label">Pages</p>
          <ol>
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>
                  <span className="site-nav-n">{item.n}</span>
                  {item.label}
                </Link>
              </li>
            ))}
          </ol>
        </nav>
        <div className="foot-col">
          <p className="label">Elsewhere</p>
          <ul>
            <li>
              <a href={`mailto:${personalInfo.email}`}>{personalInfo.email}</a>
            </li>
            <li>
              <a href={personalInfo.calendarLink} target="_blank" rel="noreferrer">
                Book a call on cal.com
              </a>
            </li>
            {socialLinks.map((s) => (
              <li key={s.name}>
                <a href={s.url} target="_blank" rel="noreferrer">
                  {s.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <FooterScene>
        <div className="foot-shore">
          <p>
            © {new Date().getFullYear()} {personalInfo.name} · {personalInfo.handle}
          </p>
          <p>{footer.updated}</p>
          <BackToTop>
            Back to top <span aria-hidden>↑</span>
          </BackToTop>
        </div>
      </FooterScene>
    </footer>
  );
}
