import { Architects_Daughter, IBM_Plex_Mono } from "next/font/google";

// The Slow Turn's type: hand lettering for every label and note (Architects Daughter, a
// draftsman's hand), and a monospace for every measurement, level and title block (IBM Plex
// Mono). Nothing is preloaded: the faces come with the room.
const hand = Architects_Daughter({ subsets: ["latin"], preload: false, display: "swap", weight: "400", variable: "--font-hand" });
const mono = IBM_Plex_Mono({ subsets: ["latin"], preload: false, display: "swap", weight: ["400", "500", "600"], variable: "--font-mono" });

export const blueprintFonts = [hand.variable, mono.variable].join(" ");
