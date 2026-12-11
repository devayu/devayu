import { cubismFonts } from "@/lab/cubism/fonts";
import Footer from "@/lab/cubism/Footer";
import Lesson from "@/lab/cubism/Lesson";
import Mount from "@/lab/cubism/Mount";
import Nav from "@/lab/cubism/Nav";
import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import "@/lab/cubism/side-by-side.css";

// How Side by Side is made, as a papier collé you paste up yourself: the first half of the lab
// piece. The café (/lab/side-by-side) is the second.
export const metadata: Metadata = pageMetadata({
  title: "How Side by Side is made",
  description:
    "Can you show every side of a café at once and still tell people when it's open? Five papers to paste, five ideas from Cubism, each with something to try. A design exploration by Ayush Maurya.",
  path: "/lab/side-by-side/how",
  type: "article",
});

export default function HowPage() {
  return (
    <div className={`tc-room ${cubismFonts}`}>
      <Mount />
      <Nav here="how" />
      <main id="main">
        <Lesson />
      </main>
      <Footer here="how" />
    </div>
  );
}
