import { Host_Grotesk } from "next/font/google";

// One family for the whole site: Host Grotesk, variable 300 to 800. Chosen from
// rendered specimens (.bunshin/material/): compact and firm in uppercase, with
// figures that hold a column in the tide tables.
export const hostGrotesk = Host_Grotesk({
  subsets: ["latin", "latin-ext"],
  display: "swap",
  variable: "--font-host",
  fallback: ["Helvetica Neue", "Arial", "sans-serif"],
});

export const allFonts = hostGrotesk.variable;
