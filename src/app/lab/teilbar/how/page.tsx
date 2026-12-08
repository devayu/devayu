import { bauhausFonts } from "@/lab/bauhaus/fonts";
import Footer from "@/lab/bauhaus/Footer";
import Making from "@/lab/bauhaus/Making";
import Mount from "@/lab/bauhaus/Mount";
import Nav from "@/lab/bauhaus/Nav";
import type { Metadata } from "next";
import "@/lab/bauhaus/teilbar.css";

// How teilbar is made, in teilbar's own language: the first half of the lab piece. The shop
// (/lab/teilbar) is the second.
export const metadata: Metadata = {
  title: "How teilbar is made",
  description: "The thinking behind teilbar, a Bauhaus website for a made-up furniture maker, told as a Bauhausbuch. A design exploration by Ayush Maurya.",
};

export default function HowPage() {
  return (
    <div className={`tb-room ${bauhausFonts}`}>
      <Mount />
      <Nav here="how" />
      <main id="main" className="tb-main">
        <Making />
      </main>
      <Footer />
    </div>
  );
}
