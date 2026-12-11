import { personalInfo } from "@/data/personal";
import { workExperience } from "@/data/work";
import { ogImage, ogSize } from "@/lib/og";

export const dynamic = "force-static";
export const alt = "About Ayush Maurya: senior full stack engineer at Pilot, previously agilon Health and MphRx.";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogImage({
    claim: "About Ayush Maurya",
    corner: `03 · ${personalInfo.years} years full stack`,
    rows: [
      ...workExperience.slice(0, 2).map((w) => ({
        a: w.company,
        b: w.role,
        c: w.to ? `${w.from} – ${w.to}` : `Since ${w.from}`,
      })),
    ],
  });
}
