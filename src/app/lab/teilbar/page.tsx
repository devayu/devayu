import Builder from "@/lab/bauhaus/Builder";
import { bauhausFonts } from "@/lab/bauhaus/fonts";
import Footer from "@/lab/bauhaus/Footer";
import Kit from "@/lab/bauhaus/Kit";
import Mount from "@/lab/bauhaus/Mount";
import Nav from "@/lab/bauhaus/Nav";
import Rooms from "@/lab/bauhaus/Rooms";
import Sample from "@/lab/bauhaus/Sample";
import Stage from "@/lab/bauhaus/Stage";
import type { Metadata } from "next";
import "@/lab/bauhaus/teilbar.css";

// A lab room: the whole website of teilbar, a made-up modular furniture maker, built the Bauhaus
// way. Its code, styles and type load only here.
export const metadata: Metadata = {
  title: "teilbar (a Bauhaus exploration)",
  description:
    "A Bauhaus website for a made-up modular furniture maker: a kit of parts on a 36 cm grid and a shelf you build yourself. A design exploration by Ayush Maurya.",
};

export default function TeilbarPage() {
  return (
    <div className={`tb-room ${bauhausFonts}`}>
      <Mount />
      <Nav />
      <main id="main" className="tb-main">
        <Stage />
        <Kit />
        <Builder />
        <Rooms />
        <Sample />
      </main>
      <Footer />
    </div>
  );
}
