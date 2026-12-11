import { meta } from "@/content/site";
import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: meta.title,
    short_name: meta.handle,
    description: meta.description,
    start_url: "/",
    display: "browser",
    background_color: "#f3f6f6",
    theme_color: "#f3f6f6",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
      {
        src: "/apple-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
