import { dadaFonts } from "@/lab/dada/fonts";
import Footer from "@/lab/dada/Footer";
import Making from "@/lab/dada/Making";
import Mount from "@/lab/dada/Mount";
import Nav from "@/lab/dada/Nav";
import type { Metadata } from "next";
import "@/lab/dada/hutnacht.css";

// How Hutnacht is made, as an extra edition of its own newspaper: the first half of the lab
// piece. The night (/lab/hutnacht) is the second.
export const metadata: Metadata = {
  title: "How Hutnacht is made",
  description: "The thinking behind Hutnacht, a Dada website for a made-up festival, told as a newspaper extra edition. A design exploration by Ayush Maurya.",
};

export default function HowPage() {
  return (
    <div className={`hn-room ${dadaFonts}`}>
      <Mount />
      <Nav here="how" />
      <main id="main">
        <Making />
      </main>
      <Footer />
    </div>
  );
}
