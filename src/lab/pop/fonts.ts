import { Anton, Familjen_Grotesk, Ultra } from "next/font/google";

// Fizzerama's type, from Pop's own practice: a fat Clarendon slab for logotypes (Ultra),
// billboard sans for headlines (Anton), a back-of-pack grotesque for text (Familjen Grotesk).
// Nothing is preloaded: the faces download with the room, never with the portfolio.
const ultra = Ultra({ subsets: ["latin"], preload: false, display: "swap", weight: "400", variable: "--font-ultra" });
const anton = Anton({ subsets: ["latin"], preload: false, display: "swap", weight: "400", variable: "--font-anton" });
const familjen = Familjen_Grotesk({ subsets: ["latin"], preload: false, display: "swap", variable: "--font-familjen" });

export const popFonts = [ultra.variable, anton.variable, familjen.variable].join(" ");
