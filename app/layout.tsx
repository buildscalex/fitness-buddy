import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { BookBar } from "@/components/book-bar";
import { site } from "@/lib/site";
import "./globals.css";

// Both Latin files are cut down to the letters and weights the site uses (Baloo 700 to 800, Figtree 400 to 700).
const baloo = localFont({ src: "./fonts/baloo-bhai-2.woff2", weight: "700 800", variable: "--font-baloo" });
// This file holds only the Gujarati letters the site uses. New words need a new font file.
const balooGujarati = localFont({
  src: "./fonts/baloo-bhai-2-gujarati.woff2",
  weight: "400 800",
  variable: "--font-gujarati",
  preload: false,
  adjustFontFallback: false,
});
const figtree = localFont({ src: "./fonts/figtree.woff2", weight: "400 700", variable: "--font-figtree" });

export const metadata: Metadata = {
  title: { default: `${site.name}: personal trainers at home in ${site.city}`, template: `%s | ${site.name}` },
  description: `Concept demo. A personal trainer comes to your home in ${site.city}.`,
  robots: { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#5a14c8" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${baloo.variable} ${balooGujarati.variable} ${figtree.variable}`}>
      <body>
        <a href="#main" className="push-button sr-only z-50 focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
          Skip to content
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        <BookBar />
      </body>
    </html>
  );
}
