import { ogImage, ogSize } from "@/lib/og";

export const dynamic = "force-static";
export const alt = "How Ayush Maurya works with AI: workflow, real cases, tools, and AI built into Beacon and Pilot.";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogImage({
    claim: "How I work with AI",
    corner: "02 · AI Engineering",
    rows: [
      { a: "Workflow", b: "Frame · Build · Verify · Ship", c: "4 / 9 steps" },
      { a: "Products", b: "Beacon two-agent platform & Pilot", c: "AI systems" },
    ],
  });
}
