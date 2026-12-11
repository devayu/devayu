import Booking from "@/lab/cubism/Booking";
import { Letter, Story, Visit } from "@/lab/cubism/Cafe";
import { cubismFonts } from "@/lab/cubism/fonts";
import Footer from "@/lab/cubism/Footer";
import Menu from "@/lab/cubism/Menu";
import Mount from "@/lab/cubism/Mount";
import Nav from "@/lab/cubism/Nav";
import Room from "@/lab/cubism/Room";
import StillLife from "@/lab/cubism/StillLife";
import Week from "@/lab/cubism/Week";
import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import "@/lab/cubism/side-by-side.css";

// A lab room: the whole website of Side by Side, a made-up Paris café, bar and dance hall, laid
// out the way real cafés lay theirs out and painted the Cubist way: every thing seen from several
// sides at once. Its code, styles and type load only here.
export const metadata: Metadata = pageMetadata({
  title: "Side by Side (a Cubism exploration)",
  description:
    "A Cubist website for a made-up Paris café and dance hall: a still life you walk round, a papier-collé menu, dance nights in Delaunay colour, and everything a café's site needs. A design exploration by Ayush Maurya.",
  path: "/lab/side-by-side",
});

export default function SideBySidePage() {
  return (
    <div className={`tc-room ${cubismFonts}`}>
      <Mount />
      <Nav />
      <main id="main">
        <StillLife />
        <Week />
        <Menu />
        <Booking />
        <Visit />
        <Room />
        <Story />
        <Letter />
      </main>
      <Footer />
    </div>
  );
}
