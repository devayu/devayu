import Exploded from "@/lab/blueprint/Exploded";
import Floors from "@/lab/blueprint/Floors";
import { blueprintFonts } from "@/lab/blueprint/fonts";
import Footer from "@/lab/blueprint/Footer";
import Mount from "@/lab/blueprint/Mount";
import Nav from "@/lab/blueprint/Nav";
import { Area, Faq, Hero, Homes, Living, Progress, Stats } from "@/lab/blueprint/Sales";
import Tower3D from "@/lab/blueprint/Tower3D";
import Views from "@/lab/blueprint/Views";
import Visit from "@/lab/blueprint/Visit";
import { WordsProvider } from "@/lab/blueprint/words";
import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import "@/lab/blueprint/slow-turn.css";

// A lab room: the sales site and drawing set for the Slow Turn, a made-up twisting tower, laid out
// the way real new buildings sell themselves and explained in small words, after Thing Explainer,
// with the building words one press away. Its code, styles and type load only here.
export const metadata: Metadata = pageMetadata({
  title: "The Slow Turn (a technical drawing exploration)",
  description:
    "A sales site for a made-up twisting tower, drawn as a drawing set and explained in small words after Thing Explainer: homes and prices, a 3D drawing you walk round, the pieces pulled apart, floor by floor. A design exploration by Ayush Maurya.",
  path: "/lab/slow-turn",
});

export default function SlowTurnPage() {
  return (
    <div className={`st-room ${blueprintFonts}`}>
      <WordsProvider>
        <Mount />
        <Nav />
        <main id="main">
          <Hero />
          <Stats />
          <Homes />
          <Floors />
          <Tower3D />
          <Exploded />
          <Views />
          <Living />
          <Area />
          <Progress />
          <Visit />
          <Faq />
        </main>
        <Footer />
      </WordsProvider>
    </div>
  );
}
