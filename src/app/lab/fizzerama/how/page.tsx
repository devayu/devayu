import Footer from "@/lab/pop/Footer";
import { popFonts } from "@/lab/pop/fonts";
import Lesson from "@/lab/pop/Lesson";
import Mount from "@/lab/pop/Mount";
import Nav from "@/lab/pop/Nav";
import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import "@/lab/pop/fizzerama.css";
import "@/lab/pop/shop.css";
import "@/lab/pop/how.css";

// How Fizzerama! is made, as a lesson in Fizzerama!'s own print: the first half of the lab piece.
// The shop (/lab/fizzerama) is the second.
export const metadata: Metadata = pageMetadata({
  title: "How Fizzerama! is made",
  description:
    "Can Pop Art's loud look make a page that's easy to look at? Five things taken from Pop Art, each with something to try, ending in the shop for a made-up soda. A design exploration by Ayush Maurya.",
  path: "/lab/fizzerama/how",
  type: "article",
});

export default function HowPage() {
  return (
    <div className={`pp-room ${popFonts}`}>
      <Mount />
      <Nav here="how" />
      <main id="main">
        <Lesson />
      </main>
      <Footer here="how" />
    </div>
  );
}
