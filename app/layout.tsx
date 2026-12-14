import type { Metadata } from "next";
import { Inter, Press_Start_2P } from "next/font/google";
import SiteNav from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";
import "./globals.css";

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

export const metadata: Metadata = {
  title: {
    default: "Rui Rodrigues · QA Analyst",
    template: "%s · Rui Rodrigues",
  },
  description: "Portfolio and interactive resume of Rui Rodrigues, QA Analyst in Porto, Portugal.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${pressStart.variable} ${inter.variable}`}>
      <body>
        <a href="#main" className="skip-link">
          SKIP TO CONTENT
        </a>
        <SiteNav />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
