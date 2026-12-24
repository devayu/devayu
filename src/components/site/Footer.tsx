import Highlight from "@/components/Highlight";
import { footer } from "@/content/site";
import { personalInfo } from "@/data/personal";
import BackToTop from "./BackToTop";
import FooterScene from "./FooterScene";

// The footer: who made this, beside the mountain the water comes from. The pages are in the header and
// the ways to reach me are in the contact card just above, so the footer doesn't repeat them.
export default function Footer() {
  return (
    <footer className="site-foot">
      <FooterScene
        who={
          <>
            <p className="foot-name">{personalInfo.name}</p>
            <p className="foot-colophon">{footer.colophon}</p>
            <p className="foot-mobile-note">{footer.mobileNote}</p>
          </>
        }
      >
        <div className="foot-shore">
          <p>
            © {new Date().getFullYear()} {personalInfo.name} · {personalInfo.handle} · <Highlight text={footer.studio} />
          </p>
          <BackToTop>
            Back to top <span aria-hidden>↑</span>
          </BackToTop>
        </div>
      </FooterScene>
    </footer>
  );
}
