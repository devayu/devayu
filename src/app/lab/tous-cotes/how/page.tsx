import { cubismFonts } from "@/lab/cubism/fonts";
import Footer from "@/lab/cubism/Footer";
import Making from "@/lab/cubism/Making";
import Mount from "@/lab/cubism/Mount";
import Nav from "@/lab/cubism/Nav";
import type { Metadata } from "next";
import "@/lab/cubism/tous-cotes.css";

// How Tous Côtés is made, as a sketchbook of studies: the first half of the lab piece. The café
// (/lab/tous-cotes) is the second.
export const metadata: Metadata = {
  title: "How Tous Côtés is made",
  description: "The thinking behind Tous Côtés, a Cubist website for a made-up café and jazz bar, told as a sketchbook. A design exploration by Ayush Maurya.",
};

export default function HowPage() {
  return (
    <div className={`tc-room ${cubismFonts}`}>
      <Mount />
      <Nav here="how" />
      <main id="main">
        <Making />
      </main>
      <Footer />
    </div>
  );
}
