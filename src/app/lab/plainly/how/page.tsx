import { bauhausFonts } from "@/lab/bauhaus/fonts";
import Footer from "@/lab/bauhaus/Footer";
import Lesson from "@/lab/bauhaus/Lesson";
import Mount from "@/lab/bauhaus/Mount";
import Nav from "@/lab/bauhaus/Nav";
import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import "@/lab/bauhaus/plainly.css";

// How plainly is made, as a lesson in the Bauhaus's own language: the first half of the lab
// piece. The shop (/lab/plainly) is the second.
export const metadata: Metadata = pageMetadata({
  title: "How plainly is made",
  description:
    "Can everyday things be simple, useful and cheap, and still be art? Five ideas taken from the Bauhaus, each with something to try, ending in the shop for a made-up maker of everyday things. A design exploration by Ayush Maurya.",
  path: "/lab/plainly/how",
  type: "article",
});

export default function HowPage() {
  return (
    <div className={`pl-room ${bauhausFonts}`}>
      <Mount />
      <Nav here="how" />
      <main id="main">
        <Lesson />
      </main>
      <Footer here="how" />
    </div>
  );
}
