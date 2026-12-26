import { Bricolage_Grotesque, Instrument_Sans, Space_Mono } from "next/font/google";

export const head = Bricolage_Grotesque({ subsets: ["latin", "latin-ext"], variable: "--font-head" });
export const body = Instrument_Sans({ subsets: ["latin", "latin-ext"], variable: "--font-body" });
export const code = Space_Mono({ subsets: ["latin", "latin-ext"], weight: ["400", "700"], variable: "--font-code" });
