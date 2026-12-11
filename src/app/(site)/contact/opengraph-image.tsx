import { personalInfo } from "@/data/personal";
import { ogImage, ogSize } from "@/lib/og";

export const dynamic = "force-static";
export const alt = "Contact Ayush Maurya: book a quick call or email about engineering roles and projects.";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogImage({
    claim: "Let's talk.",
    corner: "05 · Contact",
    rows: [
      { a: "Email", b: personalInfo.email, c: "" },
      { a: "Location", b: `${personalInfo.location} (${personalInfo.timeZoneLabel})`, c: "Quick call" },
    ],
  });
}
