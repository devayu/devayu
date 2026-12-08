import Booking from "@/lab/cubism/Booking";
import { cubismFonts } from "@/lab/cubism/fonts";
import Footer from "@/lab/cubism/Footer";
import Menu from "@/lab/cubism/Menu";
import Mount from "@/lab/cubism/Mount";
import Nav from "@/lab/cubism/Nav";
import Room from "@/lab/cubism/Room";
import StillLife from "@/lab/cubism/StillLife";
import Week from "@/lab/cubism/Week";
import type { Metadata } from "next";
import "@/lab/cubism/tous-cotes.css";

// A lab room: the whole website of Tous Côtés, a made-up café and jazz bar, painted the Cubist way:
// every thing seen from several sides at once. Its code, styles and type load only here.
export const metadata: Metadata = {
  title: "Tous Côtés (a Cubism exploration)",
  description:
    "A Cubist website for a made-up café and jazz bar: a still life you walk round, a papier-collé menu, Sonia Delaunay's folded week of music. A design exploration by Ayush Maurya.",
};

export default function TousCotesPage() {
  return (
    <div className={`tc-room ${cubismFonts}`}>
      <Mount />
      <Nav />
      <main id="main">
        <StillLife />
        <Menu />
        <Week />
        <Room />
        <Booking />
      </main>
      <Footer />
    </div>
  );
}
