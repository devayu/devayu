import Footer from "@/components/site/Footer";
import Header from "@/components/site/Header";
import Tide from "@/components/site/Tide";
import HoverRipple from "@/components/water/HoverRipple";
import LiquidPour from "@/components/water/LiquidPour";
import { WaterProvider } from "@/components/water/Water";

// The portfolio's own chrome: header, water, footer and the page-to-page pour. Every page of the
// site sits inside it; the lab's rooms don't, so a room can be a whole other website.
export default function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <WaterProvider>
        <div className="site">
          <Header />
          {/* page changes: the clicked link swells into a pool that pours into the next page */}
          <LiquidPour />
          {/* links and buttons ripple gently on hover, as if seen through moving water */}
          <HoverRipple />
          {/* a fresh load opens under water (there from the first paint, before any script);
              LiquidPour pours it into the page once the water and the glass are ready */}
          <div className="first-water" aria-hidden />
          {children}
          <Footer />
        </div>
        <Tide />
      </WaterProvider>
    </>
  );
}
