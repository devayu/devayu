import { Screens } from "@/lab/dada/art";
import { dadaFonts } from "@/lab/dada/fonts";
import Footer from "@/lab/dada/Footer";
import Lesson from "@/lab/dada/Lesson";
import Mount from "@/lab/dada/Mount";
import Nav from "@/lab/dada/Nav";
import type { Metadata } from "next";
import "@/lab/dada/hat-night.css";

// How Hat Night is made, as a hat of ideas: the first half of the lab piece. The cabaret
// (/lab/hat-night) is the second.
export const metadata: Metadata = {
  title: "How Hat Night is made",
  description:
    "Can a page run on chance and nonsense and still tell you when to turn up? Five ideas from Dada, pulled from a hat in the order they come, each with something to try. A design exploration by Ayush Maurya.",
};

export default function HowPage() {
  return (
    <div className={`hn-room ${dadaFonts}`}>
      <Screens />
      <Mount />
      <Nav here="how" />
      <main id="main">
        <Lesson />
      </main>
      <Footer here="how" />
    </div>
  );
}
