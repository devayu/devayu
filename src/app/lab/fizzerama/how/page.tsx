import Footer from "@/lab/pop/Footer";
import { popFonts } from "@/lab/pop/fonts";
import Making from "@/lab/pop/Making";
import Mount from "@/lab/pop/Mount";
import Nav from "@/lab/pop/Nav";
import type { Metadata } from "next";
import "@/lab/pop/fizzerama.css";

// How Fizzerama! is made, in Fizzerama!'s own print: the first half of the lab piece. The shop
// (/lab/fizzerama) is the second.
export const metadata: Metadata = {
  title: "How Fizzerama! is made",
  description: "The thinking behind Fizzerama!, a Pop Art website for a made-up soda brand, told as a comic strip. A design exploration by Ayush Maurya.",
};

export default function HowPage() {
  return (
    <div className={`pp-room ${popFonts}`}>
      <Mount />
      <Nav here="how" />
      <main id="main">
        <Making />
      </main>
      <Footer />
    </div>
  );
}
