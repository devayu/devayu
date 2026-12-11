import { CartProvider } from "@/lab/bauhaus/cart";
import CartDrawer from "@/lab/bauhaus/CartDrawer";
import { bauhausFonts } from "@/lab/bauhaus/fonts";
import Footer from "@/lab/bauhaus/Footer";
import Mount from "@/lab/bauhaus/Mount";
import Nav from "@/lab/bauhaus/Nav";
import { Catalogue, ChairBuilder, Faq, OneRoom, Reviews, Samples, Showrooms } from "@/lab/bauhaus/Shop";
import { Announce, Hero, HowItWorks } from "@/lab/bauhaus/ShopTop";
import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import "@/lab/bauhaus/plainly.css";

// A lab room: the whole website of plainly, a made-up maker of everyday things, laid out the way
// real furniture brands lay theirs out and written in the language of the Bauhaus. Its code,
// styles and type load only here.
export const metadata: Metadata = pageMetadata({
  title: "plainly (a Bauhaus exploration)",
  description:
    "A shop for a made-up maker of chairs, lamps, tables and a teapot, drawn in the workshop and made by machine, in the language of the Bauhaus. A design exploration by Ayush Maurya.",
  path: "/lab/plainly",
});

export default function PlainlyPage() {
  return (
    <div className={`pl-room ${bauhausFonts}`}>
      <CartProvider>
        <Mount />
        <Nav />
        <main id="main">
          <Announce />
          <Hero />
          <HowItWorks />
          <Catalogue />
          <ChairBuilder />
          <OneRoom />
          <Reviews />
          <Samples />
          <Showrooms />
          <Faq />
        </main>
        <Footer />
        <CartDrawer />
      </CartProvider>
    </div>
  );
}
