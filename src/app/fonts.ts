import { Anton, Manrope } from "next/font/google";

export const head = Anton({ subsets: ["latin", "latin-ext"], weight: "400", variable: "--font-head" });
export const body = Manrope({ subsets: ["latin", "latin-ext"], variable: "--font-body" });
