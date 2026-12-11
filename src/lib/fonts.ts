import { Caveat, Host_Grotesk } from "next/font/google";

// Primary typeface for the whole site: Host Grotesk, variable 300 to 800. Chosen from
// rendered specimens (.bunshin/material/): compact and firm in uppercase, with
// figures that hold a column in the tide tables.
export const hostGrotesk = Host_Grotesk({
  subsets: ["latin", "latin-ext"],
  display: "swap",
  variable: "--font-host",
  fallback: ["Helvetica Neue", "Arial", "sans-serif"],
});

// Handwritten accent for personal asides ("inner voice" words) set in sounding blue.
export const caveat = Caveat({
  subsets: ["latin", "latin-ext"],
  weight: ["500", "600", "700"],
  display: "swap",
  variable: "--font-hand",
  fallback: ["cursive"],
});

export const allFonts = `${hostGrotesk.variable} ${caveat.variable}`;
