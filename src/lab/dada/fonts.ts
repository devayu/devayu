import { Abril_Fatface, Archivo_Black, Holtwood_One_SC, Old_Standard_TT, Special_Elite } from "next/font/google";

// Hutnacht's four printings for headings (woodtype, a fat Didone, a black grotesk, a typewriter)
// and one plain roman for everything you read. Nothing is preloaded: they come with the room.
const holtwood = Holtwood_One_SC({ subsets: ["latin"], preload: false, display: "swap", weight: "400", variable: "--font-holtwood" });
const abril = Abril_Fatface({ subsets: ["latin"], preload: false, display: "swap", weight: "400", variable: "--font-abril" });
const archivoBlack = Archivo_Black({ subsets: ["latin"], preload: false, display: "swap", weight: "400", variable: "--font-archivo-black" });
const elite = Special_Elite({ subsets: ["latin"], preload: false, display: "swap", weight: "400", variable: "--font-elite" });
const oldStandard = Old_Standard_TT({ subsets: ["latin"], preload: false, display: "swap", weight: ["400", "700"], style: ["normal", "italic"], variable: "--font-old-standard" });

export const dadaFonts = [holtwood.variable, abril.variable, archivoBlack.variable, elite.variable, oldStandard.variable].join(" ");
