import { IBM_Plex_Mono } from "next/font/google";

// The one place the site uses a monospace face: inside the terminal panes, where it shows real
// terminal output. Loaded with the pages that have a terminal, never preloaded elsewhere.
export const codeFont = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
  preload: false,
  variable: "--font-code",
  fallback: ["ui-monospace", "Menlo", "monospace"],
});
