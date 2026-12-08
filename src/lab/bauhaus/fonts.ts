import { Archivo, Work_Sans } from "next/font/google";

// plainly's type, from the Bauhaus print workshop: a wide semibold grotesk (the house face was a
// "breite halbfette Grotesk"), set in Archivo at full width, with Work Sans for text. Nothing is
// preloaded: the faces come with the room, never with the portfolio.
const archivo = Archivo({ subsets: ["latin"], preload: false, display: "swap", variable: "--font-archivo", axes: ["wdth"] });
const workSans = Work_Sans({ subsets: ["latin"], preload: false, display: "swap", variable: "--font-work" });

export const bauhausFonts = [archivo.variable, workSans.variable].join(" ");
