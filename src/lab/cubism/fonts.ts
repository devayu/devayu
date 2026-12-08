import { Big_Shoulders_Stencil, Old_Standard_TT, Stardos_Stencil } from "next/font/google";

// Side by Side's type: stencil letters like the ones Braque painted into his canvases (Stardos
// Stencil), tall stencil capitals for names (Big Shoulders Stencil), and a newspaper roman for
// reading. Nothing is preloaded: the faces come with the room.
const stardos = Stardos_Stencil({ subsets: ["latin"], preload: false, display: "swap", weight: ["400", "700"], variable: "--font-stardos" });
const shoulders = Big_Shoulders_Stencil({ subsets: ["latin"], preload: false, display: "swap", variable: "--font-shoulders" });
const oldStandard = Old_Standard_TT({ subsets: ["latin"], preload: false, display: "swap", weight: ["400", "700"], style: ["normal", "italic"], variable: "--font-old-standard" });

export const cubismFonts = [stardos.variable, shoulders.variable, oldStandard.variable].join(" ");
