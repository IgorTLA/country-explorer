import { Bricolage_Grotesque, Public_Sans } from "next/font/google";

/** Títulos: grotesca expressiva, lembra as legendas de um atlas. */
export const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
});

/** Texto e dados: sans neutra e muito legível, com algarismos tabulares. */
export const publicSans = Public_Sans({
  subsets: ["latin"],
  variable: "--font-public-sans",
  display: "swap",
});
