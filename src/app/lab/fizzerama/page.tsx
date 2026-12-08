import Ads from "@/lab/pop/Ads";
import Builder from "@/lab/pop/Builder";
import Cartons from "@/lab/pop/Cartons";
import Footer from "@/lab/pop/Footer";
import { popFonts } from "@/lab/pop/fonts";
import Hero from "@/lab/pop/Hero";
import Mount from "@/lab/pop/Mount";
import Nav from "@/lab/pop/Nav";
import Shelf from "@/lab/pop/Shelf";
import type { Metadata } from "next";
import "@/lab/pop/fizzerama.css";

// A lab room: the whole website of Fizzerama!, a made-up soda brand, built as a Pop Art print.
// The room's code, styles and type load only here; the portfolio never pays for them.
export const metadata: Metadata = {
  title: "Fizzerama! (a Pop Art exploration)",
  description:
    "A Pop Art website for a made-up soda brand: silkscreen prints, 3D cartons you turn to read the back, and a six-pack you build yourself. A design exploration by Ayush Maurya.",
};

export default function FizzeramaPage() {
  return (
    <div className={`pp-room ${popFonts}`}>
      <Mount />
      <Nav />
      <main id="main">
        <Hero />
        <Cartons />
        <Shelf />
        <Ads />
        <Builder />
      </main>
      <Footer />
    </div>
  );
}
