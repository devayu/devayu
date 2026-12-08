import { blueprintFonts } from "@/lab/blueprint/fonts";
import Exploded from "@/lab/blueprint/Exploded";
import Floors from "@/lab/blueprint/Floors";
import Footer from "@/lab/blueprint/Footer";
import Mount from "@/lab/blueprint/Mount";
import Nav from "@/lab/blueprint/Nav";
import Tower3D from "@/lab/blueprint/Tower3D";
import Views from "@/lab/blueprint/Views";
import Visit from "@/lab/blueprint/Visit";
import type { Metadata } from "next";
import "@/lab/blueprint/slow-turn.css";

// A lab room: a whole drawing set for the Slow Turn, a made-up twisting tower, explained in small
// words. Its code, styles and type load only here.
export const metadata: Metadata = {
  title: "The Slow Turn (a technical drawing exploration)",
  description:
    "A drawing set for a made-up twisting tower, explained in small words: a 3D wireframe you walk round, stack and cut open, with every measurement marked. A design exploration by Ayush Maurya.",
};

export default function SlowTurnPage() {
  return (
    <div className={`st-room ${blueprintFonts}`}>
      <Mount />
      <Nav />
      <main id="main">
        <Tower3D />
        <Exploded />
        <Views />
        <Floors />
        <Visit />
      </main>
      <Footer />
    </div>
  );
}
