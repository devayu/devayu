import Footer from "@/components/site/Footer";
import Header from "@/components/site/Header";
import Tide from "@/components/site/Tide";
import { StructuredData } from "@/components/StructuredData";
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
        <StructuredData />
      </head>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <WaterProvider>
          <div className="site">
            <Header />
            {children}
            <Footer />
          </div>
          <Tide />
        </WaterProvider>
      </body>
    </html>
  );
}
