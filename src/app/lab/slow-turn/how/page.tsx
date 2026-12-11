import { blueprintFonts } from "@/lab/blueprint/fonts";
import Footer from "@/lab/blueprint/Footer";
import Lesson from "@/lab/blueprint/Lesson";
import Mount from "@/lab/blueprint/Mount";
import Nav from "@/lab/blueprint/Nav";
import { WordsProvider } from "@/lab/blueprint/words";
import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import "@/lab/blueprint/slow-turn.css";

// How the Slow Turn is made, as one drawing sheet you revise from A to E: the first half of the lab
// piece. The building (/lab/slow-turn) is the second.
export const metadata: Metadata = pageMetadata({
  title: "How the Slow Turn is made",
  description:
    "Can you explain a whole tower in the words everyone uses? One drawing sheet, revised from a desk lamp to a twisting tower named in small words, after Thing Explainer. A design exploration by Ayush Maurya.",
  path: "/lab/slow-turn/how",
  type: "article",
});

export default function HowPage() {
  return (
    <div className={`st-room ${blueprintFonts}`}>
      <WordsProvider>
        <Mount />
        <Nav here="how" />
        <main id="main">
          <Lesson />
        </main>
        <Footer here="how" />
      </WordsProvider>
    </div>
  );
}
