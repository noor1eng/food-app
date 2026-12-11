import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";

/* خطوط صفحة المدونة — Fraunces للعناوين و Plus Jakarta للنص */
export const display = Fraunces({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-blog-display",
  display: "swap",
});

export const body = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-blog-body",
  display: "swap",
});

export const DISPLAY = "var(--font-blog-display), 'Fraunces', Georgia, serif";
export const BODY = "var(--font-blog-body), 'Plus Jakarta Sans', sans-serif";
