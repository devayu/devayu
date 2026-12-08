import { home } from "@/content/home";
import { workExperience } from "@/data/work";
import { ogImage, ogSize } from "@/lib/og";

export const dynamic = "force-static";
export const alt = "Ayush Maurya, senior full stack engineer: Pilot since Oct 2025, before that MphRx and agilon Health from 2021 to 2025.";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogImage({
    claim: home.claim,
    corner: "Senior full stack engineer",
    rows: workExperience.slice(0, 2).map((w) => ({
      a: w.company,
      b: w.to ? `${w.from} – ${w.to}` : `Since ${w.from}`,
      c: w.mark ? `${w.mark.value} ${w.mark.label}` : "",
    })),
  });
}
