import Footer from "@/components/site/Footer";
import Header from "@/components/site/Header";
import Tide from "@/components/site/Tide";
import { StructuredData } from "@/components/StructuredData";
import HoverRipple from "@/components/water/HoverRipple";
import LiquidPour from "@/components/water/LiquidPour";
import { WaterProvider } from "@/components/water/Water";
import { allFonts } from "@/lib/fonts";
import { defaultMetadata } from "@/lib/seo";
import type { Metadata, Viewport } from "next";
import "./globals.css";
import "./site.css";

export const metadata: Metadata = defaultMetadata;

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f3f6f6",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={allFonts}>
      <head>
        {/* A reload opens at the top, under the water, like any fresh visit: the browser would
            otherwise restore the old scroll position mid-page. Back/forward and #links keep theirs. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var n=performance.getEntriesByType("navigation")[0];if(n&&n.type==="reload"&&!location.hash){history.scrollRestoration="manual";window.scrollTo(0,0);addEventListener("pageshow",function(){window.scrollTo(0,0)})}}catch(e){}`,
          }}
        />
        <StructuredData />
      </head>
      <body>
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
      </body>
    </html>
  );
}
