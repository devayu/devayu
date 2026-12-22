import RoomGate from "@/components/lab/RoomGate";
import Trail from "@/components/lab/Trail";
import ScrollKeeper from "@/components/site/ScrollKeeper";
import { StructuredData } from "@/components/StructuredData";
import { allFonts } from "@/lib/fonts";
import { defaultMetadata } from "@/lib/seo";
import { Analytics } from "@vercel/analytics/next";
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
        {children}
        {/* entering or leaving a lab room: the site turns into the room, and back */}
        <RoomGate />
        {/* where the visitor has been, so a room's "back" goes where they came from */}
        <Trail />
        {/* back and forward land where you were */}
        <ScrollKeeper />
        <Analytics />
      </body>
    </html>
  );
}
