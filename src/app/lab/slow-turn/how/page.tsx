import { blueprintFonts } from "@/lab/blueprint/fonts";
import Footer from "@/lab/blueprint/Footer";
import Making from "@/lab/blueprint/Making";
import Mount from "@/lab/blueprint/Mount";
import Nav from "@/lab/blueprint/Nav";
import type { Metadata } from "next";
import "@/lab/blueprint/slow-turn.css";

// How the Slow Turn is made, as its drawing set's revision history: the first half of the lab
// piece. The drawings (/lab/slow-turn) are the second.
export const metadata: Metadata = {
  title: "How the Slow Turn is made",
  description: "The thinking behind the Slow Turn, a drawing set for a made-up tower, told as the set's revision history. A design exploration by Ayush Maurya.",
};

export default function HowPage() {
  return (
    <div className={`st-room ${blueprintFonts}`}>
      <Mount />
      <Nav here="how" />
      <main id="main">
        <Making />
      </main>
      <Footer />
    </div>
  );
}
