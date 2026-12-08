import Acts from "@/lab/dada/Acts";
import { Screens } from "@/lab/dada/art";
import { dadaFonts } from "@/lab/dada/fonts";
import Footer from "@/lab/dada/Footer";
import Mount from "@/lab/dada/Mount";
import Nav from "@/lab/dada/Nav";
import Order from "@/lab/dada/Order";
import Poster from "@/lab/dada/Poster";
import Telegram from "@/lab/dada/Telegram";
import Tickets from "@/lab/dada/Tickets";
import type { Metadata } from "next";
import "@/lab/dada/hutnacht.css";

// A lab room: the whole website of Hutnacht, a made-up one-night festival of sound poems and
// noise, printed like a Dada soirée poster. Its code, styles and type load only here.
export const metadata: Metadata = {
  title: "Hutnacht (a Dada exploration)",
  description:
    "A Dada website for a made-up one-night festival: a soirée poster, a running order drawn from a hat on every visit, collage acts and stamped tickets. A design exploration by Ayush Maurya.",
};

export default function HutnachtPage() {
  return (
    <div className={`hn-room ${dadaFonts}`}>
      <Screens />
      <Mount />
      <Nav />
      <main id="main">
        <Poster />
        <Order />
        <Acts />
        <Tickets />
        <Telegram />
      </main>
      <Footer />
    </div>
  );
}
