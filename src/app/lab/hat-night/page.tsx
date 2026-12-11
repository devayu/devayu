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
import { Faq, FirstTime, Members, Press, Programme, Visit } from "@/lab/dada/Venue";
import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import "@/lab/dada/hat-night.css";

// A lab room: the whole website of Hat Night, a made-up weekly cabaret of sound poems and noise,
// laid out the way real venues lay theirs out and printed like a Dada soirée bill. Its code,
// styles and type load only here.
export const metadata: Metadata = pageMetadata({
  title: "Hat Night (a Dada exploration)",
  description:
    "A Dada website for a made-up Friday cabaret: a soirée bill, a running order drawn from a hat, a box office, members and everything a venue's site needs. A design exploration by Ayush Maurya.",
  path: "/lab/hat-night",
});

export default function HatNightPage() {
  return (
    <div className={`hn-room ${dadaFonts}`}>
      <Screens />
      <Mount />
      <Nav />
      <main id="main">
        <Poster />
        <FirstTime />
        <Order />
        <Tickets />
        <Programme />
        <Acts />
        <Press />
        <Visit />
        <Members />
        <Faq />
        <Telegram />
      </main>
      <Footer />
    </div>
  );
}
