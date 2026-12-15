import type { Metadata, Viewport } from "next";
import { Inter, Press_Start_2P } from "next/font/google";
import "@/app/globals.css";
import { HOME } from "@/content/home";
import { HTML_LANG, type Lang } from "@/content/i18n";
import { SITE_URL, pageMetadata } from "@/content/site";

const pressStart = Press_Start_2P({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
  variable: "--font-press-start",
});

const inter = Inter({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

/** Defaults for every page; each page adds its own with pageMetadata(). */
export const siteMetadata = (lang: Lang): Metadata => ({
  metadataBase: new URL(SITE_URL),
  ...pageMetadata({ lang, ...HOME[lang].meta, path: "/" }),
  title: {
    default: "Afonso Rodrigues · QA Analyst",
    template: "%s · Afonso Rodrigues",
  },
  authors: [{ name: "Afonso Rodrigues", url: SITE_URL }],
});

export const siteViewport: Viewport = {
  themeColor: "#2C0734",
};

/** <html> and <body> with the fonts and global styles, shared by both root layouts and the 404. */
export default function SiteDocument({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return (
    <html lang={HTML_LANG[lang]} className={`${pressStart.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  );
}
