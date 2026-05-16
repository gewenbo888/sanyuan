import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import { LangProvider } from "@/lib/lang";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  metadataBase: new URL("https://sanyuan.psyverse.fun"),
  title: "Sanyuan · 三元 — The Triadic Atlas of Truth, Goodness, Beauty",
  description:
    "A bilingual atlas mapping every domain — universe, society, mind, technology, art — to its trinity of Truth, Goodness, and Beauty (真 · 善 · 美). Interactive visualizations, deep essays, historical evolution, future trends.",
  keywords: [
    "trinity", "truth goodness beauty", "真善美", "三元", "ontology",
    "philosophy", "cosmology", "transformer", "GPT", "blockchain trinity",
    "universe model", "democracy rule of law human rights", "freedom equality fraternity",
    "matter information energy", "quantum dimension entropy", "algorithm compute data",
  ],
  authors: [{ name: "Gewenbo", url: "https://psyverse.fun" }],
  alternates: {
    canonical: "/",
    languages: { en: "/", "zh-CN": "/", "x-default": "/" },
  },
  openGraph: {
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: "Sanyuan · 三元 — Triadic Atlas" }],
    title: "Sanyuan · 三元 — The Triadic Atlas",
    description:
      "Truth · Goodness · Beauty — the trinity behind every domain. From democracy to GPT, from quantum to blockchain.",
    url: "https://sanyuan.psyverse.fun/",
    siteName: "Sanyuan · 三元",
    type: "website",
    locale: "en_US",
    alternateLocale: ["zh_CN"],
  },
  twitter: {
    images: ["/twitter-image.png"],
    card: "summary_large_image",
    title: "Sanyuan · 三元",
    description:
      "Truth · Goodness · Beauty as the universal lens for every domain.",
  },
  robots: { index: true, follow: true },
  other: { "theme-color": "#06050d" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <LangProvider>
          <Nav />
          {children}
          <Footer />
        </LangProvider>
        <Script
          src="https://analytics-dashboard-two-blue.vercel.app/tracker.js"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
