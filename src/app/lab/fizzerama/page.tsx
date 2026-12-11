import Ads from "@/lab/pop/Ads";
import Announce from "@/lab/pop/Announce";
import Builder from "@/lab/pop/Builder";
import { CartProvider } from "@/lab/pop/cart";
import CartDrawer from "@/lab/pop/CartDrawer";
import Cartons from "@/lab/pop/Cartons";
import Claims from "@/lab/pop/Claims";
import Faq from "@/lab/pop/Faq";
import FindUs from "@/lab/pop/FindUs";
import Footer from "@/lab/pop/Footer";
import { popFonts } from "@/lab/pop/fonts";
import Hero from "@/lab/pop/Hero";
import Mount from "@/lab/pop/Mount";
import Nav from "@/lab/pop/Nav";
import Reviews from "@/lab/pop/Reviews";
import Shelf from "@/lab/pop/Shelf";
import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import "@/lab/pop/fizzerama.css";
import "@/lab/pop/shop.css";

// A lab room: the whole website of Fizzerama!, a made-up soda brand, laid out the way real drinks
// brands lay theirs out and printed as a Pop Art silkscreen. The room's code, styles and type load
// only here; the portfolio never pays for them.
export const metadata: Metadata = pageMetadata({
  title: "Fizzerama! (a Pop Art exploration)",
  description:
    "A Pop Art website for a made-up soda brand: silkscreen prints, 3D cartons you turn to read the back, and a six-pack you mix yourself. A design exploration by Ayush Maurya.",
  path: "/lab/fizzerama",
});

export default function FizzeramaPage() {
  return (
    <div className={`pp-room ${popFonts}`}>
      <CartProvider>
        <Mount />
        <Nav />
        <main id="main">
          <Announce />
          <Hero />
          <Claims />
          <Cartons />
          <Shelf />
          <Reviews />
          <Ads />
          <Builder />
          <FindUs />
          <Faq />
        </main>
        <Footer />
        <CartDrawer />
      </CartProvider>
    </div>
  );
}
